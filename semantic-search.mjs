import { Tokenizer } from './vendor/tokenizers-0.2.0.min.mjs';

const assetDirectory = 'semantic-v1/';
const resultLimit = 60;
const minimumSimilarity = 0.44;
let indexPromise;

// passages.bin.gz is stored as two byte-ranges (.0 and .1) so no file is too
// large to push to GitHub. They are joined here before decompressing.
const splitAssets = { 'passages.bin.gz': 2 };

async function fetchAsset(name) {
  const url = new URL(assetDirectory + name, import.meta.url);
  if (name === 'manifest.json' || name.startsWith('passages.bin.gz')) url.search = new URL(import.meta.url).search;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Could not load semantic search data.');
  return response;
}

async function asset(name) {
  const response = splitAssets[name]
    ? new Response(new Blob(await Promise.all(Array.from({ length: splitAssets[name] },
      (_, part) => fetchAsset(name + '.' + part).then((piece) => piece.blob())))))
    : await fetchAsset(name);
  if (!name.endsWith('.gz')) return response;
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip')));
}

async function loadIndex() {
  const [manifest, tokenizerConfig, tokenBuffer, passageBuffer] = await Promise.all([
    asset('manifest.json').then((response) => response.json()),
    asset('tokenizer.json.gz').then((response) => response.json()),
    asset('tokens.bin.gz').then((response) => response.arrayBuffer()),
    asset('passages.bin.gz').then((response) => response.arrayBuffer())
  ]);
  const { dimensions, vocabulary, books } = manifest;
  const passageCount = books.reduce((count, [, length]) => count + length, 0);
  if (tokenBuffer.byteLength !== vocabulary * (4 + dimensions) ||
      passageBuffer.byteLength !== passageCount * dimensions) {
    throw new Error('Semantic search assets have inconsistent dimensions.');
  }
  const tokenScales = new Float32Array(tokenBuffer, 0, vocabulary);
  const tokenRows = new Int8Array(tokenBuffer, vocabulary * 4);
  const passageRows = new Int8Array(passageBuffer);
  const inverseNorms = new Float32Array(passageCount);
  for (let passage = 0; passage < passageCount; passage++) {
    const start = passage * dimensions;
    let squares = 0;
    for (let i = start; i < start + dimensions; i++) {
      squares += passageRows[i] * passageRows[i];
    }
    inverseNorms[passage] = squares ? 1 / Math.sqrt(squares) : 0;
  }
  return {
    dimensions, books, tokenScales, tokenRows, passageRows, inverseNorms,
    tokenizer: new Tokenizer(tokenizerConfig, {})
  };
}

function queryVector(query, { tokenizer, tokenRows, tokenScales, dimensions }) {
  const { ids } = tokenizer.encode(query, { add_special_tokens: false });
  const vector = new Float32Array(dimensions);
  for (const id of ids) {
    const offset = id * dimensions;
    const scale = tokenScales[id];
    for (let i = 0; i < dimensions; i++) vector[i] += tokenRows[offset + i] * scale;
  }
  const length = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  return length ? vector.map((value) => value / length) : null;
}

function nearest(query, index) {
  const vector = queryVector(query, index);
  if (!vector) return [];

  const { dimensions, passageRows, inverseNorms } = index;
  let results = [];
  let cutoff = minimumSimilarity;
  for (let passage = 0; passage < inverseNorms.length; passage++) {
    const offset = passage * dimensions;
    let dot = 0;
    for (let i = 0; i < dimensions; i++) dot += passageRows[offset + i] * vector[i];
    const similarity = dot * inverseNorms[passage];
    if (similarity < cutoff) continue;
    results.push({ passage, similarity });
    if (results.length >= resultLimit * 2) {
      results.sort((a, b) => b.similarity - a.similarity);
      results.length = resultLimit;
      cutoff = results.at(-1).similarity;
    }
  }

  results.sort((a, b) => b.similarity - a.similarity);
  const relevanceFloor = (results[0]?.similarity ?? 0) - 0.12;
  return results.slice(0, resultLimit).filter(({ similarity }) => similarity >= relevanceFloor);
}

self.addEventListener('message', async ({ data: { id, query, passages, warmReranker } }) => {
  try {
    if (passages) {
      const { rankPassages } = await import('./passage-reranker.mjs');
      self.postMessage({ id, scores: await rankPassages(query, passages) });
      return;
    }
    if (warmReranker) {
      import('./passage-reranker.mjs').then(({ prepare }) => prepare()).catch(() => {});
    }
    indexPromise ??= loadIndex().catch((error) => {
      indexPromise = null;
      throw error;
    });
    const index = await indexPromise;
    self.postMessage({ id, books: index.books, matches: nearest(query, index) });
  } catch (error) {
    console.warn('Passage search could not finish:', error);
    self.postMessage({ id, unavailable: true });
  }
});
