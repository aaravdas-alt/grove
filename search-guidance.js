'use strict';

const searchGuidance = (() => {
  const topics = [
    {
      label: 'Aristotle’s Nicomachean Ethics', query: 'Nicomachean Ethics',
      forms: ['nicomachean ethics', 'nicomanchiean ethics', 'nicomachean ethic'],
      archiveTitle: 'The Nicomachean ethics of Aristotle',
      guides: ['read/good-life', 'path/virtue-ethics/2'],
      explanation: 'Aristotle asks what makes a human life go well. He calls it eudaimonia, or flourishing, and argues that it comes from thinking and acting well over a whole life. Virtues such as courage develop through practice. Judgment helps us tell when speaking up is courageous and when picking a fight is reckless.',
      readingLinks: [
        ['Book I · What is flourishing?', 'Follow Aristotle’s argument for why living well is something we do over a whole life.', '#read/good-life'],
        ['Book II · How do we become virtuous?', 'Read how Aristotle connects repeated actions to the character we develop.', '#path/virtue-ethics/2/context']
      ]
    },
    {
      label: 'Ontological nihilism', query: 'ontological nihilism',
      forms: ['ontological nihilism', 'ontological nihlism'],
      guides: [],
      explanation: 'Ontology asks what exists. In its strongest form, ontological nihilism says there are no entities at all. A philosopher can still ask whether reality has patterns we can describe without naming things. For instance, the word “it” in “it’s raining” needn’t name a thing doing the raining. The challenge is to extend that idea to the rest of what we say about the world.',
      readingLinks: [
        ['Jason Turner · Ontological Nihilism, §1', 'See how Turner distinguishes denying all entities from denying particular kinds, such as objects made of parts.', 'https://jasonturner.arizona.edu/storage/Nihilism.pdf'],
        ['Nothingness · Stanford Encyclopedia of Philosophy', 'Compare the nearby question of whether there could have been a world with nothing in it.', 'https://plato.stanford.edu/entries/nothingness/']
      ]
    },
    { label: 'Is it ever okay to lie?', query: 'lying promises moral duty', forms: ['lie', 'lies', 'lying', 'honesty', 'deception', 'false promise'],
      guides: ['read/kant-universal-rule', 'path/utilitarianism/1'] },
    { label: 'Determinism and free will', query: 'determinism', forms: ['determinism', 'deterministic', 'compatibilism', 'compatibilist', 'causal necessity', 'causal determinism'],
      guides: ['read/choices-and-causes', 'path/existentialism/4'] },
    { label: 'Are my choices really free?', query: 'free will', forms: ['free will', 'free choice', 'choices free', 'choose otherwise'],
      guides: ['read/choices-and-causes', 'path/existentialism/4', 'path/existentialism/6'] },
    { label: 'What makes life meaningful?', query: 'meaning of life', forms: ['meaning of life', 'meaningful', 'what is the point', 'ultimate purpose'],
      guides: ['read/examined-life', 'path/absurdism/1', 'path/absurdism/3'] },
    { label: 'What makes a rule fair?', query: 'justice fairness equality', forms: ['fair', 'fairness', 'justice', 'equality', 'equal treatment'],
      guides: ['read/wollstonecraft-equal-education', 'path/utilitarianism/3', 'path/confucianism/5'] },
    { label: 'What makes a good life?', query: 'good life', forms: ['good life', 'live well', 'flourishing', 'happiness'],
      guides: ['read/good-life', 'path/virtue-ethics/1', 'path/utilitarianism/2'] },
    { label: 'What can I actually control?', query: 'control judgment', forms: ['control', 'within my power', 'what depends on me'],
      guides: ['read/within-your-control', 'path/stoicism/1', 'path/stoicism/2'] },
    { label: 'How can I know what is true?', query: 'knowledge certainty doubt', forms: ['know for sure', 'certainty', 'knowledge', 'how can i know', 'doubt'],
      guides: ['read/what-can-i-know', 'read/choices-and-causes', 'path/stoicism/2'] },
    { label: 'What makes me the same person?', query: 'self identity change', forms: ['identity', 'same person', 'self', 'who am i'],
      guides: ['path/buddhism/2', 'path/existentialism/1', 'path/existentialism/6'] },
    { label: 'Why do we suffer?', query: 'suffering craving', forms: ['suffer', 'suffering', 'craving', 'dukkha'],
      guides: ['path/buddhism/1', 'path/buddhism/4', 'path/buddhism/3'] },
    { label: 'What do we owe our friends?', query: 'friendship virtue', forms: ['friend', 'friends', 'friendship', 'loyalty'],
      guides: ['path/virtue-ethics/5', 'path/confucianism/3', 'path/stoicism/4'] },
    { label: 'When should society limit freedom?', query: 'liberty harm government', forms: ['liberty', 'government', 'harm principle', 'restrict freedom', 'freedom of speech'],
      guides: ['read/limits-of-freedom', 'path/utilitarianism/3', 'path/absurdism/5'] },
    { label: 'How do we become better people?', query: 'virtue habit character', forms: ['virtue', 'habit', 'habits', 'character', 'better person'],
      guides: ['path/virtue-ethics/2', 'path/confucianism/4', 'path/stoicism/3'] },
    { label: 'Why does equal education matter?', query: 'education equality', forms: ['education', 'women', 'inequality'],
      guides: ['read/wollstonecraft-equal-education', 'path/confucianism/4', 'path/existentialism/3'] }
  ];
  const ignored = new Set('a an and are as at be can do does for from how i in is it its me my of on or our really should that the this to we what when which why with would you your ever okay'.split(' '));
  let authors = [];

  function normalized(text) {
    return text.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function intent(query) {
    const text = ' ' + normalized(query) + ' ';
    return topics.find((topic) => topic.forms.some((form) => text.includes(' ' + normalized(form) + ' ')));
  }

  function cleanFilters(value = {}) {
    return {
      author: typeof value.author === 'string' ? value.author.trim().slice(0, 160) : '',
      minutes: ['1', '3', '5', '10', '20'].includes(String(value.minutes)) ? String(value.minutes) : '',
      level: ['introductory', 'original'].includes(value.level) ? value.level : ''
    };
  }

  function filtersFromURL(options) {
    return cleanFilters({ author: options.get('author'), minutes: options.get('minutes'), level: options.get('level') });
  }

  function filtersFromForm() {
    return cleanFilters({ author: get('search-within-author').value, minutes: get('search-time').value, level: get('search-level').value });
  }

  function hasFilters(filters) {
    return Boolean(filters.author || filters.minutes || filters.level);
  }

  function applyFilters(filters) {
    const author = get('search-within-author');
    if (filters.author && ![...author.options].some((option) => option.value === filters.author)) {
      author.add(new Option(filters.author, filters.author));
    }
    author.value = filters.author;
    get('search-time').value = filters.minutes;
    get('search-level').value = filters.level;
    get('search-refinements').open = hasFilters(filters);
    author.disabled = searchByAuthor.checked;
    get('search-time').disabled = searchByAuthor.checked;
  }

  function records() {
    const core = readings.map((reading) => ({ ...reading, key: 'read/' + reading.id,
      route: '#read/' + reading.id, quote: reading.passages[0].text }));
    const paths = readingPaths.flatMap((path) => path.steps.map((step, index) => ({
      key: 'path/' + path.id + '/' + (index + 1), route: pathHref(path, index), title: step.title,
      author: step.author || path.author || 'Early Buddhist teachings', work: path.title,
      description: studyGuides['path/' + path.id + '/' + (index + 1)].claim,
      keywords: [path.title, ...step.paragraphs].join(' '),
      minutes: Math.max(1, Math.ceil(step.paragraphs.join(' ').split(/\s+/).length / 160)),
      quote: step.excerpt?.[0], source: step.excerpt?.[2]
    })));
    return core.concat(paths);
  }

  function guideMatches(query, byAuthor, filters) {
    if (filters.level === 'original') return [];
    // undefined, not false, so the topic?.guides checks below short-circuit in author mode.
    const topic = byAuthor ? undefined : intent(query);
    const terms = [...new Set(normalized(query).split(' ').filter((term) => term && !ignored.has(term)))];
    const coreMatches = new Set(matchingGuides(query).map((reading) => 'read/' + reading.id));
    return records().filter((record) => {
      if (filters.author && !archive.matchesAuthor(filters.author, record.author)) return false;
      if (filters.minutes && record.minutes > Number(filters.minutes)) return false;
      if (byAuthor) return archive.matchesAuthor(query, record.author);
      if (!query) return hasFilters(filters);
      if (topic?.guides.includes(record.key)) return true;
      if (coreMatches.has(record.key)) return true;
      const content = normalized([record.title, record.author, record.work, record.description, record.keywords].join(' '));
      return terms.length > 0 && terms.every((term) => content.includes(term));
    }).sort((a, b) => {
      const aPosition = topic?.guides.indexOf(a.key) ?? -1;
      const bPosition = topic?.guides.indexOf(b.key) ?? -1;
      return (aPosition < 0 ? 100 : aPosition) - (bPosition < 0 ? 100 : bPosition) || a.minutes - b.minutes;
    });
  }

  function renderGuides(query, byAuthor, filters) {
    const matches = guideMatches(query, byAuthor, filters);
    const list = get('archive-guides-list');
    list.replaceChildren();
    get('archive-guides').hidden = !matches.length;
    get('archive-guides').querySelector('h2').textContent = matches.length + (matches.length === 1 ? ' guided reading matches' : ' guided readings match');
    let offset = 0;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'secondary-button';
    more.textContent = 'Show more guided readings';
    const append = () => {
      more.remove();
      for (const record of matches.slice(offset, offset + 6)) {
        const link = document.createElement('a');
        link.className = 'guided-search-card';
        link.href = record.route;
        const title = document.createElement('strong');
        title.textContent = record.title;
        const meta = document.createElement('span');
        meta.textContent = record.author + ', ' + record.work + ', about ' + record.minutes + ' min';
        const summary = document.createElement('span');
        summary.textContent = record.description;
        link.append(title, meta, summary);
        list.append(link);
      }
      if (offset === 0 && matches.some((record) => record.key === 'read/choices-and-causes')
          && intent(query)?.query === 'determinism' && !byAuthor) {
        const related = pathLink('Compare Hume and Sartre on free choice', '#tree/freedom/3', 'read-link');
        list.append(related);
      }
      offset += 6;
      if (offset < matches.length) list.append(more);
    };
    more.addEventListener('click', append);
    append();
    return matches.length;
  }

  function renderExplanation(topic) {
    const section = get('search-explanation');
    section.hidden = !topic?.explanation;
    if (section.hidden) return;
    get('search-explanation-title').textContent = topic.label;
    get('search-explanation-text').textContent = topic.explanation;
    get('search-explanation-readings').replaceChildren(...topic.readingLinks.map(([title, description, href]) => {
      const item = pathElement('li');
      const reading = href.startsWith('#') ? pathLink(title, href, 'lk') : pathSource(title, href);
      item.append(reading, pathElement('p', description));
      return item;
    }));
  }

  function setAuthors(names) {
    authors = [...new Set(names)].sort((a, b) => a.localeCompare(b));
    const select = get('search-within-author');
    const previous = select.value;
    select.replaceChildren(new Option('Any author', ''));
    for (const name of authors) select.add(new Option(name, name));
    if (previous && !authors.includes(previous)) select.add(new Option(previous, previous));
    select.value = previous;
  }

  function hideSuggestions() {
    get('query-suggestions').hidden = true;
    search.setAttribute('aria-expanded', 'false');
  }

  function showSuggestions() {
    const query = search.value.trim();
    const text = normalized(query);
    const filters = filtersFromForm();
    const suggestions = searchByAuthor.checked
      ? authors.filter((author) => query && archive.matchesAuthor(query, author)).slice(0, 6)
        .map((author) => ({ label: author, query: author }))
      : topics.filter((topic) => !query || topic === intent(query) ||
          normalized(topic.label).includes(text) || topic.forms.some((form) => normalized(form).startsWith(text)))
        .slice(0, 5).map((topic) => ({ label: topic.label, query: topic.query }));
    const list = get('query-suggestions');
    list.replaceChildren();
    for (const suggestion of suggestions) {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.append(icon('search'), suggestion.label);
      anchor.href = archive.exploreLink(suggestion.query, false, searchByAuthor.checked, filters);
      anchor.addEventListener('click', hideSuggestions);
      anchor.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          hideSuggestions();
          search.focus();
        }
      });
      item.append(anchor);
      list.append(item);
    }
    list.hidden = !suggestions.length;
    search.setAttribute('aria-expanded', String(suggestions.length > 0));
  }

  function init() {
    search.addEventListener('input', showSuggestions);
    search.addEventListener('focus', showSuggestions);
    search.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hideSuggestions();
      if (event.key === 'ArrowDown' && !get('query-suggestions').hidden) {
        event.preventDefault();
        get('query-suggestions').querySelector('a')?.focus();
      }
    });
    document.addEventListener('pointerdown', (event) => {
      if (!get('search-form').contains(event.target)) hideSuggestions();
    });
    get('apply-search-filters').addEventListener('click', () => get('search-form').requestSubmit());
  }

  return { init, intent, normalized, records, cleanFilters, filtersFromURL, filtersFromForm,
    hasFilters, applyFilters, renderGuides, renderExplanation, setAuthors, hideSuggestions };
})();
