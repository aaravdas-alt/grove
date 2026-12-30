'use strict';

// Stable routes are concept IDs. Bridges are editorial connections, not search
// suggestions or inferred claims of historical influence.
const pathBridges = {
  absurdism: [
    ['curriculum/lesson/the-cosmic-question', 'conceptual', 'Does a life need an ultimate purpose, or can value arise within it?'],
    ['tree/term/alternative-possibilities/sourcehood', 'conceptual', 'Camus links revolt with freedom. A separate free-will debate asks what makes an action genuinely yours.'],
    ['tree/term/epicureanism/ataraxia', 'comparison', 'Compare Camus’s lucid encounter with the absurd and Epicurus’s emphasis on tranquility.'],
    ['tree/term/collective-action/collective-agency', 'conceptual', 'Camus moves from individual revolt to solidarity. What makes a movement an agent capable of acting together?'],
    ['curriculum/lesson/limits-of-revolt', 'extension', 'Examine the argument that a revolt can undermine its own justification by the means it chooses.'],
    ['tree/term/nihilism/existential-nihilism', 'comparison', 'Distinguish the denial of inherent purpose from Camus’s continuing tension between person and world.'],
    ['tree/term/phenomenology/intentionality', 'conceptual', 'A novel offers access to a character’s experienced world. Phenomenology studies how experience is directed toward its objects.'],
    ['curriculum/lesson/meaning-capstone', 'extension', 'Build and defend your own account of what makes a commitment worthwhile.']
  ],
  buddhism: [
    ['tree/term/happiness/hedonic-well-being', 'comparison', 'Compare freedom from craving with a view that measures well-being through pleasant and unpleasant experiences.'],
    ['tree/term/composition/mereological-nihilism', 'conceptual', 'Nonself asks what can count as a lasting self. A separate debate asks whether several parts ever compose a whole. Neither claim entails the other.'],
    ['tree/term/virtue/practical-wisdom', 'comparison', 'The Eightfold Path connects conduct with training attention. Compare Aristotle’s different understanding of cultivated judgment.'],
    ['tree/term/emptiness/emptiness', 'extension', 'Later Madhyamaka philosophers develop arguments about dependent existence. Distinguish that development from the earlier account of dependent origination.'],
    ['tree/term/community/cosmopolitanism', 'comparison', 'Compare goodwill toward all beings with the political idea of equal moral concern across borders.'],
    ['tree/term/conscious-experience/qualia', 'conceptual', 'The distinction between feeling and craving raises a separate question about the qualitative character of experience itself.'],
    ['tree/term/moral-luck/constitutive-luck', 'conceptual', 'Intention and habit shape conduct. Ask what moral assessment can depend on when our starting dispositions are unchosen.'],
    ['tree/term/emptiness/conventional-truth', 'extension', 'Explore how ordinary speech and practical distinctions can remain useful alongside a critique of independent existence.']
  ],
  stoicism: [
    ['tree/term/compatibilism/reasons-responsiveness', 'comparison', 'Epictetus asks what is up to us. Compatibilists investigate whether control can coexist with causal determinism.'],
    ['tree/term/argument-structure/hidden-premises', 'prerequisite', 'Examining an impression requires finding the assumption behind the judgment you made.'],
    ['tree/term/virtue/flourishing', 'comparison', 'Compare Stoic virtue as sufficient for living well with Aristotle’s account of flourishing.'],
    ['tree/term/confucianism/humaneness-and-ritual', 'comparison', 'Both traditions take everyday roles seriously. Compare how a role can shape the duties of a person.'],
    ['tree/term/epicureanism/ataraxia', 'comparison', 'Compare rehearsing setbacks with Epicurus’s different effort to remove sources of disturbance.'],
    ['tree/term/value-meaning/intrinsic-and-instrumental-value', 'conceptual', 'Stoic preferred indifferents raise a distinction between things worth selecting and things that constitute goodness.'],
    ['tree/term/community/cosmopolitanism', 'extension', 'Follow the Stoic concern for people beyond your immediate circle into the question of universal moral membership.'],
    ['tree/term/moral-luck/resultant-luck', 'comparison', 'Test the Stoic focus on judgment and action against a case where luck changes the result.']
  ],
  existentialism: [
    ['tree/term/identity/narrative-identity', 'comparison', 'Compare choosing who to become with the view that the stories we tell shape our identity.'],
    ['tree/term/alternative-possibilities/sourcehood', 'conceptual', 'Bad faith raises the problem of owning a choice. Sourcehood theorists ask a distinct question about where actions originate.'],
    ['tree/term/political-legitimacy/public-justification', 'conceptual', 'Beauvoir’s concern with others’ freedom raises questions about justifying rules to those affected.'],
    ['tree/term/beauvoir/conditions-of-choice', 'extension', 'Study the difference between having permission to act and having a real opportunity to act.'],
    ['tree/term/existentialism/faith-and-commitment', 'comparison', 'Compare the uncertainty of commitment in existential thought with Kierkegaard’s treatment of faith.'],
    ['tree/term/moral-luck/constitutive-luck', 'conceptual', 'Facticity concerns what is already given in a situation. Moral luck examines how unchosen conditions affect judgment.'],
    ['tree/term/phenomenology/being-in-the-world', 'conceptual', 'Explore how our practical involvement with the world shapes the possibilities we encounter.'],
    ['curriculum/lesson/meaning-capstone', 'extension', 'Defend a coherent account of meaningful commitment across different lives.']
  ],
  daoism: [
    ['tree/term/emptiness/conventional-truth', 'comparison', 'Compare Daoist questions about names and distinctions with Madhyamaka accounts of ordinary truth. These are distinct traditions.'],
    ['tree/term/daoism/acting-without-forcing', 'extension', 'Examine acting without forcing as deliberate attention to the conditions in which action occurs.'],
    ['tree/term/pragmatism/the-pragmatic-maxim', 'comparison', 'Compare changing your approach to a situation with the pragmatic question of what a concept changes in practice.'],
    ['tree/term/composition/restricted-composition', 'conceptual', 'Empty space can matter to an object’s function. The composition debate asks whether function can explain when a whole exists.'],
    ['tree/term/collective-action/free-riding', 'conceptual', 'Giving people room to act raises a different problem when each person depends on others’ contributions.'],
    ['tree/term/virtue/practical-wisdom', 'comparison', 'Compare Cook Ding’s trained responsiveness with Aristotle’s understanding of context-sensitive judgment.'],
    ['tree/term/value-meaning/objective-and-subjective-value', 'conceptual', 'The useless tree invites a distinction between value for a purpose and value independent of our purposes.'],
    ['tree/term/pragmatism/inquiry-through-practice', 'comparison', 'Compare testing the effects of a small intervention with Dewey’s account of inquiry.']
  ],
  confucianism: [
    ['tree/term/care/attention-and-dependence', 'comparison', 'Compare humaneness with care ethics, which emphasizes relationships and particular needs.'],
    ['tree/term/virtue/practical-wisdom', 'comparison', 'Ritual requires judgment about the situation. Compare Aristotle’s account of how that judgment develops.'],
    ['tree/term/political-legitimacy/public-justification', 'conceptual', 'Reciprocity raises the question of which reasons for a common rule others could accept.'],
    ['tree/term/moral-luck/constitutive-luck', 'conceptual', 'Cultivating character raises questions about responsibility for habits acquired before we could choose them.'],
    ['tree/term/collective-action/collective-agency', 'conceptual', 'A leader’s example shapes a group. Ask how coordinated roles make a group capable of acting.'],
    ['tree/term/argument-structure/hidden-premises', 'prerequisite', 'Distinguish a title from the duties that justify its authority by making the supporting assumption explicit.'],
    ['tree/term/political-legitimacy/consent-and-authority', 'conceptual', 'Respectful remonstrance distinguishes authority from obedience. Compare theories that try to justify authority through agreement.'],
    ['tree/term/community/communitarianism', 'comparison', 'Compare the cultivation of character through relationships with political views about the communities that shape us.']
  ],
  utilitarianism: [
    ['tree/term/argument-structure/hidden-premises', 'prerequisite', 'A claim about good consequences needs a premise explaining why those consequences determine right action.'],
    ['tree/term/epicureanism/ataraxia', 'comparison', 'Compare Mill’s qualitative pleasures with Epicurus’s account of a pleasurable and undisturbed life.'],
    ['tree/term/duty/universal-law', 'opposition', 'Compare justifying rights by their consequences with Kant’s test for a universalizable policy.'],
    ['tree/term/induction/inductive-support', 'prerequisite', 'Expected consequences depend on evidence about the future. Examine why past observations can support, but not guarantee, a prediction.'],
    ['tree/term/justice/the-original-position', 'opposition', 'Compare aggregating welfare with Rawls’s insistence on protections for those who may be least advantaged.'],
    ['tree/term/community/cosmopolitanism', 'comparison', 'Follow equal concern for welfare into the question of obligations across political borders.'],
    ['tree/term/value-meaning/value-pluralism', 'opposition', 'Ask whether one measure of welfare can capture all the goods and commitments a person has reason to value.'],
    ['tree/term/scientific-inference/underdetermination', 'conceptual', 'When policy models fit the same evidence but predict different outcomes, consider what further evidence could distinguish them.']
  ],
  'virtue-ethics': [
    ['tree/term/good-life/hedonism', 'opposition', 'Compare Aristotle’s account of excellent activity with the view that pleasure alone is intrinsically good.'],
    ['tree/term/moral-luck/constitutive-luck', 'conceptual', 'Habituation shapes character. What room for responsibility remains when formative circumstances were unchosen?'],
    ['tree/term/stoicism/virtue-and-judgment', 'comparison', 'Compare Aristotle’s context-sensitive mean with Stoic attention to judgment and virtue.'],
    ['tree/term/daoism/acting-without-forcing', 'comparison', 'Compare practical wisdom with the Daoist question of responding effectively without forcing a situation.'],
    ['tree/term/value-meaning/intrinsic-and-instrumental-value', 'conceptual', 'Aristotle distinguishes friendships by their grounds. Ask what it means to value another person for their own sake.'],
    ['tree/term/metaethics/moral-realism', 'conceptual', 'Judging motives raises a further question about what makes a moral judgment true. Virtue ethics itself does not settle metaethics.'],
    ['tree/term/moral-luck/resultant-luck', 'extension', 'Consider whether unchosen results affect how well a life goes and how an action should be judged.'],
    ['tree/term/value-meaning/value-pluralism', 'extension', 'When virtues make competing demands, ask whether their underlying values can be compared on a single scale.']
  ]
};

// A two-way comparison records each direction explicitly, so a reader can
// encounter an idea from several starting points without inventing an implication.
const conceptPairs = [
  ['tree/term/buddhism/nonself', 'tree/term/personal-continuity/psychological-continuity', 'comparison', 'Compare the critique of a lasting self with an account of continuity without an unchanging core.'],
  ['tree/term/personal-continuity/psychological-continuity', 'tree/term/personal-continuity/fission-cases', 'extension', 'Test continuity with two equally continuous future people.'],
  ['tree/term/personal-continuity/fission-cases', 'tree/term/composition/mereological-nihilism', 'conceptual', 'Identity over time and the existence of composite things are different questions about wholes.'],
  ['tree/term/buddhism/nonself', 'tree/term/emptiness/emptiness', 'extension', 'Follow questions about dependent existence into the later Madhyamaka tradition.'],
  ['tree/term/emptiness/emptiness', 'tree/term/composition/mereological-nihilism', 'comparison', 'Compare a denial of independent intrinsic nature with a denial of composite objects. Neither entails the other.'],
  ['tree/term/composition/mereological-nihilism', 'tree/term/composition/unrestricted-composition', 'opposition', 'Compare never composing a further object with always composing one.'],
  ['tree/term/composition/restricted-composition', 'tree/term/composition/mereological-nihilism', 'opposition', 'Ask whether any condition can explain when a further object comes into existence.'],
  ['tree/term/compatibilism/reasons-responsiveness', 'curriculum/lesson/consequence-argument', 'opposition', 'Compare control through reasons with the challenge that a fixed past and laws leave no alternative.'],
  ['curriculum/lesson/consequence-argument', 'curriculum/lesson/frankfurt-and-sourcehood', 'extension', 'Distinguish the ability to act otherwise from responsibility for the actual sequence.'],
  ['tree/term/alternative-possibilities/sourcehood', 'curriculum/lesson/frankfurt-and-sourcehood', 'extension', 'Examine inactive backup and manipulation cases in greater depth.'],
  ['tree/term/alternative-possibilities/sourcehood', 'tree/term/moral-luck/constitutive-luck', 'conceptual', 'Ask how the unchosen history of a person’s motives bears on responsibility.'],
  ['tree/term/conscious-experience/qualia', 'tree/term/conscious-experience/the-knowledge-argument', 'extension', 'Test whether knowing every physical fact would capture what experiencing a color is like.'],
  ['tree/term/conscious-experience/the-knowledge-argument', 'tree/term/mind-body/physicalism', 'opposition', 'Examine an argument intended to challenge physicalism and the replies to it.'],
  ['tree/term/mind-body/property-dualism', 'tree/term/mind-body/physicalism', 'opposition', 'Compare whether conscious properties are fundamentally nonphysical.'],
  ['tree/term/phenomenology/intentionality', 'tree/term/conscious-experience/qualia', 'conceptual', 'Distinguish what an experience is directed at from its qualitative character.'],
  ['tree/term/metaethics/moral-realism', 'tree/term/metaethics/expressivism', 'comparison', 'Compare accounts of moral truth and of what moral judgment expresses; sophisticated versions may overlap.'],
  ['tree/term/metaethics/moral-realism', 'tree/term/nihilism/moral-nihilism', 'opposition', 'Compare the existence of moral truths with the denial of objective moral truths.'],
  ['tree/term/argument-structure/validity-and-soundness', 'curriculum/lesson/deduction', 'extension', 'Practice evaluating the structure and premises of a deductive argument.'],
  ['tree/term/scientific-inference/underdetermination', 'tree/term/realism/scientific-realism', 'conceptual', 'Ask how competing successful theories affect what realism warrants believing.'],
  ['tree/term/scientific-inference/inference-to-the-best-explanation', 'curriculum/lesson/testing-explanations', 'extension', 'Test an explanation against competing predictions.'],
  ['tree/term/political-legitimacy/public-justification', 'tree/term/justice/the-original-position', 'conceptual', 'Compare two ways to test the justification of principles for people with different commitments.'],
  ['tree/term/collective-action/free-riding', 'tree/term/political-legitimacy/consent-and-authority', 'conceptual', 'A need for cooperation motivates rules, but does not by itself establish their legitimacy.'],
  ['tree/term/epicureanism/ataraxia', 'tree/term/stoicism/virtue-and-judgment', 'comparison', 'Compare tranquility as a central good with the Stoic role of virtue.']
];

const conceptNetwork = (() => {
  const storageKey = 'grove-explored-concepts-v1';
  const labels = { conceptual: 'Shared question', comparison: 'Compare', extension: 'Go deeper',
    opposition: 'Challenge', prerequisite: 'Useful preparation', influence: 'Historical influence' };
  let explored = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) explored = new Set(saved.filter(value => typeof value === 'string'));
  } catch { /* Keep discoveries for this session. */ }

  const slug = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const bare = href => href.replace(/^#/, '').split('?')[0];
  const topicForPath = id => id === 'virtue-ethics' ? 'virtue' : id;
  function describe(href) {
    const route = bare(href);
    const reading = readings.find(item => route === 'read/' + item.id);
    if (reading) return { title: reading.title, subtitle: reading.author + ', ' + reading.work, preview: reading.context };
    const question = typeof explorationQuestions !== 'undefined' && explorationQuestions.find(item => route === 'questions/ask/' + item.id);
    if (question) return { title: question.title, subtitle: 'Question', preview: question.intro };
    let match = /^path\/([a-z-]+)\/([1-9]\d*)(?:\/context)?$/.exec(route);
    if (match) {
      const path = readingPaths.find(item => item.id === match[1]);
      const step = path?.steps[Number(match[2]) - 1];
      return step && { title: step.title, subtitle: path.title, preview: path.description, topic: topicForPath(path.id) };
    }
    match = /^tree\/term\/([a-z-]+)\/([a-z0-9-]+)$/.exec(route);
    if (match) {
      const topic = ideaMap.entry(match[1]);
      const term = topic?.concepts.find(([title]) => slug(title) === match[2]);
      return term && { title: term[0], subtitle: topic.title, preview: term[1], topic: topic.id };
    }
    match = /^curriculum\/lesson\/([a-z-]+)$/.exec(route);
    if (match) {
      const lesson = curriculum.lessons.get(match[1]);
      const topic = Object.entries(curriculumPlan.tree).find(([, ids]) => ids.includes(match[1]))?.[0];
      return lesson && { title: lesson.title, subtitle: 'Curriculum', preview: lesson.objective, topic };
    }
    match = /^tree\/study\/ideas\/([a-z-]+)$/.exec(route);
    if (match && treeIntroductions[match[1]]) {
      const topic = ideaMap.entry(match[1]);
      return topic && { title: topic.title, subtitle: topic.group.title, preview: topic.idea, topic: topic.id };
    }
    return null;
  }

  const edges = new Map();
  function add(from, to, type, reason) {
    if (from === to) return;
    if (!edges.has(from)) edges.set(from, []);
    if (!edges.get(from).some(edge => edge.to === to)) edges.get(from).push({ to, type, reason });
  }
  for (const [from, to, type, reason] of conceptPairs) {
    add(from, to, type, reason);
    const reverse = type === 'extension' ? 'conceptual' : type === 'prerequisite' ? 'extension' : type;
    add(to, from, reverse, reason);
  }
  for (const [id, bridges] of Object.entries(pathBridges)) {
    bridges.forEach(([to, type, reason], index) => {
      const from = 'path/' + id + '/' + (index + 1);
      add(from, to, type, reason);
      add(to, from, 'conceptual', reason);
    });
  }

  // Retain the earlier authored detours alongside the new primary bridge.
  for (const [id, journey] of Object.entries(pathJourneys)) {
    for (const [step, [question, explanation, href]] of Object.entries(journey.dives)) {
      add('path/' + id + '/' + step, bare(href), 'conceptual', question + ' ' + explanation);
    }
  }

  function related(href) {
    const route = bare(href);
    const rows = [...(edges.get(route) || [])];
    // Every term can continue into its topic's other questions. Prefer the
    // hand-written concept edges, then the existing topic-level relationships.
    const info = describe(route);
    if (info?.topic && route.startsWith('tree/')) {
      const topic = ideaMap.entry(info.topic);
      for (const [id, reason, type] of topic.links || []) {
        const target = ideaMap.entry(id);
        const to = target && 'tree/study/ideas/' + id;
        if (to && describe(to) && to !== route && !rows.some(edge => edge.to === to)) rows.push({ to, type, reason });
      }
    }
    return rows.filter(({ to }) => describe(to)).slice(0, 3);
  }

  // Project a few of the authored lesson bridges onto their parent topics.
  // The Tree and the lesson disclosures use the same underlying relationships.
  let topics;
  function topicLinks(id) {
    if (!topics) {
      topics = new Map(ideaMap.ideas().map(({ id }) => [id, [...(ideaMap.entry(id).links || [])]]));
      const connect = (a, b, type, reason) => {
        if (!a || !b || a === b || !topics.has(a) || !topics.has(b)) return;
        const list = topics.get(a);
        if (list.length >= (ideaMap.entry(a).links?.length || 0) + 3 || list.some(([target]) => target === b)) return;
        list.push([b, reason, type]);
      };
      for (const [from, connections] of edges) {
        const a = describe(from)?.topic;
        for (const { to, type, reason } of connections) {
          connect(a, describe(to)?.topic, type, reason);
        }
      }
    }
    return topics.get(id) || [];
  }

  function validSource(href) {
    return typeof href === 'string' && stripTrail(href).length <= 1500 && Boolean(describe(href));
  }
  function parseTrail(hash) {
    const query = new URLSearchParams(hash.split('?')[1]);
    try {
      const values = JSON.parse(query.get('trail') || '[]');
      return Array.isArray(values) ? values.filter(value => typeof value === 'string' && value.length <= 1500 && validSource(value)).map(stripTrail).slice(-10) : [];
    } catch { return []; }
  }
  function stripTrail(href) {
    const [route, search] = href.replace(/^#/, '').split('?');
    const params = new URLSearchParams(search);
    if (!params.has('trail')) return href.replace(/^#/, '');
    params.delete('trail');
    return route + (params.size ? '?' + params : '');
  }
  function withTrail(href, trail) {
    if (!trail.length) return '#' + stripTrail(href);
    const [route, query] = stripTrail(href).split('?');
    const params = new URLSearchParams(query);
    if (trail.length) params.set('trail', JSON.stringify(trail));
    return '#' + route + (params.size ? '?' + params : '');
  }
  function follow(href, source = location.hash) {
    if (!validSource(href) || !validSource(source)) return '#' + href.replace(/^#/, '');
    const trail = parseTrail(source);
    const previous = stripTrail(source);
    const target = stripTrail(href);
    const prior = trail.findIndex(value => bare(value) === bare(target));
    // Keep original path or passage context without recursively nesting trail data.
    const sourceParams = new URLSearchParams(previous.split('?')[1]);
    const [route, query] = target.split('?');
    const params = new URLSearchParams(query);
    if (!params.has('pathFrom')) {
      const root = sourceParams.get('pathFrom') || (bare(previous).startsWith('path/') ? previous : '');
      if (root) params.set('pathFrom', root);
    }
    if (sourceParams.has('text') && !params.has('text')) params.set('text', sourceParams.get('text'));
    const destination = route + (params.size ? '?' + params : '');
    if (prior >= 0) return withTrail(trail[prior], trail.slice(0, prior));
    return withTrail(destination, [...trail, previous].slice(-10));
  }

  function navigation(hash = location.hash) {
    const trail = parseTrail(hash);
    if (!trail.length) return null;
    const nav = pathElement('nav', '', 'concept-trail');
    nav.setAttribute('aria-label', 'Exploration history');
    const prev = trail.at(-1);
    nav.append(pathLink('Back to ' + describe(prev).title, withTrail(prev, trail.slice(0, -1)), 'back-link'));
    if (trail.length > 1) {
      const more = pathElement('details', '', 'concept-trail-history');
      more.append(pathElement('summary', 'Your exploration (' + trail.length + ' steps)'));
      const list = pathElement('ol');
      trail.forEach((source, index) => {
        const li = pathElement('li');
        li.append(pathLink(describe(source).title, withTrail(source, trail.slice(0, index)), 'text-link'));
        list.append(li);
      });
      more.append(list);
      nav.append(more);
    }
    return nav;
  }

  function render(href, source = location.hash) {
    const rows = related(href);
    if (!rows.length) return null;
    const section = pathElement('section', '', 'concept-branches');
    section.append(pathElement('h2', 'Go deeper'));
    for (const { to, type, reason } of rows) {
      const info = describe(to);
      const disclosure = pathElement('details', '', 'concept-branch');
      const summary = pathElement('summary');
      summary.append(pathElement('span', info.title, 'concept-branch-title'),
        pathElement('span', labels[type] + ' · ' + info.subtitle, 'concept-branch-type'));
      const body = pathElement('div', '', 'concept-branch-body');
      body.append(pathElement('p', reason), pathElement('p', info.preview),
        pathLink('Study this idea', follow('#' + to, source), 'text-link'));
      disclosure.append(summary, body);
      section.append(disclosure);
    }
    return section;
  }

  function visit(href) {
    const info = describe(href);
    if (!info || /^(read|questions)\//.test(bare(href))) return;
    explored.add(bare(href).replace(/\/context$/, ''));
    if (info.topic) explored.add('topic:' + info.topic);
    try { localStorage.setItem(storageKey, JSON.stringify([...explored])); } catch { /* Session only. */ }
  }
  function exploredTopic(id) { return explored.has('topic:' + id); }
  function exploredLesson(href) { return explored.has(bare(href)); }

  return { describe, related, follow, navigation, render, visit, exploredTopic, exploredLesson,
    parseTrail, labels, topicLinks };
})();
