'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const context = vm.createContext({ URLSearchParams });
for (const file of ['plan', 'foundations', 'meaning', 'freedom', 'knowledge', 'capstones', 'progress']) {
  const code = fs.readFileSync(path.join(root, 'curriculum', file + '.js'), 'utf8');
  vm.runInContext(code, context, { filename: file + '.js' });
}
const { curriculum, curriculumPlan, curriculumSources } = vm.runInContext('({ curriculum, curriculumPlan, curriculumSources })', context);
context.document = { createElement: () => ({}) };
for (const file of ['readings', 'tree-topics', 'tree-studies', 'tree-term-lessons', 'tree-history', 'tree-expansion', 'tree-downward', 'idea-tree-atlas', 'path-lessons', 'reading-paths', 'path-journeys', 'path-deep-checks', 'path-perspectives', 'reading-place', 'text-lessons', 'questions', 'concept-network', 'discovery']) {
  const code = fs.readFileSync(path.join(root, file + '.js'), 'utf8');
  vm.runInContext(code, context, { filename: file + '.js' });
}
const { ideaGroups, philosophyHistory, ideaTree, readingPaths, pathPerspectives, textLessons, readings, readingPlace } = vm.runInContext(
  '({ ideaGroups, philosophyHistory, ideaTree, readingPaths, pathPerspectives, textLessons, readings, readingPlace })', context
);

test('every core philosophy introduces a case and links to published deep dives', () => {
  const journeys = vm.runInContext('pathJourneys', context);
  const deepChecks = vm.runInContext('pathDeepChecks', context);
  for (const { id, steps } of readingPaths) {
    const journey = journeys[id];
    assert.ok(pathPerspectives[id].scenario && journey.question && journey.change && journey.test, id);
    assert.ok(journey.answers.length >= 2 && journey.reasons.length >= 2, id);
    assert.ok(journey.options.every(([label, reasoning]) => label && reasoning), id);
    assert.ok(journey.dives[1] && Object.keys(journey.dives).length >= 2, id);
    assert.equal(deepChecks[id].length, steps.length - 1, id);
    for (const [prompt, ...choices] of deepChecks[id]) {
      assert.ok(prompt && choices.length >= 2 && choices.every(([answer, feedback]) => answer && feedback), id);
    }
    for (const [lesson, [question, connection, href]] of Object.entries(journey.dives)) {
      assert.ok(steps[Number(lesson) - 1], id);
      assert.ok(question && connection, id);
      const target = href.startsWith('#tree/')
        ? ideaTree.has(href.slice('#tree/'.length))
        : href.startsWith('#curriculum/lesson/') && curriculum.lessons.has(href.slice('#curriculum/lesson/'.length));
      assert.ok(target, href);
    }
  }
});

test('deep dives keep a validated return link to their originating path lesson', () => {
  const source = 'path/buddhism/2?tree=ideas/buddhism';
  const [, query] = readingPlace.withPathOrigin('#curriculum/lesson/the-absurd?path=meaning', source).split('?');
  const params = new URLSearchParams(query);
  assert.equal(params.get('path'), 'meaning');
  const origin = readingPlace.fromPath(params);
  assert.equal(origin.href, '#' + source);
  assert.equal(origin.label, 'Back to Buddhism');
  assert.equal(readingPlace.fromPath(new URLSearchParams({ pathFrom: 'path/buddhism/999' })), null);
  assert.equal(readingPlace.fromPath(new URLSearchParams({ pathFrom: 'https://example.com/' })), null);
});

function memoryStorage() {
  const data = new Map();
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value)
  };
}

function completeLesson(progress, id) {
  const lesson = curriculum.lessons.get(id);
  for (const [ability, [, ...options]] of Object.entries(lesson.checks)) {
    const index = options.findIndex(option => option[2] === true);
    assert.equal(progress.answer(id, ability, index).correct, true);
  }
  const review = Object.fromEntries(Object.entries(lesson.review).map(([ability, criteria]) => [
    ability, criteria.map(() => true)
  ]));
  assert.equal(progress.review(id, lesson.model, review), true);
  assert.equal(progress.complete(id), true);
}

test('each published lesson has one module, valid sources, and usable assessments', () => {
  const assigned = curriculumPlan.modules.flatMap(module => module.lessons);
  assert.equal(assigned.length, curriculum.lessons.size);
  assert.equal(new Set(assigned).size, assigned.length);
  for (const module of curriculum.modules.values()) {
    assert.ok(module.level >= 1 && module.level <= 5);
    assert.ok(module.lessons.length >= 2);
    for (const id of module.lessons) {
      const lesson = curriculum.lessons.get(id);
      assert.ok(lesson, id);
      assert.ok(lesson.sections.length >= 3, id);
      assert.ok(lesson.sources.length >= 2, id);
      for (const [source] of lesson.sources) assert.ok(curriculumSources[source], source);
      for (const ability of ['recognition', 'application']) {
        const [prompt, ...options] = lesson.checks[ability];
        assert.ok(prompt && options.length >= 3);
        assert.equal(options.filter(option => option[2] === true).length, 1, id);
        assert.ok(options.every(([text, feedback]) => text && feedback));
      }
      assert.ok(lesson.review.comprehension.length);
      assert.ok(lesson.review.evaluation.length);
      if (module.level === 5) assert.ok(lesson.review.synthesis.length);
      else assert.ok(lesson.argument.premises.length && lesson.objection && lesson.response);
    }
  }
});

test('prerequisites form a directed acyclic graph and precede lessons in every published path', () => {
  const visited = new Set();
  const active = new Set();
  function walk(id) {
    assert.ok(!active.has(id), 'cycle at ' + id);
    if (visited.has(id)) return;
    const lesson = curriculum.lessons.get(id);
    assert.ok(lesson, 'unknown prerequisite ' + id);
    active.add(id);
    lesson.before.forEach(walk);
    active.delete(id);
    visited.add(id);
  }
  for (const id of curriculum.lessons.keys()) walk(id);

  const published = [...curriculum.paths.values()].filter(path => path.capstone);
  assert.equal(published.length, 3);
  assert.equal(curriculum.paths.size, 10);
  for (const path of published) {
    assert.equal(path.modules.length, path.milestones.length);
    const ids = curriculum.sequence(path);
    assert.equal(ids.at(-1), path.capstone);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(curriculum.lessonModules.get(path.capstone).level, 5);
    assert.ok(new Set(curriculum.lessons.get(path.capstone).before.map(id => curriculum.lessonModules.get(id).id)).size > 1);
    for (const [index, id] of ids.entries()) {
      for (const prerequisite of curriculum.lessons.get(id).before) {
        assert.ok(ids.slice(0, index).includes(prerequisite), id + ' requires ' + prerequisite);
      }
    }
  }
});

test('Tree links identify the relation and the roadmap targets published lessons', () => {
  const nodes = ideaGroups.flatMap(group => group.nodes);
  const nodeIds = new Set(nodes.map(node => node.id));
  const types = new Set();
  for (const node of nodes) {
    for (const [id, description, type] of node.links || []) {
      assert.ok(nodeIds.has(id), id);
      assert.ok(description);
      assert.ok(['influence', 'opposition', 'conceptual'].includes(type));
      types.add(type);
    }
  }
  assert.equal(types.size, 3);
  for (const [node, ids] of Object.entries(curriculumPlan.tree)) {
    assert.ok(nodeIds.has(node), node);
    for (const id of ids) assert.ok(curriculum.lessons.has(id), id);
  }
});

test('each idea and historical movement starts a published lesson or a topic introduction', () => {
  for (const [section, groups] of [['ideas', ideaGroups], ['map', philosophyHistory]]) {
    for (const node of groups.flatMap(group => group.nodes)) {
      const { textContent, href } = ideaTree.startLesson(section, node);
      assert.equal(textContent, 'Start lesson');
      const [destination, query] = href.split('?');
      if (destination.startsWith('#curriculum/lesson/')) {
        assert.ok(curriculum.lessons.has(destination.split('/')[2]), node.id);
      } else if (destination.startsWith('#path/')) {
        const [, id, step] = destination.split('/');
        assert.ok(readingPaths.find(item => item.id === id)?.steps[Number(step) - 1], node.id);
      } else {
        assert.ok(destination.startsWith('#tree/') && ideaTree.has(destination.slice('#tree/'.length)), node.id);
      }
      if (query) assert.equal(new URLSearchParams(query).get('tree'), section + '/' + node.id);
    }
  }
});

test('every Tree term has a distinct lesson, practice prompt, and follow-up', () => {
  const { ideaMap, treeTermPrompts, treeTermFurther } = vm.runInContext('({ ideaMap, treeTermPrompts, treeTermFurther })', context);
  const routes = new Set();
  const titles = new Set();
  for (const { id } of ideaMap.ideas()) {
    const topic = ideaMap.entry(id);
    for (const [title, explanation] of topic.concepts) {
      const route = ideaTree.termRoute(topic, title);
      assert.ok(explanation && treeTermPrompts[title]?.trim(), title);
      assert.ok(!routes.has(route), route);
      assert.ok(ideaTree.has(route), route);
      routes.add(route);
      titles.add(title);
      const [label, href] = treeTermFurther[title] || topic.read;
      assert.ok(label, title);
      if (href.startsWith('#curriculum/lesson/')) {
        assert.ok(curriculum.lessons.has(href.split('/')[2]), href);
      } else if (href.startsWith('#path/')) {
        const [, path, step] = href.split('/');
        assert.ok(readingPaths.find(item => item.id === path)?.steps[Number(step) - 1], href);
      } else if (href.startsWith('#read/')) {
        assert.ok(readings.some(reading => reading.id === href.split('/')[1]), href);
      } else {
        assert.equal(new URL(href).protocol, 'https:', href);
      }
    }
  }
  assert.deepEqual(new Set(Object.keys(treeTermPrompts)), titles);
  assert.ok(ideaTree.has('term/composition/mereological-nihilism'));
  assert.ok(!ideaTree.has('term/composition/unknown-term'));
});

test('perspective exercises pair a scenario with a specific philosophical interpretation', () => {
  for (const path of readingPaths) {
    const example = pathPerspectives[path.id];
    assert.ok(example?.scenario && example.prompt && example.heading && example.explanation && example.nextStep, path.id);
  }
  for (const lesson of curriculum.lessons.values()) {
    if (lesson.perspective) assert.ok(pathPerspectives[lesson.perspective], lesson.id);
  }
});

test('the Absurdism case connects both interpretations to their readings', () => {
  const { comparison } = pathPerspectives.absurdism;
  assert.match(comparison.situation, /one season/);
  assert.equal(comparison.views.length, 2);
  assert.equal(comparison.views[0].source[1], '#path/absurdism/2/context');
  assert.equal(comparison.views[1].source[1], '#read/within-your-control');
  assert.ok(comparison.views.every(view => view.reason));
});

test('every guided text has a lesson link, and archive links distinguish exact passages from work matches', () => {
  for (const reading of readings) assert.ok(textLessons.forReading(reading.id).links.length, reading.id);
  const passage = textLessons.forExcerpt(8438, 'Quality is considered as well as quantity.');
  assert.equal(passage.heading, 'Lessons on this work', 'A quote from another author cannot produce an exact match');
  const aristotle = readings.find(reading => reading.id === 'good-life');
  const exact = textLessons.forExcerpt(8438, aristotle.passages[0].text.toUpperCase());
  assert.equal(exact.heading, 'Lessons for this passage');
  assert.equal(exact.links[0].href, '#path/virtue-ethics/1');
  assert.equal(textLessons.forReading('what-makes-it-right').links[0].href, '#tree/doubt');
  assert.equal(textLessons.forExcerpt(8438, 'A passage from an earlier section.').links[0].href, '#path/virtue-ethics/1');
  assert.equal(textLessons.forExcerpt(8103, aristotle.passages[0].text).links.length, 0);
});

test('a lesson can return to the exact text route with its original filters', () => {
  const source = '#excerpt/8438/72?q=flourishing&author=Aristotle';
  const lesson = readingPlace.lessonHref('#path/virtue-ethics/1', source);
  assert.equal(readingPlace.fromText(new URLSearchParams(lesson.split('?')[1])).href, source);
  assert.equal(readingPlace.fromText(new URLSearchParams({ text: 'https://example.org' })), null);
  assert.equal(readingPlace.fromText(new URLSearchParams({ text: 'path/absurdism/1' })), null);
});

test('opening and writing lessons earn no evidence; checks award independent evidence', () => {
  const progress = curriculum.makeProgress(memoryStorage());
  const lesson = curriculum.lessons.get('question-and-argument');
  const id = lesson.id;
  assert.equal(progress.complete(id), false);
  assert.equal(progress.evidence(lesson).length, 0);
  progress.write(id, 'initial', 'Schools should protect attention.');
  progress.draft(id, 'This is my draft.');
  assert.equal(progress.evidence(lesson).length, 0);

  assert.equal(progress.answer(id, 'recognition', -1), null);
  assert.equal(progress.answer(id, 'recognition', 0).correct, false);
  assert.equal(progress.evidence(lesson).length, 0);
  assert.equal(progress.answer(id, 'recognition', 1).correct, true);
  assert.equal(progress.evidence(lesson).join(','), 'recognition');
  assert.equal(progress.answer(id, 'recognition', 2).correct, false);
  assert.equal(progress.evidence(lesson).join(','), 'recognition');
  assert.equal(progress.complete(id), false);
});

test('self-review depends on a nonblank current response and all criteria for an ability', () => {
  const progress = curriculum.makeProgress(memoryStorage());
  const lesson = curriculum.lessons.get('meaning-capstone');
  const id = lesson.id;
  const rubric = { comprehension: [true], evaluation: [false], synthesis: [true, false] };
  assert.equal(progress.review(id, '  ', rubric), false);
  assert.equal(progress.review(id, lesson.model, rubric), true);
  assert.equal(progress.evidence(lesson).join(','), 'comprehension');
  progress.draft(id, lesson.model);
  assert.equal(progress.evidence(lesson).join(','), 'comprehension');
  progress.draft(id, 'A revised argument.');
  assert.equal(progress.evidence(lesson).length, 0);
  completeLesson(progress, id);
  assert.equal(progress.evidence(lesson).join(','), curriculum.abilities.join(','));
});

test('early completion is allowed and does not hide unmet prerequisites from recommendations', () => {
  const storage = memoryStorage();
  const progress = curriculum.makeProgress(storage);
  const path = curriculum.paths.get('freedom');
  const ids = curriculum.sequence(path);
  completeLesson(progress, path.capstone);
  assert.equal(progress.next(ids), 'question-and-argument');
  assert.ok(progress.missing(path.capstone).includes('frankfurt-and-sourcehood'));
  for (const id of ids.slice(0, -1)) {
    assert.equal(progress.next(ids), id);
    completeLesson(progress, id);
  }
  assert.equal(progress.next(ids), null);
  const restored = curriculum.makeProgress(storage);
  assert.equal(restored.next(ids), null);
  assert.equal(restored.missing(path.capstone).length, 0);
  assert.equal(restored.next(curriculum.sequence(curriculum.paths.get('meaning'))), 'felt-and-worthwhile');
});

test('progress and drafts persist across instances without touching reading-path preferences', () => {
  const storage = memoryStorage();
  storage.setItem('philosophy-in-pages-v1', '{"paths":{"stoicism":{"completedSteps":4}}}');
  const progress = curriculum.makeProgress(storage);
  completeLesson(progress, 'deduction');
  progress.write('deduction', 'initial', 'A first response.');
  progress.write('deduction', 'revisit', 'A second response.');
  const restored = curriculum.makeProgress(storage);
  assert.equal(restored.complete('deduction'), true);
  assert.equal(restored.read('deduction', 'initial'), 'A first response.');
  assert.equal(restored.read('deduction', 'revisit'), 'A second response.');
  assert.equal(storage.getItem('philosophy-in-pages-v1'), '{"paths":{"stoicism":{"completedSteps":4}}}');
});

test('when storage is blocked, feedback and recommendations still work for this session', () => {
  const storage = {
    getItem() { throw new Error('Blocked'); },
    setItem() { throw new Error('Blocked'); }
  };
  const progress = curriculum.makeProgress(storage);
  assert.equal(progress.write('deduction', 'initial', 'Session draft'), false);
  assert.equal(progress.read('deduction', 'initial'), 'Session draft');
  assert.equal(progress.answer('deduction', 'recognition', 0).saved, false);
  assert.equal(progress.evidence(curriculum.lessons.get('deduction')).join(','), 'recognition');
});

test('all 64 guided lessons have a contextual bridge into a real lesson', () => {
  const { conceptNetwork, pathBridges, conceptPairs } = vm.runInContext('({ conceptNetwork, pathBridges, conceptPairs })', context);
  for (const { id, steps } of readingPaths) {
    assert.equal(pathBridges[id].length, steps.length);
    steps.forEach((_, index) => {
      const source = 'path/' + id + '/' + (index + 1);
      const [[target, type, reason]] = [pathBridges[id][index]];
      assert.ok(conceptNetwork.describe(target), target);
      assert.ok(conceptNetwork.labels[type] && reason.length > 40, source);
      assert.ok(conceptNetwork.related(source).some(edge => edge.to === target), source);
    });
  }
  for (const [from, to, type, reason] of conceptPairs) {
    assert.ok(conceptNetwork.describe(from), from);
    assert.ok(conceptNetwork.describe(to), to);
    assert.ok(conceptNetwork.labels[type] && reason, from);
  }
});

test('exploration links retain their original path and support multi-hop return', () => {
  const network = vm.runInContext('conceptNetwork', context);
  const start = '#path/buddhism/2?tree=ideas/buddhism';
  const first = network.follow('#tree/term/composition/mereological-nihilism', start);
  const second = network.follow('#tree/term/emptiness/emptiness', first);
  const third = network.follow('#tree/term/buddhism/nonself', second);
  assert.deepEqual(Array.from(network.parseTrail(first)), [start.slice(1)]);
  const params = new URLSearchParams(third.split('?')[1]);
  assert.equal(params.get('pathFrom'), start.slice(1));
  assert.equal(network.parseTrail(third).length, 3);
  const back = network.follow('#tree/term/composition/mereological-nihilism', third);
  assert.equal(back, first);
  assert.deepEqual(Array.from(network.parseTrail('#tree/term/buddhism/nonself?trail=' +
    encodeURIComponent(JSON.stringify(['https://example.com', 'tree/term/unknown/no', 'path/buddhism/2'])))), ['path/buddhism/2']);
});

test('expanded Tree contains unique terms with worked answers and exact search destinations', () => {
  const { ideaMap, treeExpansion, treeTermResponses, conceptNetwork } = vm.runInContext('({ ideaMap, treeExpansion, treeTermResponses, conceptNetwork })', context);
  assert.equal(treeExpansion.length, 12);
  const results = ideaMap.searchEntries();
  assert.equal(results.length, new Set(results.map(item => item.href)).size);
  for (const [branch, id, , , , , , , , terms] of treeExpansion) {
    assert.equal(ideaMap.entry(id).group.id, branch);
    for (const [title] of terms) {
      const entry = results.find(item => item.title === title);
      assert.ok(entry && conceptNetwork.describe(entry.href), title);
      assert.ok(treeTermResponses[title], title);
    }
  }
  assert.ok(results.some(item => item.title === 'Mereological nihilism' && item.href === '#tree/term/composition/mereological-nihilism'));
});

test('Tree relationships reflect lesson bridges and exploration stays separate from mastery', () => {
  const network = vm.runInContext('conceptNetwork', context);
  const ideas = vm.runInContext('ideaMap', context);
  for (const { id } of ideas.ideas()) {
    for (const [target, reason, type] of network.topicLinks(id)) {
      assert.ok(ideas.has(target) && network.labels[type] && reason, id);
    }
  }
  assert.ok(network.topicLinks('buddhism').some(([id]) => id === 'composition'));
  context.localStorage = memoryStorage();
  const href = '#tree/term/composition/mereological-nihilism';
  network.visit(href);
  assert.ok(network.exploredLesson(href));
  assert.ok(network.exploredTopic('composition'));
  const saved = JSON.parse(context.localStorage.getItem('grove-explored-concepts-v1'));
  assert.ok(saved.includes('topic:composition') && saved.includes(href.slice(1)));
  assert.equal(curriculum.makeProgress(context.localStorage).evidence(curriculum.lessons.get('the-absurd')).length, 0);
});


test('question shelves and every core reading have authored, published destinations', () => {
  const { explorationQuestions, discoveryQuestions, discoveryReadingLinks, conceptNetwork, discovery } = vm.runInContext(
    '({ explorationQuestions, discoveryQuestions, discoveryReadingLinks, conceptNetwork, discovery })', context);
  assert.equal(new Set(explorationQuestions.map(q => q.id)).size, explorationQuestions.length);
  assert.equal(discovery.orderedQuestions([]).length, explorationQuestions.length);
  for (const question of explorationQuestions) {
    assert.equal(question.routes.length, 2, question.id);
    assert.ok(question.setup && question.intro && discoveryQuestions[question.id].length >= 2);
    for (const [label, reason, route] of question.routes) {
      assert.ok(label && reason && conceptNetwork.describe(route), route);
      assert.ok(discovery.sourceLabel(route));
    }
    for (const [route, reason] of discoveryQuestions[question.id]) {
      assert.ok(conceptNetwork.describe(route) && reason, route);
    }
  }
  for (const reading of readings) {
    const rows = discoveryReadingLinks[reading.id];
    assert.equal(rows.length, 3, reading.id);
    assert.ok(rows.some(([route]) => route.startsWith('questions/ask/')));
    assert.ok(rows.some(([route]) => /^(tree\/term|curriculum\/lesson)\//.test(route)));
    for (const [route, reason] of rows) assert.ok(conceptNetwork.describe(route) && reason, route);
    const id = Number(reading.source.match(/gutenberg\.org\/(?:ebooks|files|cache\/epub)\/(\d+)/)[1]);
    assert.ok(discovery.workReadings(id).some(item => item.id === reading.id));
  }
});

test('a reading-to-question-to-deep-idea trail preserves return navigation', () => {
  const { conceptNetwork } = vm.runInContext('({ conceptNetwork })', context);
  const question = conceptNetwork.follow('#questions/ask/control', '#read/within-your-control');
  const deep = conceptNetwork.follow('#tree/term/compatibilism/reasons-responsiveness', question);
  assert.deepEqual(Array.from(conceptNetwork.parseTrail(deep)), ['read/within-your-control', 'questions/ask/control']);
  const back = conceptNetwork.follow('#read/within-your-control', deep);
  assert.equal(back, '#read/within-your-control');
  assert.equal(conceptNetwork.parseTrail(back).length, 0);
});

test('reading trail records distinct valid pages, prioritizes new questions and can be cleared', () => {
  const { discovery } = vm.runInContext('({ discovery })', context);
  context.localStorage = memoryStorage();
  discovery.clear();
  assert.equal(discovery.orderedQuestions()[0].id, 'personal-identity');
  discovery.visit('#questions/ask/personal-identity');
  discovery.visit('#read/within-your-control?from=control');
  discovery.visit('#questions/ask/personal-identity?trail=[]');
  discovery.visit('#library?q=private+search');
  discovery.visit('#tree/term/not-a-topic/nope');
  assert.deepEqual(Array.from(discovery.entries()), ['questions/ask/personal-identity', 'read/within-your-control']);
  assert.equal(discovery.orderedQuestions()[0].id, 'free-choice');
  assert.deepEqual(JSON.parse(context.localStorage.getItem('grove-discovery-history-v1')), Array.from(discovery.entries()));
  discovery.clear();
  assert.equal(discovery.entries().length, 0);
  assert.equal(context.localStorage.getItem('grove-discovery-history-v1'), '[]');
});
