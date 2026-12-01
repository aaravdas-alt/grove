import { Tokenizer } from './vendor/tokenizers-0.2.0.min.mjs';
import * as ort from './reranker-v1/ort.wasm.min.mjs';

const assets = new URL('./reranker-v1/', import.meta.url);
const maxTokens = 224;
const batchSize = 8;
let model;

async function compressedAsset(name) {
  const response = await fetch(new URL(name + '.gz', assets));
  if (!response.ok) throw new Error('Could not load passage ranking data.');
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip')));
}

async function loadModel() {
  const [tokenizer, weights, wasm] = await Promise.all([
    compressedAsset('tokenizer.json').then((response) => response.json()),
    compressedAsset('model.onnx').then((response) => response.arrayBuffer()),
    compressedAsset('ort-wasm-simd-threaded.wasm').then((response) => response.arrayBuffer())
  ]);
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = { mjs: new URL('ort-wasm-simd-threaded.mjs', assets).href };
  ort.env.wasm.wasmBinary = wasm;
  const session = await ort.InferenceSession.create(weights, { executionProviders: ['wasm'] });
  return { session, tokenizer: new Tokenizer(tokenizer, {}) };
}

export function prepare() {
  model ??= loadModel().catch((error) => {
    model = null;
    throw error;
  });
  return model;
}

export async function rankPassages(query, passages) {
  const { session, tokenizer } = await prepare();
  const queryIds = tokenizer.encode(query, { add_special_tokens: false }).ids.slice(0, maxTokens - 4);
  const cls = tokenizer.token_to_id('[CLS]');
  const sep = tokenizer.token_to_id('[SEP]');
  const pad = tokenizer.token_to_id('[PAD]');
  const prefix = [cls, ...queryIds, sep];
  const documentLimit = maxTokens - prefix.length - 1;
  const logits = [];

  for (let start = 0; start < passages.length; start += batchSize) {
    const documents = passages.slice(start, start + batchSize).map((passage) =>
      tokenizer.encode(passage, { add_special_tokens: false }).ids.slice(0, documentLimit)
    );
    const width = prefix.length + Math.max(...documents.map((ids) => ids.length)) + 1;
    const size = documents.length * width;
    const ids = new BigInt64Array(size).fill(BigInt(pad));
    const mask = new BigInt64Array(size);
    const types = new BigInt64Array(size);

    for (const [row, tokens] of documents.entries()) {
      const offset = row * width;
      const pair = [...prefix, ...tokens, sep];
      ids.set(pair.map((id) => BigInt(id)), offset);
      mask.fill(1n, offset, offset + pair.length);
      types.fill(1n, offset + prefix.length, offset + pair.length);
    }

    const shape = [documents.length, width];
    const inputs = {
      input_ids: new ort.Tensor('int64', ids, shape),
      attention_mask: new ort.Tensor('int64', mask, shape),
      token_type_ids: new ort.Tensor('int64', types, shape)
    };
    const output = await session.run(inputs);
    logits.push(...output.logits.data);
  }
  return logits;
}
