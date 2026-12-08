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
const followNotes = matchMedia('(min-width: 901px)');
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
let homeDrawn = false;

function renderHome() {
  renderPaths('home-rail');
  get('home-rail').querySelectorAll('.path-card-link').forEach(tilt);
  if (homeDrawn) return;
  homeDrawn = true;
  const reading = readings.find((item) => item.id === featuredReading) || readings[0];
  for (const id of ['now-reading', 'closer-action']) get(id).href = '#read/' + reading.id;
  get('now-time').textContent = reading.minutes + ' min';
  get('now-title').textContent = reading.title;
  get('now-source').append(byline(reading.author, reading.work), ' ' + reading.section);

  // The famous line, lit word by word as it scrolls through the window.
  const famous = reading.passages.find((item) => /unexamined life is not worth living/.test(item.text)) || reading.passages[0];
  const line = famous.text.match(/unexamined life is not worth living/);
  const quoteText = line ? 'The ' + line[0] + '.' : famous.text;
  get('home-quote').replaceChildren(...quoteText.split(' ').flatMap((word, index, list) => {
    const span = pathElement('span', word, 'qw');
    span.style.animationRange = 'cover ' + (18 + index * 5) + '% cover ' + (26 + index * 5) + '%';
    return index < list.length - 1 ? [span, ' '] : [span];
  }));
  get('home-quote-cite').append(reading.author === 'Plato' ? 'Socrates, in Plato’s ' : reading.author + ', ',
    pathElement('cite', reading.work), ' ' + reading.section);

  // A real reading: its passages on paper, the note beside them on ink.
  get('demo-text').textContent = reading.passages.length + ' passages from ' + reading.author + '’s ' + reading.work
    + ', each with the note Grove shows beside it.';
  const seg = get('passage-seg');
  const passages = get('demo-passages');
  const notes = get('demo-notes');
  const buttons = reading.passages.map((passage, index) => {
    const button = pathElement('button', passage.title);
    button.type = 'button';
    button.addEventListener('click', () => show(index));
    return button;
  });
  seg.append(...buttons);
  reading.passages.forEach((passage) => {
    const text = pathElement('div', '', 'swap');
    const caption = pathElement('p', '', 'swap-label');
    caption.append(byline(reading.author, reading.work), ' ' + reading.section);
    text.append(caption, pathElement('p', '“' + passage.text + '”', 'passage-text'));
    passages.append(text);
    const note = pathElement('div', '', 'swap');
    note.append(pathElement('p', 'In plain words', 'notes-title'), pathElement('p', passage.plain, 'notes-plain'),
      pathElement('p', 'A term to know', 'notes-label'), pathElement('p', passage.term),
      pathElement('p', 'How it fits the argument', 'notes-label'), pathElement('p', passage.role));
    notes.append(note);
  });
  function show(index) {
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    [...passages.children].forEach((item, position) => { item.dataset.on = String(position === index); });
    [...notes.children].forEach((item, position) => { item.dataset.on = String(position === index); });
    slidePill(seg.querySelector('.seg-thumb'), buttons[index]);
  }
  requestAnimationFrame(() => show(Math.max(0, reading.passages.indexOf(famous))));

  const lessons = [...new Set(readingPaths.map((path) => path.steps.length))];
  get('home-paths-text').textContent = readingPaths.length + ' guided paths, from ' + readingPaths[0].title + ' to '
    + readingPaths.at(-1).title + '. ' + (lessons.length === 1 ? 'Each has ' + lessons[0] + ' short lessons.' : '');
  dragToScroll(get('home-rail'));

  // Counts from the data. They count up as the row scrolls in, where the browser supports it.
  const ideas = ideaGroups.reduce((count, group) => count + group.nodes.length, 0);
  const stat = (value, label) => {
    const item = pathElement('div', '', 'stat');
    const number = pathElement('dd', '', 'stat-n count');
    item.append(number, pathElement('dt', label));
    setCount(number, value);
    return item;
  };
  const books = stat(0, 'books and essays');
  const passageCount = stat(0, 'passages you can search');
  get('home-stats').replaceChildren(stat(readings.length, 'core readings'), stat(readingPaths.length, 'reading paths'),
    stat(ideas, 'ideas on The Tree'), books, passageCount);
  archive.counts().then(({ books: bookTotal, passages: passageTotal }) => {
    setCount(books.querySelector('dd'), bookTotal);
    setCount(passageCount.querySelector('dd'), passageTotal);
  }).catch(() => { books.remove(); passageCount.remove(); });

  get('teaser-text').textContent = 'A map of ' + ideas + ' ideas on ' + ideaGroups.length
    + ' branches, all growing from one question: how should we understand and live in the world?';
  drawTeaser(get('teaser'));

  get('home-questions').replaceChildren(...explorationQuestions.slice(0, 5).map((question) => {
    const row = pathLink('', '#questions/ask/' + question.id, 'q-row');
    const circle = pathElement('span', '', 'circ');
    circle.setAttribute('aria-hidden', 'true');
    row.append(pathElement('span', question.title, 'q-title'), pathElement('span', question.intro, 'q-intro'), circle);
    return row;
  }));
}

function setCount(element, value) {
  element.dataset.n = value.toLocaleString();
  element.style.setProperty('--to', value);
}

// The Tree in miniature, drawn in light lines on the dark panel as it scrolls into view.
function drawTeaser(svg) {
  const ns = 'http://www.w3.org/2000/svg';
  const cx = 640, cy = 430, rad = Math.PI / 180;
  const angles = { meaning: 215, freedom: 180, ethics: 145, knowledge: 325, society: 0, mind: 35 };
  const tints = { meaning: '#E0805C', knowledge: '#9DB4C8', ethics: '#D9B65A', society: '#C3A6C6', freedom: '#7FB8B6', mind: '#B9C27A' };
  const curve = (x1, y1, x2, y2) => 'M' + x1 + ' ' + y1 + ' C' + (x1 + x2) / 2 + ' ' + y1 + ' ' + (x1 + x2) / 2 + ' ' + y2 + ' ' + x2 + ' ' + y2;
  const leafCount = ideaGroups.reduce((total, group) => total + group.nodes.length, 0);
  const lastReveal = Math.max(32 + (ideaGroups.length - 1) * 3, 48 + (leafCount - 1) * 1.2);
  // On the drawing’s cover timeline, 50% is where its center meets the viewport center.
  const positionOnTimeline = time => 'cover ' + (time / lastReveal * 50) + '%';
  const make = (tag, attributes, start, end) => {
    const node = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    if (start !== undefined) node.style.animationRange = positionOnTimeline(start) + ' ' + positionOnTimeline(end);
    return node;
  };
  const lines = [], dots = [];
  let k = 0;
  ideaGroups.forEach((group, index) => {
    const angle = angles[group.id];
    const bx = cx + 290 * Math.cos(angle * rad), by = cy + 200 * Math.sin(angle * rad);
    lines.push(make('path', { class: 'drw', pathLength: 1, d: curve(cx, cy, bx, by), stroke: 'rgba(243,242,238,.55)', 'stroke-width': 1.6 },
      10 + index * 3, 28 + index * 3));
    dots.push(make('circle', { class: 'pop', cx: bx, cy: by, r: 11, fill: tints[group.id] }, 26 + index * 3, 32 + index * 3));
    group.nodes.forEach((node, position) => {
      const a = (angle + (position - (group.nodes.length - 1) / 2) * 4.5) * rad;
      const ix = cx + 500 * Math.cos(a), iy = cy + 375 * Math.sin(a);
      lines.push(make('path', { class: 'drw', pathLength: 1, d: curve(bx, by, ix, iy), stroke: 'rgba(243,242,238,.28)', 'stroke-width': 1.2 },
        30 + k * 1.2, 44 + k * 1.2));
      dots.push(make('circle', { class: 'pop', cx: ix, cy: iy, r: 5, fill: '#F3F2EE' }, 42 + k * 1.2, 48 + k * 1.2));
      k++;
    });
  });
  const orbit = make('circle', { class: 'orbit', cx, cy, r: 132, fill: 'none', stroke: 'rgba(243,242,238,.25)', 'stroke-dasharray': '2 8' });
  const root = make('circle', { cx, cy, r: 96, fill: '#2F5A4C' });
  const label = (y, text) => {
    const node = make('text', { x: cx, y, 'text-anchor': 'middle', fill: '#F3F2EE', class: 'teaser-root' });
    node.textContent = text;
    return node;
  };
  svg.replaceChildren(orbit, ...lines, root, label(424, 'How should'), label(456, 'we live?'), ...dots);
}

// Cards lean toward the pointer and catch the light, then settle back when it leaves.
function tilt(card) {
  if (card.dataset.tilt || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  card.dataset.tilt = 'on';
  card.addEventListener('pointermove', (event) => {
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    card.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
    card.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    card.style.setProperty('--gx', ((x + .5) * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', ((y + .5) * 100).toFixed(1) + '%');
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  });
}

// The page's ambient light follows the pointer, easing toward it rather than snapping.
function ambientLight() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  const root = document.documentElement;
  const target = { x: 70, y: 20 }, current = { x: 70, y: 20 };
  let frame = 0;
  const step = () => {
    current.x += (target.x - current.x) * .06;
    current.y += (target.y - current.y) * .06;
    root.style.setProperty('--mx', current.x.toFixed(2) + '%');
    root.style.setProperty('--my', current.y.toFixed(2) + '%');
    frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > .05 ? requestAnimationFrame(step) : 0;
  };
  window.addEventListener('pointermove', (event) => {
    target.x = event.clientX / innerWidth * 100;
    target.y = event.clientY / innerHeight * 100;
    frame ||= requestAnimationFrame(step);
  }, { passive: true });
}

function updateSearchMode(byAuthor) {
  searchByAuthor.checked = byAuthor;
  get('search-all').checked = !byAuthor;
  search.placeholder = byAuthor ? 'Try Mill, Plato or Beauvoir' : 'What are you wondering about?';
  get('query-label').textContent = byAuthor ? 'Search by author name' : 'Search passages, titles, or authors';
}

function renderExplore(query, byAuthor, filters) {
  updateSearchMode(byAuthor);
  searchGuidance.applyFilters(filters);
  searchGuidance.hideSuggestions();
  search.value = query;
  const searching = Boolean(query || searchGuidance.hasFilters(filters));
  get('collection-intro').hidden = searching;
  get('guided-readings').hidden = searching;
  get('clear-search').hidden = !searching;
  get('clear-search').href = archive.exploreLink('', false, byAuthor);
  get('paths').hidden = searching;
  if (!searching) {
    renderPaths();
    get('paths-list').querySelectorAll('.path-card-link').forEach(tilt);
    renderLibrary();
  }
  const passageFirst = Boolean(query && !byAuthor && filters.level !== 'introductory');
  const textResults = get('text-results');
  if (passageFirst) get('archive-guides').before(textResults);
  else get('idea-results').after(textResults);
  library.dataset.passageFirst = String(passageFirst);
  renderLibraryIntro();
  searchGuidance.renderExplanation(passageFirst && !searchGuidance.hasFilters(filters) ? searchGuidance.intent(query) : null);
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

let libraryIntroDrawn = false;

function renderLibraryIntro() {
  placeSearchMode();
  if (libraryIntroDrawn) return;
  libraryIntroDrawn = true;
  get('search-tries').replaceChildren(...['free will', 'a good life', 'doubt', 'justice', 'Stoicism', 'happiness'].map((query) => {
    const chip = pathLink(query, archive.exploreLink(query), 'chip');
    return chip;
  }));
  const count = get('collection-count');
  archive.counts().then(({ books, passages }) => {
    setCount(count, books);
    count.classList.add('count');
    get('collection-text').textContent = 'books and essays, with ' + passages.toLocaleString() + ' passages you can search by phrase or by meaning.';
  }).catch(() => { get('collection-intro').hidden = true; });
}

// The search mode switch is a segmented control: its thumb sits under the checked option.
function placeSearchMode() {
  const modes = document.querySelector('.search-modes');
  slidePill(modes.querySelector('.seg-thumb'), modes.querySelector('input:checked')?.nextElementSibling);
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
  card.querySelector('.preview').dataset.art = reading.art;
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

let readerSpy;

function renderReader(reading, origin) {
  readerSpy?.disconnect();
  reader.innerHTML = [
    '<header class="reader-hero">',
    '<div class="reader-hero-copy">',
    '<a class="back-link rise"><span></span></a>',
    '<p class="reader-meta rise" style="--d: 60ms"><span class="card-topic"></span><span class="card-time"></span><span class="passage-count"></span></p>',
    '<h1 id="reading-title" class="rise" style="--d: 100ms" tabindex="-1"></h1>',
    '<p class="reader-byline rise" style="--d: 160ms"><span></span>, <cite></cite> <span class="citation"></span></p>',
    '<p class="reader-context rise" style="--d: 220ms"></p>',
    '<div class="reader-actions rise" style="--d: 280ms">',
    '<button type="button" class="save-reader btn-ghost"><span data-icon="bookmark"></span><span class="save-label"></span></button>',
    '<a class="source-link reader-source" target="_blank" rel="noopener noreferrer">Read the full work <span data-icon="external"></span></a>',
    '</div></div>',
    '<div class="reader-plate" aria-hidden="true"></div>',
    '</header>',
    '<div class="reader-question rise" style="--d: 340ms"><p class="reader-question-label">Carry this question with you</p><p class="guide-question"></p></div>',
    '<div class="reader-layout">',
    '<div class="original">',
    '<div class="reader-section-head"><h2>The passages</h2>',
    '<p class="reading-instruction">The notes follow you as you read. Highlight a line, then choose Explain to ask about just that line.</p></div>',
    '<div id="passages"></div>',
    '<section class="reader-deeper" aria-labelledby="deeper-title"><h2 id="deeper-title">Go deeper</h2></section>',
    '</div>',
    '<aside id="companion" class="companion" aria-labelledby="companion-title">',
    '<div class="companion-heading"><h2 id="companion-title" tabindex="-1">Reading notes</h2>',
    '<button type="button" class="icon-button close-companion" aria-label="Close explanation" hidden><span data-icon="close"></span></button></div>',
    '<div class="companion-content" aria-live="polite"><p>The notes for a passage appear here when you choose Explain.</p></div>',
    '</aside></div>',
    '<section class="reader-end" aria-labelledby="reader-end-title">',
    '<h2 id="reader-end-title">Before you close the book</h2>',
    '<div class="reader-end-grid">',
    '<form class="reflection"><p class="reader-end-label">Your reading journal</p><label for="reflection-note"><p class="reflection-question"></p></label>',
    '<p class="extension" hidden></p>',
    '<textarea id="reflection-note" maxlength="8000" placeholder="Write a few lines. Nobody else sees this."></textarea>',
    '<div class="reflection-actions"><button type="submit" class="btn">Save to notebook</button><span class="note-status" role="status"></span></div></form>',
    '<div class="reader-next">',
    '<a class="next-card related-reading" hidden><span class="reader-end-label">Read next</span><span class="next-title"></span><span class="next-meta"></span></a>',
    '<a class="next-card next-source" target="_blank" rel="noopener noreferrer"><span class="reader-end-label">The whole text</span><span class="next-title">Read the full work</span><span class="next-meta edition"></span></a>',
    '</div></div></section>'
  ].join('');

  const find = (selector) => reader.querySelector(selector);
  const back = find('.back-link');
  back.href = origin ? origin.href
    : returnView === 'saved' ? '#saved' : returnView === 'home' ? '#home' : returnToExplore;
  back.lastElementChild.textContent = origin ? origin.label
    : returnView === 'saved' ? 'Back to saved readings' : returnView === 'home' ? 'Back to home' : 'Back to the library';
  find('.reader-meta .card-topic').textContent = reading.topic;
  find('.reader-meta .card-time').textContent = reading.minutes + ' min';
  find('.passage-count').textContent = reading.passages.length + (reading.passages.length === 1 ? ' passage' : ' passages');
  find('.reader-plate').dataset.art = reading.art;
  find('h1').textContent = reading.title;
  find('.reader-byline span:first-child').textContent = reading.author;
  find('cite').textContent = reading.work;
  find('.reader-byline .citation').textContent = reading.section;
  find('.reader-context').textContent = reading.context;
  find('.guide-question').textContent = reading.question;
  const lessons = textLessons.forReading(reading.id);
  find('.reader-question').after(textLessons.render(lessons));
  find('.reader-source').href = reading.source;
  find('.next-source').href = reading.source;
  find('.edition').textContent = reading.edition + ', from Project Gutenberg';
  find('.reflection-question').textContent = reading.reflection;
  if (reading.extension) {
    find('.extension').hidden = false;
    find('.extension').textContent = reading.extension;
  }
  // Read next: the paired reading when there is one, otherwise the next core reading.
  const related = readings.find((item) => item.id === reading.related)
    || readings[(readings.indexOf(reading) + 1) % readings.length];
  if (related && related !== reading) {
    const relatedLink = find('.related-reading');
    relatedLink.href = '#read/' + related.id;
    relatedLink.querySelector('.next-title').textContent = (reading.related === related.id ? 'Compare with ' : '') + related.title;
    relatedLink.querySelector('.next-meta').append(byline(related.author, related.work), ', ' + related.minutes + ' min');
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

  function explain(passage, section, button, quiet = false) {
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
    if (quiet) return;
    companionTitle.focus({ preventScroll: true });
    if (narrowReader.matches) companion.scrollIntoView({ block: 'nearest' });
  }

  close.addEventListener('click', closeExplanation);
  for (const [index, passage] of reading.passages.entries()) {
    const section = document.createElement('section');
    section.className = 'passage';
    const number = pathElement('p', (index + 1) + ' of ' + reading.passages.length, 'passage-number');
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
    const actions = pathElement('div', '', 'passage-actions');
    actions.append(button);
    if (lessons.links.length) {
      const lesson = lessons.links[0];
      actions.append(pathLink('Study in a lesson', readingPlace.lessonHref(lesson.href), 'lk'));
    }
    section.append(number, title, passageSummary(passage.summary), quote, actions);
    passages.append(section);
  }
  // On wide screens the notes follow the passage in the middle of the window.
  if (followNotes.matches) {
    const sections = [...passages.children];
    readerSpy = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (!visible || visible.target === active) return;
      const position = sections.indexOf(visible.target);
      explain(reading.passages[position], visible.target, visible.target.querySelector('.explain-button'), true);
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach((section) => readerSpy.observe(section));
    explain(reading.passages[0], sections[0], sections[0].querySelector('.explain-button'), true);
  }
  const deeper = find('.reader-deeper');
  deeper.append(passageAssistant.panel(reading.author + ', ' + reading.work + ' ' + reading.section, () => {
    const ordered = activePassage
      ? [activePassage, ...reading.passages.filter((passage) => passage !== activePassage)]
      : reading.passages;
    return { passages: ordered.map((passage) => passage.text), context: reading.context, focus: Boolean(activePassage) };
  }));
  const quotedText = [...passages.querySelectorAll('blockquote')];
  quotedText.forEach((target) => { target.dataset.studyKind = 'quote'; });
  deeper.append(studyTools.attach(reader, studyTools.readingContext(reading), quotedText, passages));
  addIcons(reader);
}

function readingOrigin(options) {
  const path = readingPlace.fromPath(options);
  if (path) return path;
  const text = readingPlace.fromText(options);
  if (text) return text;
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
  if (navPage === 'saved') navPage = 'notebook';
  for (const name of ['library', 'paths', 'tree', 'notebook']) {
    const nav = get('nav-' + name);
    if (name === navPage) nav.setAttribute('aria-current', 'page');
    else nav.removeAttribute('aria-current');
  }
  placePills();
}

// A pill that slides under the chosen item: the nav, the passage switcher and the search mode.
function slidePill(pill, target) {
  const visible = target && target.offsetWidth > 0;
  pill.style.opacity = visible ? '1' : '0';
  if (!visible) return;
  // Measure from the pill's own container: the target may sit inside a positioned wrapper,
  // like the search mode labels, which would otherwise make every offset read as zero.
  let x = 0, y = 0;
  for (let node = target; node && node !== pill.offsetParent; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  pill.style.width = target.offsetWidth + 'px';
  pill.style.height = target.offsetHeight + 'px';
  pill.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
}

function placePills() {
  slidePill(document.querySelector('.nav-indicator'), document.querySelector('.nav-link[aria-current="page"]'));
  const seg = get('passage-seg');
  slidePill(seg.querySelector('.seg-thumb'), seg.querySelector('[aria-pressed="true"]'));
  placeSearchMode();
}

// A thin line at the top of the window shows how far through a reading you are.
function updateReadProgress() {
  const bar = get('read-progress');
  const reading = ['reader', 'path-reader', 'path-context', 'excerpt'].includes(currentView);
  bar.hidden = !reading;
  if (!reading) return;
  const end = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleX(' + (end > 0 ? Math.min(1, scrollY / end) : 0).toFixed(4) + ')';
}

function updateLibraryNav() {
  if (currentView !== 'library' || navHeld) return;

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

// Page changes cross-fade. Stepping forward or back through lessons, Tree steps
// or questions slides the page in that direction instead.
let lastHash = location.hash;
let lastExploreKey = '';
// The hash the page was last drawn for, to tell an in-page jump from a real page change.
let routedHash = '';
// While the page scrolls itself to a section, the nav keeps the section it was sent to.
let navHeld = false;

function holdNavDuringScroll() {
  navHeld = true;
  const release = () => { navHeld = false; window.removeEventListener('scrollend', release); };
  window.addEventListener('scrollend', release);
  setTimeout(release, 1200);
}

function stepPosition(hash) {
  const bare = hash.split('?')[0];
  let match = /^#path\/([a-z-]+)\/(\d+)/.exec(bare);
  if (match) return { group: 'path/' + match[1], index: Number(match[2]) };
  match = /^#tree\/([a-z-]+)(?:\/(\d+))?$/.exec(bare);
  if (match && !['history', 'ideas', 'map'].includes(match[1])) return { group: 'tree/' + match[1], index: Number(match[2] || 1) };
  match = /^#questions\/ask\/([a-z-]+)$/.exec(bare);
  if (match) return { group: 'questions/ask', index: explorationQuestions.findIndex((item) => item.id === match[1]) };
  return null;
}

// Hashes that are different spots on one page: moving between them scrolls, it doesn't change page.
function pageOf(hash) {
  const bare = hash.slice(1).split('?')[0];
  if (['', 'home'].includes(bare)) return 'home';
  if (['library', 'paths', 'archive'].includes(bare)) return 'library';
  if (bare === 'questions') return 'questions';
  return null;
}

function navigate() {
  const from = stepPosition(lastHash);
  const to = stepPosition(location.hash);
  const samePage = pageOf(lastHash) && pageOf(lastHash) === pageOf(location.hash);
  lastHash = location.hash;
  if (samePage || !document.startViewTransition || !currentView || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    route();
    return;
  }
  const root = document.documentElement;
  root.dataset.direction = from && to && from.group === to.group && from.index !== to.index
    ? (to.index > from.index ? 'forward' : 'back') : 'none';
  const transition = document.startViewTransition(route);
  // A newer navigation can cut a transition short; that is expected, not an error.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {}).finally(() => { delete root.dataset.direction; });
}

function route() {
  readingPlace.leave();
  passageAssistant.stop();
  get('saved-status').replaceChildren();
  const revision = ++routeRevision;
  // Send bookmarks for retired standalone puzzles to the learning paths.
  if (/^#questions\/(?:puzzles(?:\?|$)|puzzle\/)/.test(location.hash)) {
    history.replaceState(history.state, '', '#curriculum');
    lastHash = location.hash;
  }
  const [hash, params] = location.hash.slice(1).split('?');
  const options = new URLSearchParams(params);
  const query = (options.get('q') || '').trim().slice(0, 160);
  const byAuthor = options.get('by') === 'author';
  const filters = searchGuidance.filtersFromURL(options);
  const showTexts = hash === 'archive' || options.get('texts') === '1';
  const reading = hash.startsWith('read/') && readings.find((item) => item.id === hash.slice(5));
  const showQuestionsView = hash === 'questions' || hash.startsWith('questions/');
  const archivePassage = /^excerpt\/(\d+)\/(\d+)$/.exec(hash);
  const pathPage = /^path\/([a-z-]+)\/(\d+)(\/context)?$/.exec(hash);
  const path = pathPage && readingPaths.find((item) => item.id === pathPage[1]);
  const stepIndex = pathPage ? Number(pathPage[2]) - 1 : -1;
  const step = path?.steps[stepIndex];
  const curriculumRoute = curriculumView.resolve(hash);
  const origin = (reading || step || curriculumRoute?.kind === 'lesson') && readingOrigin(options);
  const showTree = hash === 'tree' || hash.startsWith('tree/');
  const showPaths = hash === 'paths' || (hash.startsWith('path/') && !step);
  const pathView = pathPage?.[3] && step?.excerpt ? 'path-context' : 'path-reader';
  const home = !hash || hash === 'home';
  const legalPage = ['privacy', 'terms', 'accessibility'].includes(hash) && hash;
  const known = home || legalPage || ['library', 'archive', 'paths', 'saved', 'notebook'].includes(hash) || reading || archivePassage
    || showQuestionsView || showTree || curriculumRoute || hash.startsWith('path/');
  const nextView = !known ? 'not-found' : home ? 'home' : legalPage ? legalPage : curriculumRoute ? 'curriculum' : step ? pathView : reading ? 'reader' : archivePassage ? 'excerpt' : showQuestionsView ? 'questions' : showTree ? 'tree' : hash === 'saved' ? 'saved' : hash === 'notebook' ? 'notebook' : 'library';
  const next = nextView;
  // Staying on the same page (Library to Paths, say) scrolls smoothly and keeps what's already drawn.
  const inPage = currentView === next && Boolean(pageOf(routedHash)) && pageOf(routedHash) === pageOf(location.hash);
  routedHash = location.hash;
  if (reading && currentView !== 'reader') returnView = ['saved', 'home'].includes(currentView) ? currentView : 'library';
  if (archivePassage && currentView !== 'excerpt') returnFromExcerpt = currentView === 'saved' ? 'saved' : 'library';
  for (const view of [get('home'), library, notebookView, get('tree'), get('curriculum'), questions, reader, excerpt, pathReader, pathContext, get('not-found'), get('privacy'), get('terms'), get('accessibility')]) {
    view.hidden = view.id !== next && !(view === notebookView && next === 'saved');
  }
  const showingSaved = next === 'saved';
  saved.hidden = !showingSaved;
  get('notebook-notes').hidden = showingSaved;
  for (const [id, selected] of [['notebook-notes-link', !showingSaved], ['notebook-saved-link', showingSaved]]) {
    if (selected) get(id).setAttribute('aria-current', 'page');
    else get(id).removeAttribute('aria-current');
  }
  // Each page sets its own ambient light colours.
  document.body.dataset.view = next;
  const navPage = origin ? origin.nav : step || showPaths || curriculumRoute ? 'paths'
    : next === 'reader' ? returnView : next === 'excerpt' ? returnFromExcerpt : next;
  setActiveNav(navPage);

  let heading;
  let pageTitle = '';
  if (next === 'home') {
    renderHome();
    heading = get('hero-title');
  } else if (legalPage) {
    heading = get(legalPage + '-title');
    pageTitle = heading.textContent;
  } else if (next === 'not-found') {
    heading = get('not-found-title');
    pageTitle = 'Page not found';
  } else if (next === 'path-context') {
    heading = renderPathContext(path, stepIndex, origin);
    pageTitle = step.title + ' in context';
  } else if (step) {
    heading = renderPath(path, stepIndex, origin, hash + (origin?.query || ''));
    pageTitle = step.title + ', ' + path.title;
  } else if (reading) {
    renderReader(reading, origin);
    heading = get('reading-title');
    pageTitle = reading.title;
  } else if (next === 'excerpt') {
    archive.showExcerpt(Number(archivePassage[1]), Number(archivePassage[2]), query, byAuthor, returnFromExcerpt,
      () => routeRevision === revision, filters).then(() => {
      if (routeRevision === revision && excerpt.querySelector('.archive-original')) readingPlace.open(hash, excerpt);
    });
    heading = get('excerpt-title');
    pageTitle = 'Passage';
  } else if (curriculumRoute) {
    heading = curriculumView.render(curriculumRoute, options, origin);
    pageTitle = heading.textContent;
  } else if (showTree) {
    heading = ideaTree.render(hash, readingPlace.fromPath(options) || readingPlace.fromText(options));
    pageTitle = heading.textContent === 'The Tree' ? 'The Tree' : heading.textContent + ', The Tree';
  } else if (showQuestionsView) {
    heading = showQuestions(hash);
    pageTitle = heading.id === 'questions-title' ? 'Questions' : heading.textContent;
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
    const exploreKey = JSON.stringify([showPaths ? '' : query, byAuthor, filters]);
    if (!inPage || exploreKey !== lastExploreKey) renderExplore(showPaths ? '' : query, byAuthor, filters);
    lastExploreKey = exploreKey;
    heading = get(showPaths ? 'paths-title' : query || byAuthor || searchGuidance.hasFilters(filters) ? 'explore-title' : showTexts ? 'archive-results-title' : 'explore-title');
  }
  heading.tabIndex = -1;
  document.title = (pageTitle ? pageTitle + ' – ' : '') + 'Grove';
  if (next === 'library' && (query || byAuthor || showTexts || showPaths || searchGuidance.hasFilters(filters))) {
    heading.focus({ preventScroll: true });
    if (inPage) holdNavDuringScroll();
    heading.scrollIntoView({ block: 'start', behavior: inPage ? 'smooth' : 'auto' });
  } else if (currentView || step) {
    heading.focus({ preventScroll: true });
    if (inPage) holdNavDuringScroll();
    window.scrollTo({ top: 0, behavior: inPage ? 'smooth' : 'auto' });
  }
  currentView = next;
  if (next !== 'excerpt') readingPlace.open(hash, get(next));
  updateLibraryNav();
  updateReadProgress();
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
get('query-clear').addEventListener('click', () => {
  search.value = '';
  search.focus();
  search.dispatchEvent(new Event('input'));
});
searchForm.addEventListener('change', (event) => {
  if (event.target.name === 'search-mode') {
    updateSearchMode(searchByAuthor.checked);
    placeSearchMode();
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
  questionIndex(get('exploration-questions'));
  addIcons(document);
  studyTools.init();
  searchGuidance.init();
  archive.init();
  document.querySelector('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    get('main').focus();
  });
  for (const name of ['library', 'paths', 'tree']) {
    get('nav-' + name).addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (location.hash === event.currentTarget.hash) {
        event.preventDefault();
        route();
      }
    });
  }
  window.addEventListener('scroll', () => {
    updateLibraryNav();
    updateReadProgress();
  }, { passive: true });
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
  readingPlace.init();
  ambientLight();
  window.addEventListener('hashchange', navigate);
  route();
  accounts.init();
});
