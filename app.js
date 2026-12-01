'use strict';

const icons = {
  book: '<path d="M12 6.5C9.6 4.5 6.4 4 3 4.7v14.5c3.4-.7 6.6-.2 9 1.8 2.4-2 5.6-2.5 9-1.8V4.7c-3.4-.7-6.6-.2-9 1.8Zm0 0v14.4"/>',
  bookmark: '<path d="M6 4.5h12v16l-6-4-6 4z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.7"/><path d="m15 15 4.5 4.5"/>',
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5m6 6-6-6 6-6"/>',
  'arrow-down': '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  external: '<path d="M13 5h6v6m0-6-8 8m7 0v6H5V6h6"/>',
  paths: '<path d="M5 19c0-6 14-4 14-12"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/>',
  tree: '<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="6" r="1.6"/><circle cx="19" cy="6" r="1.6"/><circle cx="5" cy="18" r="1.6"/><circle cx="19" cy="18" r="1.6"/><path d="M10 10.2 6.3 7.2m7.7 3 3.7-3m-7.7 6.6-3.7 3m7.7-3 3.7 3"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6"/><path d="M12 16.8h.01"/>',
  notebook: '<path d="M6 3.8h11a1 1 0 0 1 1 1v14.4a1 1 0 0 1-1 1H6zM9 3.8v16.4M12 8h3.5M12 11.5h3.5"/>',
  settings: '<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};

const get = (id) => document.getElementById(id);
const library = get('library');
const saved = get('saved');
const notebookView = get('notebook');
const questions = get('questions');
const reader = get('reader');
const pathReader = get('path-reader');
const pathContext = get('path-context');
const excerpt = get('excerpt');
const search = get('query');
const searchByAuthor = get('search-author');
const duration = get('duration');
const topics = ['All topics', ...new Set(readings.map((reading) => reading.topic))];
const storageKey = 'philosophy-in-pages-v1';
const narrowReader = matchMedia('(max-width: 690px)');
const stopWords = new Set('a about all am an and are as at be can could did do does for from had has have how i if in is it its make me my of on one or our should so that the them then there these they this to was we were what when where which who why will with would you your'.split(' '));
let preferences = { saved: [], notes: {}, paths: {} };
let topic = topics[0];
let currentView = '';
let returnView = 'library';
let returnToExplore = '#library';
let returnFromExcerpt = 'library';
let routeRevision = 0;
let savedRevision = 0;
let moveCompanion = () => {};

function icon(name) {
  const node = document.createElement('span');
  node.dataset.icon = name;
  setIcon(node);
  return node;
}

function setIcon(node) {
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[node.dataset.icon] + '</svg>';
}

function addIcons(root) {
  root.querySelectorAll('[data-icon]').forEach(setIcon);
}

function loadPreferences() {
  try {
    const state = JSON.parse(localStorage.getItem(storageKey));
    if (state && Array.isArray(state.saved) && state.notes && typeof state.notes === 'object') {
      return state;
    }
  } catch {
    // Reading works when browser storage is unavailable.
  }
  return { saved: [], notes: {} };
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
    accounts.capture();
    return true;
  } catch {
    return false;
  }
}

function words(text) {
  return (text.toLowerCase().match(/[a-z]+/g) || []).map((word) => {
    if (word.length > 4 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
    return word;
  });
}

const searchIndex = new Map(readings.map((reading) => [
  reading.id,
  {
    title: new Set(words([reading.title, reading.topic, reading.author, reading.work].join(' '))),
    keywords: new Set(words(reading.keywords)),
    guide: new Set(words([reading.question, reading.description, reading.context].join(' ')))
  }
]));

function matchScore(reading, terms) {
  const index = searchIndex.get(reading.id);
  return terms.reduce((score, term) => score + 6 * index.title.has(term) + 4 * index.keywords.has(term) + 2 * index.guide.has(term), 0);
}

function matchingGuides(query) {
  const terms = [...new Set(words(query).filter((term) => !stopWords.has(term) && term.length > 1))];
  if (!terms.length) return [];
  return readings
    .filter((reading) => {
      const { title, keywords, guide } = searchIndex.get(reading.id);
      return terms.every((term) => title.has(term) || keywords.has(term) || (terms.length > 1 && guide.has(term)));
    })
    .map((reading) => ({ reading, score: matchScore(reading, terms) }))
    .sort((a, b) => b.score - a.score)
    .map(({ reading }) => reading);
}

function updateTopicButtons() {
  get('topics').querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.textContent === topic));
  });
}

function renderLibrary() {
  const results = readings.filter((reading) => (topic === topics[0] || reading.topic === topic) &&
    (duration.value === 'all' || reading.minutes <= Number(duration.value)));
  get('reading-list').replaceChildren(...results.map(makeCard));
  get('results-title').textContent = topic === topics[0] ? 'Core readings' : topic + ' readings';
  get('result-count').textContent = results.length === readings.length
    ? readings.length + ' short readings, each with notes beside every passage.'
    : results.length + (results.length === 1 ? ' reading' : ' readings') + ' of ' + readings.length;
  get('no-results').hidden = results.length !== 0;
  const topicLink = get('archive-topic-link');
  topicLink.hidden = topic === topics[0];
  topicLink.href = archive.exploreLink(topic);
  topicLink.textContent = 'Search the full texts for ' + topic.toLowerCase();
  updateTopicButtons();
}

const featuredReading = 'examined-life';
let landingDrawn = false;

function renderLanding() {
  if (landingDrawn) return;
  landingDrawn = true;
  const reading = readings.find((item) => item.id === featuredReading) || readings[0];
  get('landing-action').href = '#read/' + reading.id;
  // The landing's one load moment: the hero settles in once, on first visit.
  const hero = get('explore-intro');
  hero.classList.add('is-entering');
  setTimeout(() => hero.classList.remove('is-entering'), 900);

  const lede = get('landing-lede');
  const summary = (books) => 'Each reading is a short passage from a great text with a note in plain English beside it. '
    + 'Grove has ' + readings.length + ' core readings and ' + readingPaths.length + ' reading paths'
    + (books ? ', and you can search ' + books + ' full texts.' : '.');
  lede.textContent = summary();

  // A real passage with its real note. The reader can switch between the reading's passages.
  get('landing-reading-text').textContent = reading.passages.length + ' passages from ' + reading.author + '’s '
    + reading.work + ', each with the note Grove shows beside it. Choose one to read its note.';
  const figure = get('landing-passage');
  const switcher = get('landing-switch');
  const buttons = reading.passages.map((passage, index) => {
    const button = pathElement('button', passage.title);
    button.type = 'button';
    button.addEventListener('click', () => show(index));
    return button;
  });
  switcher.append(...buttons);
  function show(index) {
    const passage = reading.passages[index];
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    slidePill(switcher.querySelector('.segmented-thumb'), buttons[index]);
    const quote = pathElement('blockquote', passage.text);
    quote.cite = reading.source;
    const caption = pathElement('figcaption');
    caption.append(byline(reading.author, reading.work), ' ', pathElement('span', reading.section, 'citation'));
    const text = pathElement('div', '', 'landing-quote');
    text.append(quote, caption);
    const note = pathElement('div', '', 'landing-note');
    note.append(pathElement('p', 'The note beside it', 'note-label'), pathElement('p', passage.plain),
      pathElement('p', passage.term, 'landing-term'));
    figure.replaceChildren(text, note);
  }
  const famous = reading.passages.findIndex((item) => /unexamined/.test(item.text));
  requestAnimationFrame(() => show(famous >= 0 ? famous : 0));

  // Counts, all taken from the data files.
  const ideas = ideaGroups.reduce((count, group) => count + group.nodes.length, 0);
  const stats = get('landing-stats');
  const stat = (value, label) => {
    const item = pathElement('div');
    item.append(pathElement('dd', String(value)), pathElement('dt', label));
    return item;
  };
  const books = stat('', 'full texts in the collection');
  const passages = stat('', 'passages you can search');
  stats.replaceChildren(stat(readings.length, 'core readings with notes'), stat(readingPaths.length, 'reading paths'),
    stat(ideas, 'ideas on The Tree'), books, passages);
  archive.counts().then(({ books: bookTotal, passages: passageTotal }) => {
    lede.textContent = summary(bookTotal);
    books.querySelector('dd').textContent = bookTotal.toLocaleString();
    passages.querySelector('dd').textContent = passageTotal.toLocaleString();
  }).catch(() => { books.remove(); passages.remove(); });

  const lessons = [...new Set(readingPaths.map((path) => path.steps.length))];
  get('paths-intro').textContent = readingPaths.length + ' guided paths, from ' + readingPaths[0].title + ' to '
    + readingPaths.at(-1).title + '. ' + (lessons.length === 1
      ? 'Each has ' + lessons[0] + ' short lessons, and Grove remembers where you stopped.'
      : 'Grove remembers where you stopped in each one.');

  get('landing-tree-text').textContent = 'A map of ' + ideas + ' ideas on ' + ideaGroups.length
    + ' branches, all growing from one question: how should we understand and live in the world? Each idea leads to a reading.';
  get('landing-tree').querySelector('.landing-tree-drawing').replaceChildren(ideaMap.drawing());
}

function updateSearchMode(byAuthor) {
  searchByAuthor.checked = byAuthor;
  get('search-all').checked = !byAuthor;
  search.placeholder = byAuthor ? 'Try “Nietzsche”' : 'Try “free will”';
  get('query-label').textContent = byAuthor ? 'Search by author name' : 'Search passages, titles, or authors';
}

function renderExplore(query, byAuthor, filters) {
  updateSearchMode(byAuthor);
  searchGuidance.applyFilters(filters);
  searchGuidance.hideSuggestions();
  search.value = query;
  const searching = Boolean(query || searchGuidance.hasFilters(filters));
  get('explore-intro').hidden = searching;
  get('guided-readings').hidden = searching;
  get('clear-search').hidden = !searching;
  get('clear-search').href = archive.exploreLink('', false, byAuthor);
  get('paths').hidden = searching;
  get('landing-tree').hidden = searching;
  if (!searching) {
    renderLanding();
    renderPaths();
    renderLibrary();
  }
  const count = searchGuidance.renderGuides(query, byAuthor, filters);
  renderIdeaMatches(query, byAuthor);
  const guideAuthors = searchGuidance.records().map(({ author }) => author);
  archive.show(query, byAuthor, guideAuthors, count > 0, filters);
}

// Ideas on The Tree that match a search. A word counts when an idea's title or
// branch has a word starting with it, or a thinker's name matches it exactly.
function renderIdeaMatches(query, byAuthor) {
  const normal = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const split = (text) => normal(text).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const tokens = [...new Set(split(query).filter((word) => !stopWords.has(word)))];
  const results = tokens.length ? ideaMap.ideas().map((idea) => {
    const text = split(byAuthor ? '' : idea.title + ' ' + idea.branch);
    const people = split(idea.names);
    const rank = tokens.filter((token) => text.some((word) => word.startsWith(token)) || people.includes(token)
      || (byAuthor && people.some((word) => word.startsWith(token)))).length;
    return { idea, rank };
  }).filter(({ rank }) => rank === tokens.length).sort((a, b) => b.rank - a.rank) : [];
  const box = get('idea-results');
  box.hidden = !results.length;
  if (!results.length) return;
  get('idea-results-title').textContent = results.length + (results.length === 1 ? ' idea on The Tree matches' : ' ideas on The Tree match');
  const pattern = new RegExp('\\b(' + tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig');
  const highlight = (element, text) => {
    let last = 0;
    for (const match of text.matchAll(pattern)) {
      element.append(text.slice(last, match.index));
      const hit = document.createElement('span');
      hit.className = 'hit';
      hit.textContent = match[0];
      element.append(hit);
      last = match.index + match[0].length;
    }
    element.append(text.slice(last));
  };
  get('idea-results-list').replaceChildren(...results.map(({ idea }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'guided-search-card';
    link.href = '#tree/ideas/' + idea.id;
    const title = document.createElement('strong');
    highlight(title, idea.title);
    const meta = document.createElement('span');
    highlight(meta, (idea.names ? idea.names + '. ' : '') + 'On the ' + idea.branch + ' branch.');
    link.append(title, meta);
    item.append(link);
    return item;
  }));
}

function renderSaved() {
  const revision = ++savedRevision;
  const items = preferences.saved.map((id) => readings.find((reading) => reading.id === id)).filter(Boolean);
  const excerpts = get('saved-excerpts');
  const archiveIds = preferences.saved.filter((id) => /^archive-\d+-\d+$/.test(id));
  get('saved-list').replaceChildren(...items.map(makeCard));
  excerpts.replaceChildren();
  get('no-saved').hidden = items.length + archiveIds.length > 0;
  const count = items.length + archiveIds.length;
  const countLabel = count ? count + (count === 1 ? ' reading' : ' readings') : '';
  get('saved-count').textContent = countLabel;
  if (!archiveIds.length) return;
  archive.savedCards(archiveIds, () => {
    renderSaved();
    get('saved-title').focus();
  }).then((cards) => {
    if (revision === savedRevision) excerpts.append(...cards);
  }).catch(() => {
    if (revision === savedRevision) get('saved-count').textContent = 'Couldn’t load the passages you saved from the text collection. Reload the page to try again.';
  });
}

function wireBookmark(button, reading, onChange) {
  const render = () => {
    const isSaved = preferences.saved.includes(reading.id);
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', 'Save ' + reading.title);
    button.title = isSaved ? 'Remove from saved readings' : 'Save reading';
    const label = button.querySelector('.save-label');
    if (label) label.textContent = isSaved ? 'Saved' : 'Save reading';
  };

  button.addEventListener('click', () => {
    const index = preferences.saved.indexOf(reading.id);
    if (index >= 0) {
      preferences.saved = preferences.saved.filter((id) => id !== reading.id);
    } else {
      preferences.saved.unshift(reading.id);
    }
    persist();
    render();
    onChange?.();
    if (index >= 0 && currentView === 'saved') offerUndo(reading, index);
  });
  render();
}

function byline(author, work) {
  const line = document.createDocumentFragment();
  const cite = document.createElement('cite');
  cite.textContent = work;
  line.append(author + ', ', cite);
  return line;
}

// Removing a saved reading offers Undo instead of asking first.
function offerUndo(reading, index) {
  const status = get('saved-status');
  const undo = document.createElement('button');
  undo.type = 'button';
  undo.className = 'text-button';
  undo.textContent = 'Undo';
  undo.addEventListener('click', () => {
    if (!preferences.saved.includes(reading.id)) preferences.saved.splice(index, 0, reading.id);
    persist();
    status.replaceChildren();
    renderSaved();
    get('saved-title').focus();
  });
  status.replaceChildren('Removed “' + reading.title + '” from your saved readings. ', undo);
}

function makeCard(reading) {
  const card = get('card-template').content.firstElementChild.cloneNode(true);
  card.querySelector('.card-topic').textContent = reading.topic;
  card.querySelector('.card-time').textContent = reading.minutes + ' min';
  card.querySelector('.reading-row-art').dataset.art = reading.art;
  const title = card.querySelector('.card-link');
  title.href = '#read/' + reading.id;
  title.textContent = reading.title;
  card.querySelector('.card-author').append(byline(reading.author, reading.work));
  card.querySelector('.card-description').textContent = reading.description;
  wireBookmark(card.querySelector('.bookmark'), reading, () => {
    if (currentView === 'saved') {
      renderSaved();
      get('saved-title').focus();
    }
  });
  addIcons(card);
  return card;
}

function passageSummary(text, isQuote = false) {
  const summary = document.createElement('p');
  summary.className = 'passage-summary';
  const label = document.createElement('strong');
  label.textContent = isQuote ? 'Key sentence' : 'In one sentence';
  const content = document.createElement(isQuote ? 'q' : 'span');
  content.textContent = text;
  summary.append(label, ' ', content);
  return summary;
}

function renderReader(reading, origin) {
  reader.innerHTML = [
    '<a class="back-link"><span></span></a>',
    '<div class="reader-header">',
    '<div class="reader-meta"><span class="card-topic"></span><span class="card-time"></span></div>',
    '<h1 id="reading-title" tabindex="-1"></h1>',
    '<p class="reader-byline"><span></span>, <cite></cite> <span class="citation"></span></p>',
    '<p class="reader-context"></p><p class="guide-question"></p>',
    '<button type="button" class="save-reader secondary-button"><span data-icon="bookmark"></span><span class="save-label"></span></button>',
    '</div>',
    '<div class="reader-layout">',
    '<div class="original"><h2>Selected passages</h2>',
    '<p class="reading-instruction">Choose Explain under a passage to read its notes. Highlight a line first to ask about that line.</p>',
    '<div id="passages"></div>',
    '<a class="source-link" target="_blank" rel="noopener noreferrer">Read the full work <span data-icon="external"></span></a>',
    '<p class="edition"></p>',
    '<form class="reflection"><h2>Reading journal</h2><label for="reflection-note"><p class="reflection-question"></p></label>',
    '<p class="extension" hidden></p>',
    '<textarea id="reflection-note" maxlength="8000" placeholder="Add a note…"></textarea>',
    '<div class="reflection-actions"><button type="submit" class="secondary-button">Save reflection</button><span class="note-status" role="status"></span></div></form>',
    '<a class="read-link related-reading" hidden></a>',
    '</div>',
    '<aside id="companion" class="companion" aria-labelledby="companion-title">',
    '<div class="companion-heading"><h2 id="companion-title" tabindex="-1">Reading notes</h2>',
    '<button type="button" class="icon-button close-companion" aria-label="Close explanation" hidden><span data-icon="close"></span></button></div>',
    '<div class="companion-content" aria-live="polite"><p>The notes for a passage appear here when you choose Explain.</p></div>',
    '</aside></div>'
  ].join('');

  const find = (selector) => reader.querySelector(selector);
  const back = find('.back-link');
  back.href = origin ? origin.href
    : returnView === 'saved' ? '#saved' : returnToExplore;
  back.lastElementChild.textContent = origin ? origin.label
    : returnView === 'saved' ? 'Back to saved readings' : 'Back to the library';
  find('.reader-meta .card-topic').textContent = reading.topic;
  find('.reader-meta .card-time').textContent = reading.minutes + ' min';
  find('h1').textContent = reading.title;
  find('.reader-byline span:first-child').textContent = reading.author;
  find('cite').textContent = reading.work;
  find('.reader-byline .citation').textContent = reading.section;
  find('.reader-context').textContent = reading.context;
  find('.guide-question').textContent = reading.question;
  find('.source-link').href = reading.source;
  find('.edition').textContent = reading.edition + ', from Project Gutenberg';
  find('.reflection-question').textContent = reading.reflection;
  if (reading.extension) {
    find('.extension').hidden = false;
    find('.extension').textContent = reading.extension;
  }
  const related = readings.find((item) => item.id === reading.related);
  if (related) {
    const relatedLink = find('.related-reading');
    relatedLink.href = '#read/' + related.id;
    relatedLink.append('Compare with ' + related.title);
    relatedLink.hidden = false;
  }
  wireBookmark(find('.save-reader'), reading);
  const notes = find('textarea');
  const status = find('.note-status');
  notes.value = preferences.notes[reading.id] || '';
  notes.addEventListener('input', () => { status.textContent = ''; });
  find('.reflection').addEventListener('submit', (event) => {
    event.preventDefault();
    preferences.notes[reading.id] = notes.value;
    const stored = persist();
    const inNotebook = studyTools.syncReflection(reading, notes.value);
    status.textContent = stored && inNotebook ? 'Saved to your notebook.' : 'Kept for this visit only. Export your notebook to keep a copy.';
  });

  const companion = get('companion');
  const companionTitle = get('companion-title');
  const explanation = find('.companion-content');
  const close = find('.close-companion');
  const layout = find('.reader-layout');
  const passages = get('passages');
  const defaultExplanation = explanation.textContent;
  let selectedPassage;
  let selectedText = '';
  let active;
  let activeButton;
  let activePassage;

  moveCompanion = () => {
    if (narrowReader.matches && active) {
      active.after(companion);
    } else {
      layout.append(companion);
    }
  };

  function closeExplanation() {
    const button = activeButton;
    active?.removeAttribute('data-active');
    activeButton?.setAttribute('aria-expanded', 'false');
    active = null;
    activeButton = null;
    activePassage = null;
    delete companion.dataset.open;
    explanation.textContent = '';
    const prompt = document.createElement('p');
    prompt.textContent = defaultExplanation;
    explanation.append(prompt);
    close.hidden = true;
    moveCompanion();
    button?.focus();
  }

  function explain(passage, section, button) {
    active?.removeAttribute('data-active');
    activeButton?.setAttribute('aria-expanded', 'false');
    active = section;
    activeButton = button;
    activePassage = passage;
    section.dataset.active = 'true';
    button.setAttribute('aria-expanded', 'true');
    companion.dataset.open = '';
    close.hidden = false;

    const quote = document.createElement('blockquote');
    quote.textContent = selectedPassage === section && selectedText ? selectedText : passage.title;
    explanation.replaceChildren(quote);
    for (const [heading, content] of [
      ['In plain language', passage.plain],
      ['A term to know', passage.term],
      ['How it fits the argument', passage.role]
    ]) {
      const label = document.createElement('h3');
      const paragraph = document.createElement('p');
      label.textContent = heading;
      paragraph.textContent = content;
      explanation.append(label, paragraph);
    }

    moveCompanion();
    companionTitle.focus({ preventScroll: true });
    if (narrowReader.matches) companion.scrollIntoView({ block: 'nearest' });
  }

  close.addEventListener('click', closeExplanation);
  for (const passage of reading.passages) {
    const section = document.createElement('section');
    section.className = 'passage';
    const title = document.createElement('h3');
    title.textContent = passage.title;
    const quote = document.createElement('blockquote');
    quote.textContent = passage.text;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'explain-button';
    button.setAttribute('aria-controls', 'companion');
    button.setAttribute('aria-expanded', 'false');
    const buttonLabel = document.createElement('span');
    buttonLabel.textContent = 'Explain';
    button.append(buttonLabel);
    const rememberSelection = () => {
      const selection = window.getSelection();
      if (!selection || !quote.contains(selection.anchorNode) || !quote.contains(selection.focusNode)) return;
      if (selectedPassage && selectedPassage !== section) {
        selectedPassage.querySelector('.explain-button span:last-child').textContent = 'Explain';
      }
      selectedPassage = section;
      selectedText = selection.toString().trim();
      buttonLabel.textContent = selectedText ? 'Explain highlight' : 'Explain';
    };
    quote.addEventListener('pointerup', rememberSelection);
    quote.addEventListener('keyup', rememberSelection);
    button.addEventListener('click', () => explain(passage, section, button));
    section.append(title, passageSummary(passage.summary), quote, button);
    passages.append(section);
  }
  passages.after(passageAssistant.panel(reading.author + ', ' + reading.work + ' ' + reading.section, () => {
    const ordered = activePassage
      ? [activePassage, ...reading.passages.filter((passage) => passage !== activePassage)]
      : reading.passages;
    return { passages: ordered.map((passage) => passage.text), context: reading.context, focus: Boolean(activePassage) };
  }));
  const quotedText = [...passages.querySelectorAll('blockquote')];
  quotedText.forEach((target) => { target.dataset.studyKind = 'quote'; });
  studyTools.attach(reader, studyTools.readingContext(reading), quotedText, passages);
  addIcons(reader);
}

function readingOrigin(options) {
  const treeId = options.get('tree');
  if (ideaTree.has(treeId)) {
    return { href: '#tree/' + treeId, label: 'Back to The Tree', nav: 'tree', query: '?tree=' + treeId };
  }
  const question = explorationQuestions.find(item => item.id === options.get('from'));
  if (question) {
    return { href: '#questions/ask/' + question.id, label: 'Back to the question', nav: 'questions', query: '?from=' + question.id };
  }
  return null;
}

function setActiveNav(navPage) {
  for (const name of ['library', 'paths', 'tree', 'questions', 'saved', 'notebook']) {
    const nav = get('nav-' + name);
    if (name === navPage) nav.setAttribute('aria-current', 'page');
    else nav.removeAttribute('aria-current');
  }
  placePills();
}

// A pill that slides under the chosen item: the nav's current section and the landing switcher.
function slidePill(pill, target) {
  const visible = target && target.offsetWidth > 0;
  pill.style.opacity = visible ? '1' : '0';
  if (!visible) return;
  pill.style.width = target.offsetWidth + 'px';
  pill.style.height = target.offsetHeight + 'px';
  pill.style.transform = 'translate(' + target.offsetLeft + 'px, ' + target.offsetTop + 'px)';
}

function placePills() {
  slidePill(document.querySelector('.nav-indicator'), document.querySelector('.nav-link[aria-current="page"]'));
  const switcher = get('landing-switch');
  slidePill(switcher.querySelector('.segmented-thumb'), switcher.querySelector('[aria-pressed="true"]'));
}

function updateLibraryNav() {
  if (currentView !== 'library') return;

  const paths = get('paths');
  // Paths is current while its section crosses a line a third of the way down the window,
  // so a heading jump, a fragment link and plain scrolling all agree.
  const line = innerHeight / 3;
  const { top, bottom } = paths.getBoundingClientRect();
  const next = !paths.hidden && top <= line && bottom > line ? 'paths' : 'library';
  if (!get('nav-' + next).hasAttribute('aria-current')) setActiveNav(next);
}

// A click on the dimmed backdrop closes a dialog, as Escape does. A press that starts
// inside the dialog (selecting text, say) and ends outside it does not.
function closeDialogsFromBackdrop() {
  let pressedOutside = false;
  const outside = (dialog, event) => {
    const box = dialog.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  };
  document.addEventListener('pointerdown', (event) => {
    pressedOutside = event.target instanceof HTMLDialogElement && outside(event.target, event);
  });
  document.addEventListener('click', (event) => {
    const dialog = event.target;
    if (!(dialog instanceof HTMLDialogElement) || !dialog.open || !pressedOutside || !outside(dialog, event)) return;
    // Dialogs that must stay open (an account recovery code) cancel this event.
    if (dialog.dispatchEvent(new Event('cancel', { cancelable: true }))) dialog.close();
  });
}

// Mouse users can drag the paths rail sideways; touch and trackpads scroll it natively.
function dragToScroll(rail) {
  let moved = false;
  rail.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const startX = event.clientX;
    const startScroll = rail.scrollLeft;
    moved = false;
    const move = (next) => {
      const distance = next.clientX - startX;
      if (!moved && Math.abs(distance) < 6) return;
      moved = true;
      rail.classList.add('is-dragging');
      rail.scrollLeft = startScroll - distance;
    };
    const stop = () => {
      rail.classList.remove('is-dragging');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
  });
  // A drag should not also open the path under the pointer.
  rail.addEventListener('click', (event) => {
    if (moved) event.preventDefault();
    moved = false;
  }, true);
  rail.addEventListener('dragstart', (event) => event.preventDefault());
}

function route() {
  passageAssistant.stop();
  get('saved-status').replaceChildren();
  const revision = ++routeRevision;
  const [hash, params] = location.hash.slice(1).split('?');
  const options = new URLSearchParams(params);
  const query = (options.get('q') || '').trim().slice(0, 160);
  const byAuthor = options.get('by') === 'author';
  const filters = searchGuidance.filtersFromURL(options);
  const showTexts = hash === 'archive' || options.get('texts') === '1';
  const reading = hash.startsWith('read/') && readings.find((item) => item.id === hash.slice(5));
  const showQuestionsView = hash === 'questions' || hash.startsWith('questions/');
  const showPuzzleIndex = hash === 'questions/puzzles';
  const archivePassage = /^excerpt\/(\d+)\/(\d+)$/.exec(hash);
  const pathPage = /^path\/([a-z-]+)\/(\d+)(\/context)?$/.exec(hash);
  const path = pathPage && readingPaths.find((item) => item.id === pathPage[1]);
  const stepIndex = pathPage ? Number(pathPage[2]) - 1 : -1;
  const step = path?.steps[stepIndex];
  const origin = (reading || step) && readingOrigin(options);
  const showTree = hash === 'tree' || hash.startsWith('tree/');
  const showPaths = hash === 'paths' || (hash.startsWith('path/') && !step);
  const pathView = pathPage?.[3] && step?.excerpt ? 'path-context' : 'path-reader';
  const known = !hash || ['library', 'archive', 'paths', 'saved', 'notebook'].includes(hash) || reading || archivePassage
    || showQuestionsView || showTree || hash.startsWith('path/');
  const next = !known ? 'not-found' : step ? pathView : reading ? 'reader' : archivePassage ? 'excerpt' : showQuestionsView ? 'questions' : showTree ? 'tree' : hash === 'saved' ? 'saved' : hash === 'notebook' ? 'notebook' : 'library';
  if (reading && currentView !== 'reader') returnView = currentView === 'saved' ? 'saved' : 'library';
  if (archivePassage && currentView !== 'excerpt') returnFromExcerpt = currentView === 'saved' ? 'saved' : 'library';
  for (const view of [library, saved, notebookView, get('tree'), questions, reader, excerpt, pathReader, pathContext, get('not-found')]) view.hidden = view.id !== next;
  const navPage = origin ? origin.nav : step || showPaths ? 'paths'
    : next === 'reader' ? returnView : next === 'excerpt' ? returnFromExcerpt : next;
  setActiveNav(navPage);

  let heading;
  let pageTitle = '';
  if (next === 'not-found') {
    heading = get('not-found-title');
    pageTitle = 'Page not found';
  } else if (next === 'path-context') {
    heading = renderPathContext(path, stepIndex, origin);
    pageTitle = step.title + ' in context';
  } else if (step) {
    heading = renderPath(path, stepIndex, origin);
    pageTitle = step.title + ', ' + path.title;
  } else if (reading) {
    renderReader(reading, origin);
    heading = get('reading-title');
    pageTitle = reading.title;
  } else if (next === 'excerpt') {
    archive.showExcerpt(Number(archivePassage[1]), Number(archivePassage[2]), query, byAuthor, returnFromExcerpt,
      () => routeRevision === revision, filters);
    heading = get('excerpt-title');
    pageTitle = 'Passage';
  } else if (showTree) {
    heading = ideaTree.render(hash);
    pageTitle = heading.textContent === 'The Tree' ? 'The Tree' : heading.textContent + ', The Tree';
  } else if (showQuestionsView) {
    heading = showQuestions(hash);
    if (showPuzzleIndex) heading = get('puzzle-list-title');
    pageTitle = heading.textContent === 'Start with a question.' ? 'Questions' : heading.textContent;
  } else if (next === 'notebook') {
    heading = studyTools.renderNotebook();
    pageTitle = 'Your notebook';
  } else if (next === 'saved') {
    renderSaved();
    heading = get('saved-title');
    pageTitle = 'Saved readings';
  } else {
    if (showPaths) pageTitle = 'Reading paths';
    returnToExplore = archive.exploreLink(query, showTexts, byAuthor, filters);
    if (hash === 'archive') history.replaceState(history.state, '', returnToExplore);
    renderExplore(showPaths ? '' : query, byAuthor, filters);
    heading = get(showPaths ? 'paths-title' : query || byAuthor || searchGuidance.hasFilters(filters) ? 'explore-title' : showTexts ? 'archive-results-title' : 'hero-title');
  }
  heading.tabIndex = -1;
  document.title = (pageTitle ? pageTitle + ' – ' : '') + 'Grove';
  if (showPuzzleIndex || (next === 'library' && (query || byAuthor || showTexts || showPaths || searchGuidance.hasFilters(filters)))) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  } else if (currentView || step) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  currentView = next;
  updateLibraryNav();
}

for (const label of topics) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'topic-chip';
  button.textContent = label;
  button.addEventListener('click', () => {
    topic = label;
    renderLibrary();
  });
  get('topics').append(button);
}

const searchForm = get('search-form');
searchForm.addEventListener('change', (event) => {
  if (event.target.name === 'search-mode') {
    updateSearchMode(searchByAuthor.checked);
    get('search-within-author').disabled = searchByAuthor.checked;
    get('search-time').disabled = searchByAuthor.checked;
    searchGuidance.hideSuggestions();
  }
});
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = search.value.trim();
  const filters = searchGuidance.filtersFromForm();
  if (searchByAuthor.checked) {
    filters.author = '';
    filters.minutes = '';
  }
  const destination = archive.exploreLink(query, !query && !searchByAuthor.checked, searchByAuthor.checked, filters);
  if (location.hash === destination) route();
  else location.hash = destination;
});
get('browse-texts').addEventListener('click', (event) => {
  if (location.hash === event.currentTarget.hash) {
    event.preventDefault();
    const collection = get('archive-results-title');
    collection.focus({ preventScroll: true });
    collection.scrollIntoView({ block: 'start' });
  }
});
duration.addEventListener('change', renderLibrary);
get('clear-filters').addEventListener('click', () => {
  duration.value = 'all';
  topic = topics[0];
  renderLibrary();
  search.focus();
});
narrowReader.addEventListener('change', () => {
  if (currentView === 'reader') moveCompanion();
});
accounts.ready.then(() => {
  preferences = loadPreferences();
  if (!preferences.paths || typeof preferences.paths !== 'object' || Array.isArray(preferences.paths)) {
    preferences.paths = {};
  }
  for (const path of readingPaths) {
    if (preferences.paths[path.id]?.finished === true) {
      // The original paths had three readings. Continue at the first new one.
      preferences.paths[path.id] = { index: 3, completedSteps: 3 };
    }
  }
  questionIndex(get('exploration-questions'), explorationQuestions, 'ask');
  questionIndex(get('exploration-puzzles'), explorationPuzzles, 'puzzle');
  addIcons(document);
  studyTools.init();
  searchGuidance.init();
  archive.init();
  document.querySelector('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    get('main').focus();
  });
  for (const name of ['library', 'paths']) {
    get('nav-' + name).addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (location.hash === event.currentTarget.hash) {
        event.preventDefault();
        route();
      }
    });
  }
  window.addEventListener('scroll', updateLibraryNav, { passive: true });
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      placePills();
      updateLibraryNav();
    });
  });
  document.fonts?.ready.then(placePills);
  closeDialogsFromBackdrop();
  dragToScroll(get('paths-list'));
  window.addEventListener('hashchange', route);
  route();
  accounts.init();
});
