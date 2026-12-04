'use strict';

const ideaTree = (() => {
  const forks = new Map();
  for (const branch of treeBranches) {
    for (const fork of branch.forks) forks.set(fork.id, { branch, fork });
  }

  const stages = ['Start here', 'Key idea', 'Compare thinkers', 'Harder case', 'Revisit your answer'];

  function stepHref(fork, step = 1) {
    return '#tree/' + fork.id + (step === 1 ? '' : '/' + step);
  }

  function matchStep(route) {
    const match = /^([a-z-]+)(?:\/([2-5]))?$/.exec(route);
    const entry = match && forks.get(match[1]);
    return entry ? { ...entry, step: Number(match[2] || 1) } : null;
  }

  function list(label, className) {
    const element = pathElement('ul', '', className);
    element.setAttribute('aria-label', label);
    return element;
  }

  function readingTitle(href) {
    const [kind, id, lesson] = href.slice(1).split('/');
    if (kind === 'read') return readings.find(item => item.id === id).work;
    return readingPaths.find(item => item.id === id).steps[Number(lesson) - 1].title;
  }

  function stepNavigation(fork, step) {
    const nav = pathElement('nav', '', 'tree-stage-nav');
    nav.setAttribute('aria-label', 'Steps for ' + fork.title);
    const order = pathElement('ol');
    for (const [index, label] of stages.entries()) {
      const number = index + 1;
      const item = pathElement('li');
      const link = pathLink('', stepHref(fork, number), 'tree-stage-link');
      link.append(pathElement('span', String(number), 'tree-stage-number'), pathElement('span', label));
      if (step === number) link.setAttribute('aria-current', 'step');
      item.append(link);
      order.append(item);
    }
    nav.append(order);
    return nav;
  }

  function readingLink(voice, fork, step) {
    const origin = stepHref(fork, step).slice('#tree/'.length);
    return pathLink('Read ' + readingTitle(voice.href), voice.href + '?tree=' + origin, 'tree-source');
  }

  function compareThinkers(fork) {
    const positions = list('Two readings of the problem', 'tree-positions');
    for (const voice of fork.voices) {
      const item = pathElement('li', '', 'tree-position');
      const body = pathElement('section', '', 'tree-voice');
      const name = pathElement('h2', voice.name);
      const claim = pathElement('h3', voice.claim);
      const read = readingLink(voice, fork, 3);
      const close = pathElement('div', '', 'tree-close');
      close.append(pathElement('strong', 'As you read'), pathElement('p', voice.look), read);
      body.append(name, claim, pathElement('p', voice.argument), close);
      item.append(body);
      positions.append(item);
    }
    return positions;
  }

  function promptBox(title, prompt) {
    const box = pathElement('section', '', 'tree-test');
    box.append(pathElement('h2', title), pathElement('p', prompt));
    return box;
  }

  function lessonContent(fork, step) {
    const lesson = treeLessons[fork.id];
    const content = pathElement('section', '', 'tree-lesson');
    if (step === 1) {
      content.append(pathElement('p', fork.scene, 'tree-scene'), promptBox('Your first instinct', lesson.start));
    } else if (step === 2) {
      const { title, paragraphs, prompt } = lesson.concept;
      content.append(pathElement('h2', title), ...paragraphs.map(paragraph => pathElement('p', paragraph)),
        promptBox('Try the distinction', prompt));
    } else if (step === 3) {
      content.classList.add('tree-comparison');
      content.append(pathElement('p', fork.scene, 'tree-scene'), compareThinkers(fork));
    } else if (step === 4) {
      const { title, explanation, check } = lesson.pressure;
      const reveal = pathElement('details', '', 'tree-check');
      reveal.append(pathElement('summary', 'Compare your reasoning'), pathElement('p', check));
      content.append(pathElement('h2', title), pathElement('p', explanation),
        promptBox('Test both views', fork.test), reveal);
    } else {
      const { title, explanation, prompt, connection, next } = lesson.finish;
      const related = forks.get(next).fork;
      const readingsList = list('Readings to revisit', 'tree-review-links');
      for (const voice of fork.voices) {
        const item = pathElement('li');
        item.append(readingLink(voice, fork, 5));
        readingsList.append(item);
      }
      const onward = pathElement('section', '', 'tree-related');
      onward.append(pathElement('h2', 'Follow another branch'), pathElement('p', connection),
        pathLink(related.title, stepHref(related)));
      content.append(pathElement('h2', title), pathElement('p', explanation),
        readingsList, promptBox('Reconsider your first answer', prompt), onward);
    }
    return content;
  }

  function detail({ branch, fork, step }) {
    const article = pathElement('article', '', 'tree-detail');
    article.dataset.tone = branch.tone;
    const trail = pathElement('nav', '', 'tree-trail');
    trail.setAttribute('aria-label', 'Place in The Tree');
    trail.append(pathLink('The Tree', '#tree'), pathElement('span', branch.title));
    const heading = pathElement('h1', fork.title);
    const header = pathElement('header', '', 'tree-problem');
    header.append(heading);

    const controls = pathElement('nav', '', 'tree-more');
    controls.setAttribute('aria-label', 'Previous and next steps');
    if (step > 1) controls.append(pathLink('Previous: ' + stages[step - 2], stepHref(fork, step - 1)));
    if (step < stages.length) {
      controls.append(pathLink('Next: ' + stages[step], stepHref(fork, step + 1), 'primary'));
    } else {
      controls.append(pathLink('Back to The Tree', '#tree', 'primary'));
    }

    article.append(trail, header, stepNavigation(fork, step), lessonContent(fork, step), controls);
    get('tree').replaceChildren(article);
    return heading;
  }

  return {
    has: route => Boolean(matchStep(route))
      || (route?.startsWith('map/') && historyMap.has(route.slice(4)))
      || (route?.startsWith('ideas/') && ideaMap.has(route.slice(6))),
    render(hash) {
      const route = hash.slice('tree/'.length);
      if (route === 'roadmap') return curriculumView.renderRoadmap();
      const match = matchStep(route);
      if (match) return detail(match);
      if (route === 'history' || route.startsWith('map/')) {
        const heading = historyMap.render(route.slice(4));
        const header = get('tree').querySelector('.history-masthead');
        header.append(pathLink('Back to The Tree', '#tree', 'text-link'));
        return heading;
      }
      return ideaMap.render(route.startsWith('ideas/') ? route.slice(6) : null);
    }
  };
})();
