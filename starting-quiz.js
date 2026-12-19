'use strict';

const startingQuiz = (() => {
  const questions = [
    { title: 'What would you most like to explore?', options: [
      ['Meaning in a world without clear answers', { absurdism: 3, existentialism: 2 }],
      ['How to respond to suffering and uncertainty', { buddhism: 3, stoicism: 2, daoism: 1 }],
      ['How to make good moral decisions', { utilitarianism: 3, 'virtue-ethics': 2 }],
      ['How our relationships shape a good life', { confucianism: 3, 'virtue-ethics': 2 }]
    ] },
    { title: 'A plan you care about falls apart. Which question interests you most?', options: [
      ['Which judgments and actions are still up to me?', { stoicism: 3 }],
      ['Is my attachment to this outcome making things harder?', { buddhism: 3 }],
      ['Could I work with the situation instead of forcing it?', { daoism: 3 }],
      ['What will I choose to care about now?', { existentialism: 3, absurdism: 1 }]
    ] },
    { title: 'When judging an action, what do you want to examine first?', options: [
      ['Its effects on everyone’s well-being', { utilitarianism: 3 }],
      ['The character and practical judgment behind it', { 'virtue-ethics': 3, stoicism: 1 }],
      ['The responsibilities within our relationships', { confucianism: 3 }],
      ['Whether we take responsibility for choosing it', { existentialism: 3 }]
    ] },
    { title: 'Which question about meaning would you follow further?', options: [
      ['Can life be worth living without an ultimate explanation?', { absurdism: 3 }],
      ['How do my choices give my life direction?', { existentialism: 3 }],
      ['What does it take for a human life to flourish?', { 'virtue-ethics': 3, confucianism: 1 }],
      ['How does wanting things to stay the same affect us?', { buddhism: 3, daoism: 1 }]
    ] },
    { title: 'Which disagreement would you most like to investigate?', options: [
      ['Can virtue be enough for a good life, even in bad circumstances?', { stoicism: 3, 'virtue-ethics': 1 }],
      ['Should helping the many take priority over an obligation to one person?', { utilitarianism: 3, confucianism: 2 }],
      ['Can acting with less force sometimes accomplish more?', { daoism: 3 }],
      ['Can we live fully while leaving the question of ultimate meaning open?', { absurdism: 3, existentialism: 1 }]
    ] }
  ];
  const reasons = {
    absurdism: 'Your answers point toward questions about living and caring when ultimate meaning remains unresolved. Camus’s account of the Absurd gives you an argument to examine.',
    existentialism: 'Your answers emphasize choice and taking responsibility for a life. Explore how existentialist thinkers connect freedom, circumstances, and commitment.',
    stoicism: 'Your answers emphasize judgment and action under difficult circumstances. Explore the Stoic argument that virtue matters more than outcomes outside our control.',
    buddhism: 'Your answers point toward suffering, attachment, and change. Explore how Buddhist arguments connect these ideas and what their proposed response involves.',
    daoism: 'Your answers suggest an interest in adapting to circumstances and questioning forceful action. Explore how Daoist texts develop the idea of acting without forcing.',
    confucianism: 'Your answers emphasize relationships and responsibility. Explore how Confucian thinkers connect ethical cultivation, ritual, and care for others.',
    utilitarianism: 'Your answers emphasize the effects of decisions on well-being. Explore the case for judging actions by their consequences, including objections about rights and fairness.',
    'virtue-ethics': 'Your answers emphasize character and a flourishing life. Explore why virtue ethicists put practical wisdom at the center of ethical decisions.'
  };

  function rank(answers) {
    const scores = Object.fromEntries(Object.keys(reasons).map(id => [id, 0]));
    answers.forEach((answer, index) => {
      const option = questions[index]?.options[answer];
      if (option) for (const [id, weight] of Object.entries(option[1])) scores[id] += weight;
    });
    return Object.keys(scores).sort((a, b) => scores[b] - scores[a]
      || (questions[0].options[answers[0]]?.[1][b] || 0) - (questions[0].options[answers[0]]?.[1][a] || 0)
      || a.localeCompare(b));
  }

  function mount(host) {
    const answers = [];
    let index = 0;
    const unique = host.id;
    const el = pathElement;
    const details = el('details', '', 'starting-quiz');
    details.append(el('summary', 'Find your starting philosophy'));
    const body = el('div', '', 'starting-quiz-body');
    details.append(body);
    host.append(details);
    function draw(focus = false) {
      body.replaceChildren();
      const heading = el('h3', index === questions.length ? 'Your starting point' : questions[index].title);
      heading.tabIndex = -1;
      if (index === questions.length) {
        const [best, ...others] = rank(answers);
        const path = readingPaths.find(path => path.id === best);
        body.append(heading, el('h4', 'Start with ' + path.title), el('p', reasons[best]),
          el('p', 'This suggests a place to start based on your interests. Your views can change as you read.'),
          pathLink('Begin ' + path.title, pathHref(path, 0), 'btn'), el('h4', 'You might also explore'));
        const alternatives = el('ul', '', 'starting-quiz-alternatives');
        for (const id of others.slice(0, 2)) {
          const other = readingPaths.find(path => path.id === id);
          const item = el('li');
          item.append(pathLink(other.title, pathHref(other, 0), 'lk'), el('p', reasons[id]));
          alternatives.append(item);
        }
        const restart = el('button', 'Retake quiz', 'btn-ghost');
        restart.type = 'button';
        restart.addEventListener('click', () => { answers.length = 0; index = 0; draw(true); });
        body.append(alternatives, restart);
      } else {
        body.append(el('p', 'Question ' + (index + 1) + ' of ' + questions.length + ' · No right or wrong answers', 'starting-quiz-progress'), heading);
        if (index === 0) body.append(el('p', 'Five quick choices, about a minute. Pick what you would like to investigate.'));
        const form = el('form');
        const group = el('fieldset');
        const legend = el('legend', 'Choose one answer');
        group.append(legend);
        questions[index].options.forEach(([text], option) => {
          const label = el('label', '', 'starting-quiz-choice');
          const input = el('input');
          input.type = 'radio';
          input.name = unique + '-answer';
          input.value = option;
          input.required = true;
          input.checked = answers[index] === option;
          label.append(input, el('span', text));
          group.append(label);
        });
        const controls = el('div', '', 'starting-quiz-controls');
        if (index > 0) {
          const back = el('button', 'Back', 'btn-ghost');
          back.type = 'button';
          back.addEventListener('click', () => { index--; draw(true); });
          controls.append(back);
        }
        const next = el('button', index === questions.length - 1 ? 'Find my starting point' : 'Continue', 'btn');
        next.type = 'submit';
        controls.append(next);
        form.append(group, controls);
        form.addEventListener('submit', event => {
          event.preventDefault();
          const selected = form.querySelector('input:checked');
          if (!selected) return;
          answers[index] = Number(selected.value);
          index++;
          draw(true);
        });
        body.append(form);
      }
      body.append(pathLink('Choose a philosophy yourself', '#paths', 'lk'));
      if (focus) heading.focus();
    }
    draw();
  }
  return { questions, rank, mount };
})();

document.querySelectorAll('[data-starting-quiz]').forEach(startingQuiz.mount);
