'use strict';

const textLessons = (() => {
  const readingLessons = new Map([
    ['#read/examined-life', ['#curriculum/lesson/question-and-argument']],
    ['#read/what-can-i-know', ['#curriculum/lesson/cartesian-reason']],
    ['#read/good-life', ['#path/virtue-ethics/1']],
    ['#read/within-your-control', ['#path/stoicism/1', '#path/stoicism/2']],
    ['#read/confucius-reciprocity', ['#path/confucianism/3']],
    ['#read/mill-greatest-happiness', ['#path/utilitarianism/2']],
    ['#read/choices-and-causes', ['#curriculum/lesson/hume-on-liberty']]
  ]);
  const byRoute = new Map();
  const byBook = new Map();
  const bookForReading = new Map();
  const normalize = text => text.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const bookId = href => Number(href?.match(/^https?:\/\/(?:www\.)?gutenberg\.org\/(?:ebooks|files|cache\/epub)\/(\d+)/)?.[1]) || null;

  function indexBook(id, routes, quotes = []) {
    if (!id || !routes.length) return;
    if (!byBook.has(id)) byBook.set(id, []);
    byBook.get(id).push({ routes, quotes: quotes.map(normalize).filter(quote => quote.length >= 35) });
  }

  for (const branch of treeBranches) {
    for (const fork of branch.forks) {
      const href = '#tree/' + fork.id;
      byRoute.set(href, { title: fork.title, path: 'The Tree' });
      for (const voice of fork.voices) {
        if (!voice.href.startsWith('#read/')) continue;
        if (!readingLessons.has(voice.href)) readingLessons.set(voice.href, []);
        readingLessons.get(voice.href).push(href);
      }
    }
  }
  for (const reading of readings) {
    const id = bookId(reading.source);
    bookForReading.set('#read/' + reading.id, id);
    indexBook(id, readingLessons.get('#read/' + reading.id) || [], reading.passages.map(passage => passage.text));
  }
  for (const path of readingPaths) {
    path.steps.forEach((step, index) => {
      const href = pathHref(path, index);
      byRoute.set(href, { title: step.title, path: path.title });
      const source = step.source?.[1];
      const ids = new Set([bookId(step.excerpt?.[2]), bookId(source), bookForReading.get(source)]);
      for (const id of ids) indexBook(id, [href], step.excerpt ? [step.excerpt[0]] : []);
    });
  }
  for (const lesson of curriculum.lessons.values()) {
    const href = '#curriculum/lesson/' + lesson.id;
    byRoute.set(href, { title: lesson.title, path: curriculum.lessonModules.get(lesson.id).title });
    for (const [sourceId] of lesson.sources) {
      const [type, , source] = curriculumSources[sourceId];
      if (type === 'Primary text') indexBook(bookId(source), [href], lesson.quote ? [lesson.quote[0]] : []);
    }
  }
  // Grove also carries an edition that collects Epictetus’s Discourses and Enchiridion.
  indexBook(10661, ['#path/stoicism/1', '#path/stoicism/2']);

  function resolve(routes) {
    return [...new Set(routes)].filter(href => byRoute.has(href)).slice(0, 3)
      .map(href => ({ href, ...byRoute.get(href) }));
  }

  function forReading(id) {
    return { heading: 'Study this reading', links: resolve(readingLessons.get('#read/' + id) || []) };
  }

  function forExcerpt(id, text) {
    const matches = byBook.get(id);
    if (!matches) return { links: [] };
    const body = normalize(text);
    const exact = matches.filter(({ quotes }) => quotes.some(quote => body.includes(quote)));
    if (exact.length) {
      return { heading: 'Lessons for this passage', links: resolve(exact.flatMap(({ routes }) => routes)) };
    }
    const routes = matches.flatMap(record => record.routes);
    const readingPath = href => href.startsWith('#path/');
    return { heading: 'Lessons on this work', links: resolve([
      ...routes.filter(readingPath), ...routes.filter(href => !readingPath(href))
    ]) };
  }

  function render({ heading, links }) {
    const group = document.createDocumentFragment();
    if (!links.length) return group;
    const nav = pathElement('nav', '', 'text-lessons');
    nav.setAttribute('aria-label', heading);
    const list = pathElement('ul');
    for (const lesson of links) {
      const item = pathElement('li');
      item.append(pathLink(lesson.title, readingPlace.lessonHref(lesson.href), 'lk'), pathElement('span', lesson.path));
      list.append(item);
    }
    nav.append(pathElement('h2', heading), list);
    group.append(nav);
    return group;
  }

  return { forReading, forExcerpt, render };
})();
