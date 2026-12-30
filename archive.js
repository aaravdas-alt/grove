'use strict';

const archive = (() => {
  const requests = new Map();
  const pageSize = 12;
  const featured = [150, 216, 2680, 8438, 3420, 3330, 4280, 52319, 59709, 15487, 15210, 70091];
  const authorAliases = new Map([
    ['Laozi', 'Lao Tzu'],
    ['Zhuangzi', 'Chuang Tzu'],
    ['Augustine of Hippo', 'Saint Augustine'],
    ['Benedictus de Spinoza', 'Baruch Spinoza'],
    ['W. E. B. (William Edward Burghardt) Du Bois', 'WEB Du Bois'],
    ['Mahatma Gandhi', 'Mohandas Karamchand Gandhi'],
    ['Al-Ghazali', 'Al-Ghazzali'],
  ]);
  const catalogRevision = 'authors-1';
  let archiveRevision = 0;
  let resultPage;
  let browseBooks = [];
  let browseAuthorQuery = '';
  let browseFilters = {};
  let semanticWorker;
  let semanticRequest = 0;
  const pendingSemantic = new Map();

  function load(path) {
    if (!requests.has(path)) {
      const suffix = path.startsWith('books/') ? '' : '?v=' + catalogRevision;
      const request = fetch('archive/' + path + suffix).then(async (response) => {
        if (!response.ok) throw new Error('Could not load archive asset.');
        if (!path.endsWith('.gz')) return response.json();
        const decompressed = response.body.pipeThrough(new DecompressionStream('gzip'));
        return new Response(decompressed).json();
      }).catch((error) => {
        requests.delete(path);
        throw error;
      });
      requests.set(path, request);
    }
    return requests.get(path);
  }

  async function catalog() {
    const data = await load('catalog.json');
    data.stopWords ??= new Set(data.stop);
    data.byId ??= new Map(data.books.map((book) => [book.id, book]));
    return data;
  }

  function normalize(value) {
    return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');
  }

  function stem(word) {
    if (word.length > 5 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
    if (word.length > 4 && /s$/.test(word) && !/(ss|us|is)$/.test(word)) return word.slice(0, -1);
    return word;
  }

  function keywords(query, stopWords) {
    const words = normalize(query).match(/[a-z0-9]+/g) || [];
    return [...new Set(words.filter((word) => word.length >= 2 && !stopWords.has(word)).map(stem))].slice(0, 12);
  }

  function shard(term) {
    let value = 0;
    for (const char of term) value = (31 * value + char.charCodeAt(0)) % 128;
    return value.toString(16).padStart(2, '0');
  }

  function searchParams(query, byAuthor, filters = {}) {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (byAuthor) params.set('by', 'author');
    for (const [name, value] of Object.entries(searchGuidance.cleanFilters(filters))) {
      if (value) params.set(name, value);
    }
    return params;
  }

  function exploreLink(query = '', showTexts = false, byAuthor = false, filters = {}) {
    const params = searchParams(query, byAuthor, filters);
    if (showTexts && !query) params.set('texts', '1');
    return '#library' + (params.size ? '?' + params : '');
  }

  function excerptLink(book, position, query = '', byAuthor = false, filters = {}) {
    const params = searchParams(query, byAuthor, filters);
    return '#excerpt/' + book.id + '/' + position + (params.size ? '?' + params : '');
  }

  function savedId(book, position) {
    return 'archive-' + book.id + '-' + position;
  }

  function readSavedId(id) {
    const match = /^archive-(\d+)-(\d+)$/.exec(id);
    return match && [Number(match[1]), Number(match[2])];
  }

  function source(book) {
    return 'https://www.gutenberg.org/ebooks/' + book.id;
  }

  function locateBook(data, passage) {
    let low = 0;
    let high = data.books.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const book = data.books[mid];
      if (passage < book.start) high = mid - 1;
      else if (passage >= book.start + book.count) low = mid + 1;
      else return book;
    }
  }

  function searchText(value) {
    return (normalize(value).match(/[a-z0-9]+/g) || []).join(' ');
  }

  function editDistance(input, candidate) {
    // Adjacent transpositions count as one edit, like a missed or extra key.
    let beforePrevious;
    let previous = Array.from({ length: candidate.length + 1 }, (_, index) => index);
    for (let row = 1; row <= input.length; row++) {
      const current = [row];
      for (let col = 1; col <= candidate.length; col++) {
        const same = input[row - 1] === candidate[col - 1];
        current[col] = Math.min(previous[col] + 1, current[col - 1] + 1, previous[col - 1] + Number(!same));
        if (row > 1 && col > 1 && input[row - 1] === candidate[col - 2] && input[row - 2] === candidate[col - 1]) {
          current[col] = Math.min(current[col], beforePrevious[col - 2] + 1);
        }
      }
      beforePrevious = previous;
      previous = current;
    }
    return previous[candidate.length];
  }

  function authorWords(author) {
    return searchText([author, authorAliases.get(author)].filter(Boolean).join(' ')).split(' ');
  }

  function matchesAuthor(query, author) {
    const normalized = searchText(query);
    if (!normalized || !author) return false;
    const names = authorWords(author);
    return normalized.split(' ').every((part) => names.some((name) =>
      name === part || (part.length >= 2 && name.startsWith(part))));
  }

  function suggestAuthor(query, authors) {
    const parts = searchText(query).split(' ');
    if (parts.join('').length < 4) return;
    const candidates = [...new Set(authors)].map((author) => {
      const names = authorWords(author);
      const distance = parts.reduce((sum, part) => {
        if (names.some((name) => name.startsWith(part))) return sum;
        const limit = part.length >= 7 ? 2 : part.length >= 4 ? 1 : 0;
        const best = Math.min(...names.map((name) => editDistance(part, name)));
        return best <= limit ? sum + best : Infinity;
      }, 0);
      return { author, distance };
    }).filter(({ distance }) => Number.isFinite(distance) && distance <= 2)
      .sort((a, b) => a.distance - b.distance);
    if (candidates[0] && candidates[0].distance !== candidates[1]?.distance) return candidates[0].author;
  }

  async function spellingSuggestion(query, data) {
    const words = [...new Set(query.match(/\p{L}+/gu) || [])].slice(0, 12);
    const candidates = words.filter((word) => {
      const term = normalize(word);
      return /^[a-z]{3,24}$/.test(term) && !data.stopWords.has(term);
    });
    if (!candidates.length) return query;

    const vocabulary = await load('spelling.json.gz');
    const metadata = new Map();
    for (const book of data.books) {
      for (const word of book.author.match(/\p{L}+/gu) || []) {
        const term = normalize(word);
        if (term.length >= 3) metadata.set(term, word);
      }
    }
    for (const book of data.books) {
      for (const word of book.title.match(/\p{L}+/gu) || []) {
        const term = normalize(word);
        if (term.length >= 4 && !metadata.has(term)) metadata.set(term, term);
      }
    }

    const replacements = new Map();
    const lexicon = new Set([...Object.keys(vocabulary), ...metadata.keys()]);
    for (const word of candidates) {
      const term = normalize(word);
      if (lexicon.has(term) || lexicon.has(stem(term))) continue;
      const index = await load('index/' + shard(stem(term)) + '.json.gz');
      if (Object.hasOwn(index, stem(term)) && index[stem(term)].length >= 2) continue;
      const maxEdits = term.length >= 7 ? 2 : 1;
      let best;
      let runnerUp;
      for (const entry of lexicon) {
        if (Math.abs(entry.length - term.length) > maxEdits || entry.length < 3) continue;
        // Most typos retain at least one end. Transpositions at either end still match.
        if (entry[0] !== term[0] && entry.at(-1) !== term.at(-1)) continue;
        const edits = editDistance(term, entry);
        if (edits > maxEdits) continue;
        const count = Object.hasOwn(vocabulary, entry) ? vocabulary[entry] : 0;
        const name = metadata.get(entry);
        const score = 10 * (maxEdits - edits) + Math.log1p(count) + (name ? 2 : 0);
        const match = { word: name || entry, score };
        if (!best || score > best.score) {
          runnerUp = best;
          best = match;
        } else if (!runnerUp || score > runnerUp.score) {
          runnerUp = match;
        }
      }
      if (best && (!runnerUp || best.score - runnerUp.score >= 0.4)) replacements.set(word, best.word);
    }
    return query.replace(/\p{L}+/gu, (word) => replacements.get(word) || word);
  }

  function metadataMatches(query, books) {
    const matches = new Map();
    if (query.length < 3) return matches;
    for (const book of books) {
      const title = searchText(book.title);
      const author = searchText(book.author);
      const exact = title === query || author === query || author.endsWith(' ' + query);
      if (exact || (' ' + title + ' ').includes(' ' + query + ' ') ||
          (' ' + author + ' ').includes(' ' + query + ' ')) matches.set(book.id, exact);
    }
    return matches;
  }

  async function findMatches(titleQuery, data, terms, metadataMatches, filters) {
    const phrases = (data.phrases || []).filter((phrase) => (' ' + titleQuery + ' ').includes(' ' + phrase + ' '));
    const lists = await Promise.all([...terms, ...phrases].map(async (term) => {
      const index = await load('index/' + shard(term) + '.json.gz');
      return Object.hasOwn(index, term) ? index[term] : [];
    }));
    const scores = new Map();
    const exactTopic = phrases.includes(titleQuery);
    for (const [index, list] of lists.entries()) {
      const rarity = Math.log1p(data.passages / (1 + list.length));
      let passage = 0;
      for (const delta of list) {
        passage += delta;
        const match = scores.get(passage) || { weight: 0, coverage: 0, phrase: false };
        match.weight += rarity;
        if (index < terms.length) match.coverage += 1;
        else match.phrase = true;
        scores.set(passage, match);
      }
    }

    const hasExactMetadata = Array.from(metadataMatches.values()).includes(true);
    for (const book of data.books) {
      if (!metadataMatches.has(book.id)) continue;
      const representative = book.start + Math.min(6, book.count - 1);
      if (!scores.has(representative)) scores.set(representative, { weight: 0, coverage: 0, phrase: false });
    }

    const hasExactPhrase = exactTopic && lists[terms.length]?.length > 0;
    const hasAllTerms = terms.length > 1 && Array.from(scores.values()).some((match) => match.coverage === terms.length);
    const ranked = [];
    for (const [passage, match] of scores) {
      const book = locateBook(data, passage);
      if (filters.author && !matchesAuthor(filters.author, book.author)) continue;
      if (hasExactMetadata && !metadataMatches.get(book.id)) continue;
      const titleWeight = metadataMatches.has(book.id) ? 20 + 6 * terms.length : 0;
      if (!titleWeight && (hasExactPhrase ? !match.phrase : hasAllTerms && match.coverage < terms.length)) continue;
      const position = passage - book.start;
      const frontMatterPenalty = position < 3 && book.count > 12 ? 9 : 0;
      ranked.push({
        book, position, coverage: match.coverage, phrase: match.phrase,
        score: match.weight + 8 * match.coverage + 12 * match.phrase + titleWeight - frontMatterPenalty
      });
    }
    ranked.sort((a, b) => b.score - a.score);
    // Put the best match from each book first, then include its other passages.
    const seen = new Set();
    const first = [];
    const rest = [];
    for (const result of ranked) {
      (seen.has(result.book.id) ? rest : first).push(result);
      seen.add(result.book.id);
    }
    // Retain strong matches together before broadening to partial keyword matches.
    const groups = new Map();
    for (const result of first.concat(rest)) {
      const match = scores.get(result.book.start + result.position);
      const group = match.coverage + (match.phrase ? 1 : 0) + (metadataMatches.has(result.book.id) ? terms.length + 1 : 0);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(result);
    }
    return [...groups.keys()].sort((a, b) => b - a).flatMap((key) => groups.get(key));
  }

  function requestSearch(message, timeoutMs) {
    if (typeof Worker !== 'function') return Promise.resolve(null);
    try {
      if (!semanticWorker) {
        const worker = new Worker('semantic-search.mjs?v=' + catalogRevision, { type: 'module' });
        worker.addEventListener('message', ({ data }) => {
          pendingSemantic.get(data.id)?.(data.unavailable ? null : data);
        });
        worker.addEventListener('error', () => {
          if (semanticWorker !== worker) return;
          worker.terminate();
          semanticWorker = null;
          for (const finish of pendingSemantic.values()) finish(null);
        });
        semanticWorker = worker;
      }
      const id = ++semanticRequest;
      return new Promise((resolve) => {
        const finish = (result) => {
          clearTimeout(timeout);
          pendingSemantic.delete(id);
          resolve(result);
        };
        const timeout = setTimeout(() => finish(null), timeoutMs);
        pendingSemantic.set(id, finish);
        try {
          semanticWorker.postMessage({ id, ...message });
        } catch {
          finish(null);
        }
      });
    } catch {
      return Promise.resolve(null);
    }
  }

  function semanticCandidates(data, semantic) {
    if (!semantic || semantic.books.length !== data.books.length ||
        !semantic.books.every(([id, count], index) => {
          const book = data.books[index];
          return book.id === id && book.count === count;
        })) return [];
    return semantic.matches.flatMap(({ passage }) => {
      const book = locateBook(data, passage);
      return book ? [{ book, position: passage - book.start }] : [];
    });
  }

  function isContents(text) {
    return /^\s*(?:table of contents|contents)(?:[.\s:]|$)/i.test(text) ||
      (text.match(/(?:\.\s*){3,}(?:\d+|[ivxlcdm]+)\b/gi) || []).length >= 2;
  }

  async function shortlist(keyword, semantic) {
    // Keep separate quotas so partial keyword matches cannot crowd out semantic candidates.
    const candidates = new Map();
    for (const result of [...keyword.slice(0, 32), ...semantic.slice(0, 32)]) {
      const id = result.book.start + result.position;
      if (!candidates.has(id)) candidates.set(id, result);
    }
    const settled = await Promise.allSettled([...candidates.values()].map(async (result) => ({
      ...result,
      text: await excerptText(result.book, result.position)
    })));
    const loaded = settled.flatMap((result) => result.status === 'fulfilled' ? [result.value] : []);
    if (candidates.size && !loaded.length) throw new Error('Could not read search candidates.');
    return loaded.filter(({ text }) => text && !isContents(text));
  }

  async function rankMatches(query, candidates, termCount) {
    if (!candidates.length) return { matches: [], fallback: false };
    const response = await requestSearch({ query, passages: candidates.map(({ text }) => text) }, 22000);
    if (!response || response.scores.length !== candidates.length || !response.scores.every(Number.isFinite)) {
      return {
        matches: candidates.filter(({ coverage, phrase }) =>
          phrase || (termCount > 0 && coverage === termCount)
        ).slice(0, pageSize),
        fallback: true
      };
    }

    // These logits are relevance scores, not probabilities. Require both an
    // absolute minimum and a score within range of the strongest candidate.
    const scores = response.scores;
    const threshold = Math.max(1, Math.max(...scores) - 4.5);
    const ranked = candidates.map((result, index) => ({ ...result, relevance: scores[index] }))
      .filter(({ relevance }) => relevance >= threshold)
      .sort((a, b) => b.relevance - a.relevance);

    const perBook = new Map();
    for (const result of ranked) {
      const prior = perBook.get(result.book.id) || 0;
      result.displayScore = result.relevance - 0.65 * prior;
      perBook.set(result.book.id, prior + 1);
    }
    return { matches: ranked.sort((a, b) => b.displayScore - a.displayScore), fallback: false };
  }

  function keySentence(text, stopWords) {
    const segmenter = typeof Intl.Segmenter === 'function'
      ? new Intl.Segmenter('en', { granularity: 'sentence' })
      : null;
    const sentences = text.split(/\n\s*\n/).flatMap((paragraph) =>
      segmenter
        ? Array.from(segmenter.segment(paragraph), ({ segment }) => segment.trim())
        : paragraph.match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g)?.map((sentence) => sentence.trim()) || []
    ).filter(Boolean);
    const words = (sentence) => (normalize(sentence).match(/[a-z]+/g) || [])
      .filter((word) => word.length >= 3 && !stopWords.has(word))
      .map(stem);
    const frequency = new Map();
    const candidates = sentences.map((sentence) => {
      const terms = [...new Set(words(sentence))];
      for (const term of terms) frequency.set(term, (frequency.get(term) || 0) + 1);
      return { sentence, terms, length: sentence.split(/\s+/).length };
    });

    let best = sentences[0] || text;
    let bestScore = -Infinity;
    for (const [index, { sentence, terms, length }] of candidates.entries()) {
      const overlap = terms.reduce((total, term) => total + Math.log(frequency.get(term)), 0);
      const complete = /[.!]["”’)]*$/.test(sentence);
      const dependsOnContext = /^(?:and|but|however|therefore|thus|then|this|it|he|she|they|i|you|we)\b/i.test(sentence);
      const score = overlap / Math.sqrt(Math.max(1, terms.length))
        + (complete ? 1.7 : 0)
        + (length >= 8 && length <= 60 ? 1.2 : 0)
        - (dependsOnContext ? 0.85 : 0)
        - Math.min(index, 12) * 0.12;
      if (score > bestScore) {
        best = sentence;
        bestScore = score;
      }
    }

    const cleaned = best.replace(/\s+/g, ' ').replace(/_([^_]+)_/g, '$1').trim();
    const parts = cleaned.split(' ');
    if (parts.length <= 42) return cleaned;
    const firstClause = cleaned.match(/^(.{20,}?)[:;]\s/)?.[1];
    if (firstClause && firstClause.split(' ').length <= 42) return firstClause + '…';
    return parts.slice(0, 42).join(' ') + '…';
  }

  function excerptText(book, position) {
    return load('books/' + book.id + '.json.gz').then((passages) => passages[position]);
  }

  function matchingWord(word, terms) {
    return terms.includes(stem(normalize(word)));
  }

  function preview(text, terms) {
    const words = text.replace(/\s+/g, ' ').split(' ');
    const found = words.findIndex((word) => (word.match(/[\p{L}\p{N}]+/gu) || []).some((part) => matchingWord(part, terms)));
    const start = Math.max(0, found - 14);
    const end = Math.min(words.length, start + 44);
    return (start ? '…' : '') + words.slice(start, end).join(' ') + (end < words.length ? '…' : '');
  }

  function highlight(node, text, terms) {
    let offset = 0;
    for (const match of text.matchAll(/[\p{L}\p{N}]+/gu)) {
      if (!matchingWord(match[0], terms)) continue;
      node.append(text.slice(offset, match.index));
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      node.append(mark);
      offset = match.index + match[0].length;
    }
    node.append(text.slice(offset));
  }

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function link(className, value, href, symbol) {
    const anchor = element('a', className, value);
    anchor.href = href;
    if (symbol) anchor.append(icon(symbol));
    return anchor;
  }

  function passageSection(position, count, text) {
    const heading = text.split('\n\n').find((paragraph) => paragraph.length < 100 &&
      /^(?:(?:BOOK|CHAPTER|PART|SECTION)\s+(?:[IVXLCDM]+|\d+)|(?:FIRST|SECOND|THIRD) ESSAY)[.\s]/i.test(paragraph));
    return (heading ? heading + ', ' : '') + 'Passage ' + (position + 1) + ' of ' + count;
  }

  function passageMinutes(text) {
    return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
  }

  function resultReason(book, text, query, terms, curatedReason) {
    if (curatedReason) return curatedReason;
    const normalized = searchText(query);
    if (normalized && searchText(book.title).includes(normalized)) return 'Matches the work you searched for.';
    if (normalized && searchText(book.author).includes(normalized)) return 'Written by the author you searched for.';
    const found = [...new Set((text.match(/[a-zA-Z]+/g) || []).filter((word) => terms.includes(stem(normalize(word)))))].slice(0, 3);
    return found.length ? 'Discusses ' + found.map((word) => '“' + word + '”').join(', ') + '.' : 'A related passage to consider alongside your question.';
  }

  function excerptCard(book, position, text, query, terms, onBookmark, filters = {}, curatedReason = '') {
    const card = element('article', 'excerpt-card');
    const content = element('div', 'excerpt-card-content');
    const title = element('h3');
    const href = excerptLink(book, position, query, false, filters);
    title.append(link('card-link', book.title, href));
    const author = element('p', 'card-author', book.author);
    const snippet = element('p', 'excerpt-preview');
    highlight(snippet, preview(text, terms), terms);
    const actions = element('div', 'excerpt-actions');
    const read = link('read-link', 'Read passage', href, 'arrow-right');
    read.setAttribute('aria-label', 'Read passage from ' + book.title);
    const bookmark = element('button', 'icon-button');
    bookmark.type = 'button';
    bookmark.append(icon('bookmark'));
    wireBookmark(bookmark, { id: savedId(book, position), title: book.title + ', passage ' + (position + 1) }, onBookmark);
    actions.append(read, bookmark);
    const context = element('p', 'result-context', passageSection(position, book.count, text) + ', about ' + passageMinutes(text) + ' min, original text');
    const reason = element('p', 'result-reason', resultReason(book, text, query, terms, curatedReason));
    content.append(title, author, context, snippet, reason, actions);
    card.append(content);
    return card;
  }

  function browseCard(book, authorQuery = '', filters = {}) {
    const card = element('article', 'excerpt-card browse-card');
    const title = element('h3');
    const href = authorQuery ? excerptLink(book, 0, authorQuery, true, filters) : exploreLink(book.title.slice(0, 160), false, false, filters);
    title.append(link('card-link', book.title, href));
    card.append(title, element('p', 'card-author', book.author));
    return card;
  }

  function showMoreBooks(focus = true) {
    const list = get('archive-list');
    const cards = browseBooks.splice(0, 24).map((book) => browseCard(book, browseAuthorQuery, browseFilters));
    list.append(...cards);
    get('archive-more').hidden = browseBooks.length === 0;
    if (focus) cards[0]?.querySelector('a').focus();
  }

  async function showNext(page) {
    const button = get('archive-more');
    const list = get('archive-list');
    button.disabled = true;
    button.textContent = 'Loading works…';
    list.setAttribute('aria-busy', 'true');
    const group = page.groups.slice(page.offset, page.offset + pageSize);
    try {
      const cards = await Promise.all(group.map((matches) => resultGroup(matches, page)));
      if (resultPage !== page) return;
      list.append(...cards);
      page.offset += cards.length;
      button.hidden = page.offset >= page.groups.length;
      if (page.offset > pageSize) cards[0]?.querySelector('a').focus();
    } finally {
      if (resultPage === page) {
        list.removeAttribute('aria-busy');
        button.disabled = false;
        button.textContent = 'Show more works';
      }
    }
  }

  async function resultGroup(matches, page) {
    const first = matches[0];
    const text = first.text || await excerptText(first.book, first.position);
    const card = excerptCard(first.book, first.position, text, page.query, page.terms, undefined, page.filters, first.curatedReason);
    card.classList.add('result-group');
    if (matches.length === 1) return card;
    const details = element('details');
    details.append(element('summary', '', (matches.length - 1) + ' more matching ' + (matches.length === 2 ? 'passage' : 'passages') + ' in this work'));
    const additional = element('div');
    const status = element('p', 'archive-group-status');
    status.setAttribute('role', 'status');
    const passages = element('div');
    const more = element('button', 'secondary-button', 'Show more passages in this work');
    more.type = 'button';
    let offset = 1;
    let loading = false;
    async function appendMatches() {
      if (loading) return;
      loading = true;
      more.disabled = true;
      more.textContent = 'Loading passages…';
      status.replaceChildren(loadingMessage('Loading passages…'));
      passages.setAttribute('aria-busy', 'true');
      try {
        const entries = await Promise.all(matches.slice(offset, offset + 5).map(async (match) =>
          excerptCard(match.book, match.position, match.text || await excerptText(match.book, match.position), page.query, page.terms, undefined, page.filters, match.curatedReason)));
        if (resultPage !== page) return;
        more.remove();
        passages.append(...entries);
        offset += entries.length;
        if (offset < matches.length) additional.append(more);
        status.replaceChildren();
      } catch {
        status.textContent = 'Couldn’t load these passages.';
        additional.append(more);
      } finally {
        passages.removeAttribute('aria-busy');
        loading = false;
        more.disabled = false;
        more.textContent = 'Show more passages in this work';
      }
    }
    details.addEventListener('toggle', () => { if (details.open && offset === 1) appendMatches(); });
    more.addEventListener('click', appendMatches);
    additional.append(status, passages);
    details.append(additional);
    card.append(details);
    return card;
  }

  async function curatedMatches(topic, data) {
    if (!topic) return [];
    const guides = searchGuidance.records();
    const results = await Promise.all(topic.guides.map(async (key) => {
      const guide = guides.find((entry) => entry.key === key);
      const id = guide?.source?.match(/gutenberg\.org\/(?:files|ebooks)\/(\d+)/)?.[1];
      const book = data.byId.get(Number(id));
      if (!book || !guide.quote) return;
      const passages = await load('books/' + book.id + '.json.gz');
      const target = searchText(guide.quote);
      const position = passages.findIndex((text) => searchText(text).includes(target));
      if (position < 0) return;
      return { book, position, text: passages[position], curated: true, curatedReason: guide.description };
    }));
    return results.filter(Boolean);
  }

  async function findGuidedPassages(query, data, filters) {
    const candidates = readings.flatMap((reading) => {
      const id = reading.source.match(/gutenberg\.org\/(?:files|ebooks)\/(\d+)/)?.[1];
      const book = data.byId.get(Number(id));
      if (!book || (filters.author && !matchesAuthor(filters.author, book.author))) return [];
      return reading.passages.filter((passage) => passage.summary).map((passage) => ({
        book, passage, modelText: passage.summary + ' ' + passage.text
      }));
    });
    if (!candidates.length) return [];
    const response = await requestSearch({ query, passages: candidates.map(({ modelText }) => modelText) }, 22000);
    const scores = response?.scores;
    if (!scores || scores.length !== candidates.length || !scores.every(Number.isFinite)) return [];
    const ranked = candidates.map((candidate, index) => ({ ...candidate, score: scores[index] }))
      .filter(({ score }) => score >= Math.max(1, Math.max(...scores) - 3))
      .sort((a, b) => b.score - a.score).slice(0, 6);
    const matches = await Promise.allSettled(ranked.map(async ({ book, passage }) => {
      const passages = await load('books/' + book.id + '.json.gz');
      const quote = searchText(passage.text);
      const position = passages.findIndex((text) => searchText(text).includes(quote));
      if (position < 0) return null;
      return { book, position, text: passages[position], curatedReason: passage.summary };
    }));
    return matches.flatMap((result) => result.status === 'fulfilled' && result.value ? [result.value] : []);
  }

  async function filteredMatches(matches, filters) {
    const eligible = matches.filter(({ book }) => !filters.author || matchesAuthor(filters.author, book.author));
    if (!filters.minutes) return eligible;
    const passages = await Promise.all(eligible.map(async (match) => ({ ...match,
      text: match.text || await excerptText(match.book, match.position) })));
    return passages.filter(({ text }) => passageMinutes(text) <= Number(filters.minutes));
  }

  function loadingMessage(text) {
    const message = element('span', 'archive-loading-status');
    message.append(icon('loading'), text);
    return message;
  }

  function showError(onRetry) {
    const retry = element('button', 'text-button', 'Try again');
    retry.type = 'button';
    retry.addEventListener('click', onRetry);
    get('archive-status').replaceChildren('Couldn’t load the text collection. ', retry);
  }

  async function show(query, byAuthor, guideAuthors, hasGuides, filters = {}) {
    const revision = ++archiveRevision;
    const list = get('archive-list');
    const loading = get('archive-loading');
    const status = get('archive-status');
    const title = get('archive-results-title');
    const suggestion = get('search-suggestion');
    suggestion.hidden = true;
    suggestion.replaceChildren();
    resultPage = null;
    browseBooks = [];
    browseAuthorQuery = '';
    browseFilters = filters;
    const more = get('archive-more');
    more.hidden = true;
    list.classList.toggle('browse-grid', !query || byAuthor);
    list.replaceChildren();
    list.setAttribute('aria-busy', 'true');
    loading.hidden = false;
    title.textContent = query ? byAuthor ? 'Works by author' : 'Search results' : 'Text collection';
    status.replaceChildren(loadingMessage(query ? 'Searching texts…' : 'Loading the collection…'));
    const topic = !byAuthor && searchGuidance.intent(query);
    const interpretation = get('search-interpretation');
    interpretation.hidden = !topic;
    interpretation.textContent = topic ? 'Showing passages about “' + topic.query + '”.' : '';
    try {
      const data = await catalog();
      if (revision !== archiveRevision) return;
      if (filters.level === 'introductory') {
        status.textContent = hasGuides ? 'Introductory guides matching your search are shown above.' : 'No introductory guides match these filters. Try another topic, author, or reading time.';
        return;
      }
      if (!query) {
        if (filters.minutes) {
          status.textContent = 'Enter a topic to find original passages within your reading time.';
          return;
        }
        const books = data.books.filter((book) => !filters.author || matchesAuthor(filters.author, book.author));
        status.textContent = filters.author ? books.length + ' works by “' + filters.author + '”'
          : data.books.length.toLocaleString() + ' books and essays, with ' + data.passages.toLocaleString() + ' passages you can search.';
        const first = featured.map((id) => books.find((book) => book.id === id)).filter(Boolean);
        list.append(...first.map((book) => browseCard(book, '', filters)));
        browseBooks = books.filter((book) => !first.includes(book))
          .sort((a, b) => a.title.localeCompare(b.title));
        more.textContent = 'Show more texts';
        more.disabled = false;
        more.hidden = browseBooks.length === 0;
        if (!first.length) showMoreBooks(false);
        return;
      }
      if (byAuthor) {
        browseAuthorQuery = query;
        browseBooks = data.books.filter((book) => matchesAuthor(query, book.author))
          .sort((a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title));
        const count = browseBooks.length;
        status.textContent = count ? count + (count === 1 ? ' work' : ' works') + ' for “' + query + '”'
          : hasGuides ? 'See the guided readings above for “' + query + '”.'
          : 'No works for “' + query + '”. Try the author’s last name.';
        if (!count && !hasGuides) {
          const corrected = suggestAuthor(query, [...guideAuthors, ...data.books.map(({ author }) => author)]);
          if (corrected) {
            suggestion.append('Did you mean ', link('read-link', corrected, exploreLink(corrected, false, true, filters)), '?');
            suggestion.hidden = false;
          }
        }
        more.textContent = 'Show more works';
        more.disabled = false;
        showMoreBooks(false);
        return;
      }
      const terms = keywords(topic ? topic.query : query, data.stopWords);
      const titleQuery = query.includes('"') ? query : topic?.archiveTitle || query;
      const normalized = searchText(titleQuery);
      const eligibleBooks = data.books.filter((book) => !filters.author || matchesAuthor(filters.author, book.author));
      const metadata = metadataMatches(normalized, eligibleBooks);
      const directLookup = Array.from(metadata.values()).includes(true);
      if (!directLookup) {
        spellingSuggestion(query, data).then((corrected) => {
          if (revision !== archiveRevision || corrected === query) return;
          suggestion.append('Did you mean ', link('read-link', corrected, exploreLink(corrected, false, false, filters)), '?');
          suggestion.hidden = false;
        }).catch(() => {});
      }
      const [keyword, semantic, curated, guided] = await Promise.all([
        findMatches(normalized, data, terms, metadata, filters),
        directLookup || !terms.length ? null : requestSearch({ query, warmReranker: true }, 15000),
        curatedMatches(topic, data),
        directLookup || !terms.length || query.includes('"') ? [] : findGuidedPassages(query, data, filters)
      ]);
      if (revision !== archiveRevision) return;

      let matches = keyword;
      let fallback = false;
      if (!directLookup) {
        status.replaceChildren(loadingMessage('Checking passage relevance…'));
        const semanticMatches = semanticCandidates(data, semantic)
          .filter(({ book }) => !filters.author || matchesAuthor(filters.author, book.author));
        const candidates = await filteredMatches(await shortlist(keyword, semanticMatches), filters);
        if (revision !== archiveRevision) return;
        ({ matches, fallback } = await rankMatches(query, candidates, terms.length));
        if (revision !== archiveRevision) return;
      }
      const selected = new Map();
      for (const match of await filteredMatches(curated.concat(guided, matches), filters)) {
        const key = match.book.id + '/' + match.position;
        if (!selected.has(key)) selected.set(key, match);
      }
      if (revision !== archiveRevision) return;
      matches = [...selected.values()];
      const groups = new Map();
      for (const match of matches) {
        if (!groups.has(match.book.id)) groups.set(match.book.id, []);
        groups.get(match.book.id).push(match);
      }
      status.textContent = matches.length
        ? matches.length.toLocaleString() + (matches.length === 1 ? ' passage' : ' passages') + ' for “' + query + '”'
          + ' across ' + groups.size + (groups.size === 1 ? ' work' : ' works')
          + (fallback ? '. These are keyword matches.' : '')
        : hasGuides ? 'See the guided readings for “' + query + '”.'
        : 'No close passage matches for “' + query + '”. Try another topic or relax the filters.';
      if (!matches.length) return;
      resultPage = { groups: [...groups.values()], query, terms, filters, offset: 0 };
      await showNext(resultPage);
    } catch {
      if (revision === archiveRevision) showError(() => show(query, byAuthor, guideAuthors, hasGuides, filters));
    } finally {
      if (revision === archiveRevision) {
        list.removeAttribute('aria-busy');
        loading.hidden = true;
      }
    }
  }

  function init() {
    catalog().then((data) => searchGuidance.setAuthors(data.books.map(({ author }) => author))).catch(() => {});
    get('archive-more').addEventListener('click', () => {
      if (resultPage) {
        const page = resultPage;
        showNext(page).catch(() => {
          if (resultPage !== page) return;
          const more = get('archive-more');
          more.textContent = 'Retry loading works';
        });
      }
      else showMoreBooks();
    });
  }

  async function showExcerpt(number, position, query, byAuthor, backTo, isCurrent, filters = {}) {
    const view = get('excerpt');
    const back = link('back-link', backTo === 'saved' ? 'Back to saved readings' : 'Back to the library',
      backTo === 'saved' ? '#saved' : exploreLink(query, true, byAuthor, filters));
    const title = element('h1', '', 'Loading passage…');
    title.id = 'excerpt-title';
    title.tabIndex = -1;
    const header = element('div', 'reader-header');
    header.append(title);
    const loading = element('div', 'loading-preview');
    loading.setAttribute('aria-hidden', 'true');
    loading.append(element('span'), element('span'), element('span'));
    header.setAttribute('aria-busy', 'true');
    view.replaceChildren(back, header, loading);
    try {
      const data = await catalog();
      const book = data.byId.get(number);
      if (!book || position >= book.count) throw new RangeError('Passage not found.');
      const bookPassages = await load('books/' + book.id + '.json.gz');
      const text = bookPassages[position];
      if (!isCurrent()) return;
      const label = element('p', 'archive-passage-label', 'Passage ' + (position + 1) + ' of ' + book.count);
      title.textContent = book.title;
      header.prepend(label);
      header.append(element('p', 'reader-byline', book.author));

      const save = element('button', 'save-reader');
      save.type = 'button';
      save.append(icon('bookmark'), element('span', 'save-label'));
      wireBookmark(save, { id: savedId(book, position), title: book.title + ', passage ' + (position + 1) });
      header.append(save);

      const original = element('article', 'archive-original');
      const terms = byAuthor ? [] : keywords(query, data.stopWords);
      for (const paragraph of text.split('\n\n')) {
        const node = element('p');
        highlight(node, paragraph, terms);
        original.append(node);
      }

      const controls = element('nav', 'excerpt-navigation');
      controls.setAttribute('aria-label', 'Passages in this book');
      for (const [direction, name, symbol] of [[-1, 'Previous passage', 'arrow-left'], [1, 'Next passage', 'arrow-right']]) {
        const next = position + direction;
        if (next < 0 || next >= book.count) continue;
        const anchor = link('read-link', name, excerptLink(book, next, query, byAuthor, filters));
        if (direction < 0) anchor.prepend(icon(symbol));
        else anchor.append(icon(symbol));
        controls.append(anchor);
      }
      const fullText = link('source-link', 'Read the full work at Project Gutenberg', source(book), 'external');
      fullText.target = '_blank';
      fullText.rel = 'noopener noreferrer';
      const assistant = passageAssistant.panel(book.author + ', ' + book.title, () => ({
        focus: true,
        passages: [
          text.slice(0, 2600),
          bookPassages[position - 1]?.slice(-650),
          bookPassages[position + 1]?.slice(0, 650)
        ].filter(Boolean)
      }));
      const summary = book.id === 10661 && position === 41
        ? passageSummary('Epictetus argues that a tyrant can restrain your body, while your judgments and choices remain within your power.')
        : passageSummary(keySentence(text, data.stopWords), true);
      summary.classList.add('archive-summary');
      const lessonLinks = textLessons.forExcerpt(book.id, text);
      view.append(summary, textLessons.render(lessonLinks), original);
      if (lessonLinks.links.length) {
        view.append(link('read-link', 'Study in a lesson', readingPlace.lessonHref(lessonLinks.links[0].href)));
      }
      const relatedWork = discovery.workSection(book.id);
      if (relatedWork) view.append(relatedWork);
      view.append(assistant, controls, fullText);
      const targets = [...original.querySelectorAll('p')];
      targets.forEach((target) => { target.dataset.studyKind = 'quote'; });
      studyTools.attach(view, {
        key: 'excerpt/' + book.id + '/' + position, route: '#excerpt/' + book.id + '/' + position,
        title: book.title, author: book.author, work: book.title,
        section: passageSection(position, book.count, text), source: source(book), edition: 'Project Gutenberg edition', quoteKind: 'quote'
      }, targets, original);
      document.title = book.title + ' – Grove';
    } catch {
      if (!isCurrent()) return;
      title.textContent = 'Couldn’t load this passage';
      header.append(element('p', 'reader-byline', 'Reload the page to try again, or go back to the library to find another passage.'));
    } finally {
      header.removeAttribute('aria-busy');
      loading.remove();
    }
  }

  async function savedCards(ids, onBookmark) {
    const pairs = ids.map(readSavedId).filter(Boolean);
    if (!pairs.length) return [];
    const data = await catalog();
    return Promise.all(pairs.map(async ([number, position]) => {
      const book = data.byId.get(number);
      if (!book || position >= book.count) return null;
      return excerptCard(book, position, await excerptText(book, position), '', [], onBookmark);
    })).then((cards) => cards.filter(Boolean));
  }

  const counts = () => catalog().then((data) => ({ books: data.books.length, passages: data.passages }));
  return { counts, exploreLink, init, matchesAuthor, show, showExcerpt, savedCards };
})();
