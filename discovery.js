'use strict';

// Editorial routes are deliberately authored. A connection is an invitation
// to investigate, not a claim that two thinkers hold the same position.
const discoveryQuestions = {
  meaning: [
    ['tree/term/nihilism/existential-nihilism', 'Must meaning come from outside human life, or can commitments have value without it?'],
    ['tree/term/value-meaning/intrinsic-and-instrumental-value', 'Distinguish valuing a friendship for its own sake from valuing what it helps you achieve.']
  ],
  fairness: [
    ['tree/term/justice/the-original-position', 'What rules would people choose if they did not know their own place in society?'],
    ['tree/term/moral-luck/constitutive-luck', 'How should we judge dispositions that depend partly on circumstances no one chose?']
  ],
  control: [
    ['tree/term/compatibilism/reasons-responsiveness', 'If causes shape a choice, could responding to reasons still make it free?'],
    ['tree/term/stoicism/virtue-and-judgment', 'What does the Stoic distinction between judgment and external events imply about living well?']
  ],
  certainty: [
    ['tree/term/induction/inductive-support', 'Past experience can support a prediction without guaranteeing it. What justifies that step?'],
    ['tree/term/scientific-inference/underdetermination', 'What if two incompatible explanations fit every observation you have made?']
  ],
  'good-life': [
    ['tree/term/good-life/hedonism', 'Could pleasure be the only thing that is good for a person?'],
    ['tree/term/value-meaning/value-pluralism', 'Consider whether friendship, knowledge, and pleasure can be measured on one scale.']
  ],
  'free-choice': [
    ['tree/term/compatibilism/reasons-responsiveness', 'Ask whether control through reasons requires the power to escape causal laws.'],
    ['curriculum/lesson/frankfurt-and-sourcehood', 'Can someone be responsible even if an unseen backup would have prevented any other choice?']
  ],
  'personal-identity': [
    ['tree/term/personal-continuity/psychological-continuity', 'Could overlapping memories and intentions connect a person across time without an unchanging core?'],
    ['tree/term/composition/mereological-nihilism', 'A different debate asks whether an arrangement of parts constitutes another object at all.']
  ],
  'right-action': [
    ['tree/term/metaethics/moral-realism', 'Step back from which action is right and ask what could make any moral claim true.'],
    ['tree/term/moral-luck/resultant-luck', 'If identical decisions produce different outcomes by chance, should our moral judgments differ?']
  ],
  liberty: [
    ['tree/term/political-legitimacy/consent-and-authority', 'What could give an institution authority over people who disagree with its rules?'],
    ['tree/term/collective-action/free-riding', 'How can a shared benefit justify a duty to contribute without settling every question of coercion?']
  ],
  'things-and-names': [
    ['tree/term/composition/restricted-composition', 'Compare the denial of composite objects with the view that they exist only under certain conditions.'],
    ['tree/term/emptiness/conventional-truth', 'Investigate a different distinction between everyday ways of speaking and independent existence.']
  ]
};

// For all eleven core readings: one question, a different primary reading
// or tradition, and a more demanding idea. The reason belongs to this pairing.
const discoveryReadingLinks = {
  'examined-life': [
    ['questions/ask/meaning', 'What makes examining your life valuable if its ultimate purpose remains unsettled?'],
    ['read/good-life', 'Compare Socrates’s defense of examination with Aristotle’s account of excellent activity.'],
    ['tree/term/value-meaning/intrinsic-and-instrumental-value', 'Ask whether examination matters for its own sake or for the life it makes possible.']
  ],
  'what-can-i-know': [
    ['questions/ask/certainty', 'Can confidence in an experience justify believing that it happened the way you remember it?'],
    ['path/stoicism/2', 'Compare Descartes’s search for certainty with the Stoic practice of withholding rash judgments.'],
    ['tree/term/scientific-inference/underdetermination', 'When multiple explanations fit the evidence, what could justify preferring one?']
  ],
  'good-life': [
    ['questions/ask/good-life', 'Would a pleasant life necessarily be a flourishing one?'],
    ['read/mill-greatest-happiness', 'Compare excellent activity with Mill’s account of happiness and its quality.'],
    ['tree/term/good-life/hedonism', 'Examine the view that pleasure alone is intrinsically good.']
  ],
  'within-your-control': [
    ['questions/ask/control', 'How much of an outcome should count when evaluating your own choice?'],
    ['read/choices-and-causes', 'Hume asks whether an action can arise from causes and still express your will.'],
    ['tree/term/compatibilism/reasons-responsiveness', 'Investigate a theory of freedom that does not require choices to be uncaused.']
  ],
  'confucius-reciprocity': [
    ['questions/ask/liberty', 'When can our responsibilities to other people justify limiting a choice?'],
    ['read/kant-universal-rule', 'Compare reciprocity with testing whether everyone could act on a principle.'],
    ['tree/term/community/cosmopolitanism', 'Ask whether moral concern extends equally beyond the relationships and communities we inhabit.']
  ],
  'what-makes-it-right': [
    ['questions/ask/right-action', 'What distinguishes something being morally right from a reason for calling it right?'],
    ['read/kant-universal-rule', 'Compare Socrates’s challenge to a definition of piety with Kant’s attempt to test a moral principle.'],
    ['tree/term/metaethics/moral-realism', 'Ask what could make a moral judgment true in the first place.']
  ],
  'kant-universal-rule': [
    ['questions/ask/right-action', 'What happens when a universalizable rule seems to lead to an undesirable result?'],
    ['read/mill-greatest-happiness', 'Compare a test of principles with a theory that evaluates consequences for everyone affected.'],
    ['tree/term/moral-luck/resultant-luck', 'Consider how chance outcomes complicate judgments about actions.']
  ],
  'mill-greatest-happiness': [
    ['questions/ask/good-life', 'Does the quality of an experience matter independently of how pleasant it feels?'],
    ['read/kant-universal-rule', 'Compare counting consequences impartially with testing the maxim behind an action.'],
    ['tree/term/value-meaning/value-pluralism', 'Examine whether different goods can always be ranked using one measure of welfare.']
  ],
  'limits-of-freedom': [
    ['questions/ask/liberty', 'What turns someone else’s preference into a legitimate reason to restrict your liberty?'],
    ['read/wollstonecraft-equal-education', 'Compare protection from interference with the opportunities education creates for exercising judgment.'],
    ['tree/term/political-legitimacy/consent-and-authority', 'Examine what could justify political authority to people subject to it.']
  ],
  'wollstonecraft-equal-education': [
    ['questions/ask/fairness', 'Can formal equality be enough if people have very different chances to develop their capacities?'],
    ['read/limits-of-freedom', 'Compare the need for opportunities to cultivate independence with protecting individual liberty.'],
    ['tree/term/justice/the-original-position', 'Consider choosing rules without knowing which opportunities you will have.']
  ],
  'choices-and-causes': [
    ['questions/ask/free-choice', 'Does freely acting on a desire require being able to choose differently under identical conditions?'],
    ['read/within-your-control', 'Compare Hume’s account of liberty with Epictetus’s distinction between judgment and external events.'],
    ['curriculum/lesson/frankfurt-and-sourcehood', 'Test whether responsibility requires alternative possibilities or depends on the actual source of an action.']
  ]
};

const discovery = (() => {
  const key = 'grove-discovery-history-v1';
  const bare = href => href.replace(/^#/, '').split('?')[0];
  const maxEntries = 120;
  let history = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) history = [...new Set(saved.filter(route => typeof route === 'string' && route.length <= 180 && route === bare(route)))].slice(0, maxEntries);
  } catch { /* Keep history in memory if storage is unavailable. */ }

  function known(route) {
    // The concept registry already validates lessons, readings and questions.
    return typeof route === 'string' && Boolean(conceptNetwork.describe(route));
  }
  function entries() { return history.filter(known); }
  function persist() {
    try { localStorage.setItem(key, JSON.stringify(history)); return true; } catch { return false; }
  }
  function visit(href) {
    const route = bare(href).replace(/\/context$/, '');
    if (!known(route)) return;
    history = [route, ...entries().filter(value => value !== route)].slice(0, maxEntries);
    persist();
  }
  function clear() { history = []; return persist(); }

  function sourceLabel(href) {
    const route = bare(href);
    const reading = readings.find(item => route === 'read/' + item.id);
    if (reading) return reading.author + ', ' + reading.work + ', ' + reading.section;
    const match = /^path\/([a-z-]+)\/(\d+)$/.exec(route);
    const path = match && readingPaths.find(item => item.id === match[1]);
    const step = path?.steps[Number(match[2]) - 1];
    return step?.excerpt?.[1] || step?.source?.[0] || (step ? path.title + ', guided reading' : 'Concept lesson');
  }

  function connections(rows, title, source = location.hash, linkFor = route => conceptNetwork.follow('#' + route, source)) {
    const items = rows.filter(([route]) => known(route));
    if (!items.length) return null;
    const section = pathElement('section', '', 'discovery-connections');
    section.append(pathElement('h2', title));
    const list = pathElement('ul', '', 'discovery-list');
    for (const [route, reason] of items) {
      const info = conceptNetwork.describe(route);
      const li = pathElement('li');
      const link = pathLink('', linkFor(route), 'discovery-link');
      const copy = pathElement('div');
      copy.append(pathElement('span', info.subtitle, 'discovery-kind'),
        pathElement('span', info.title, 'discovery-title'), pathElement('p', reason));
      const arrow = pathElement('span', '›', 'discovery-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      link.append(copy, arrow);
      li.append(link);
      list.append(li);
    }
    section.append(list);
    return section;
  }
  function questionSection(id) {
    return connections(discoveryQuestions[id] || [], 'Questions this opens up');
  }
  function readingSection(id) {
    return connections(discoveryReadingLinks[id] || [], 'Follow this idea');
  }

  function workReadings(bookId) {
    return readings.filter(reading => Number(reading.source.match(/gutenberg\.org\/(?:ebooks|files|cache\/epub)\/(\d+)/)?.[1]) === Number(bookId));
  }
  function workSection(bookId) {
    const rows = workReadings(bookId).map(reading => [
      'read/' + reading.id, 'Read a guided selection from the same work, with notes and questions that lead to other ideas.'
    ]);
    return connections(rows, 'Another way into this work', location.hash, route => readingPlace.lessonHref('#' + route));
  }

  // No ranking of people or inferred beliefs. Offer unvisited questions first,
  // with a rotating starting point so the list can be browsed in full.
  function orderedQuestions(visited = entries()) {
    const order = ['personal-identity', 'free-choice', 'meaning', 'things-and-names', 'right-action',
      'certainty', 'liberty', 'fairness', 'control', 'good-life'];
    const seen = new Set(visited);
    return order.map(id => explorationQuestions.find(question => question.id === id)).filter(Boolean)
      .sort((a, b) => Number(seen.has('questions/ask/' + a.id)) - Number(seen.has('questions/ask/' + b.id)));
  }
  function renderShelf() {
    const host = get('discovery-shelf-list');
    const more = get('discovery-shelf-more');
    const ordered = orderedQuestions();
    let offset = 0;
    function draw() {
      host.replaceChildren(...Array.from({length: Math.min(3, ordered.length)}, (_, index) => {
        const q = ordered[(offset + index) % ordered.length];
        const item = pathElement('li');
        const link = pathLink('', '#questions/ask/' + q.id, 'discovery-shelf-link');
        link.append(pathElement('span', q.title, 'discovery-title'), pathElement('p', q.intro));
        item.append(link);
        return item;
      }));
    }
    more.onclick = () => { offset = (offset + 3) % ordered.length; draw(); };
    draw();
  }

  function renderNotebook() {
    const host = get('discovery-notebook');
    host.replaceChildren();
    const recent = entries();
    const details = pathElement('details', '', 'discovery-history');
    const summary = pathElement('summary', 'Your reading trail');
    details.append(summary);
    const body = pathElement('div', '', 'discovery-history-body');
    body.append(pathElement('p', 'Your last 120 distinct questions, readings, and lessons visited on this device. Visits do not measure mastery.', 'study-hint'));
    if (!recent.length) {
      body.append(pathElement('p', 'Start with a question or a reading to build your trail.'), pathLink('Choose a question', '#questions', 'lk'));
    } else {
      const counts = pathElement('div', '', 'discovery-branches');
      for (const group of ideaGroups) {
        const topics = group.nodes.filter(node => recent.some(route => conceptNetwork.describe(route)?.topic === node.id));
        if (!topics.length) continue;
        const row = pathElement('div');
        row.append(pathElement('span', group.title), pathElement('strong', topics.length + ' ideas visited'));
        counts.append(row);
      }
      if (counts.children.length) body.append(counts);
      const list = pathElement('ol', '', 'discovery-recent');
      for (const route of recent.slice(0, 8)) {
        const info = conceptNetwork.describe(route);
        const item = pathElement('li');
        item.append(pathLink(info.title, '#' + route, 'lk'), pathElement('span', info.subtitle));
        list.append(item);
      }
      body.append(list);
      if (recent.length > 8) {
        const rest = pathElement('details');
        rest.append(pathElement('summary', 'Earlier visits (' + (recent.length - 8) + ')'));
        const older = pathElement('ol', '', 'discovery-recent');
        for (const route of recent.slice(8)) {
          const info = conceptNetwork.describe(route);
          const item = pathElement('li');
          item.append(pathLink(info.title, '#' + route, 'lk'), pathElement('span', info.subtitle));
          older.append(item);
        }
        rest.append(older); body.append(rest);
      }
      const clearButton = pathElement('button', 'Clear reading trail', 'btn-ghost');
      clearButton.type = 'button';
      clearButton.addEventListener('click', () => {
        const stored = clear();
        renderNotebook();
        host.querySelector('details').open = true;
        const msg = pathElement('p', stored ? 'Reading trail cleared.' : 'Reading trail was cleared for this visit only.', 'study-hint');
        msg.setAttribute('role', 'status');
        host.querySelector('.discovery-history-body').prepend(msg);
        host.querySelector('summary').focus();
      });
      body.append(clearButton);
    }
    details.append(body);
    host.append(details);
  }

  return { questionSection, readingSection, workSection, workReadings, sourceLabel, renderShelf, renderNotebook, orderedQuestions, entries, visit, clear };
})();
