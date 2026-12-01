'use strict';

const explorationQuestions = [
  {
    id: 'meaning',
    title: 'What makes life meaningful?',
    intro: 'Explore what makes a life worth living, even when there is no obvious purpose to follow.',
    setup: 'Imagine two people who spend the same evenings helping a friend. One sees this as part of a larger purpose. The other doubts there is any larger purpose, but cares deeply about the friend. What difference does that disagreement make to how meaningful their lives are?',
    routes: [
      ['Start with Socrates', 'Ask whether examining your reasons and commitments is itself a way to live well.', '#read/examined-life'],
      ['Try the absurdist answer', 'Consider whether a friendship can matter while the question of ultimate meaning stays open.', '#path/absurdism/1']
    ]
  },
  {
    id: 'fairness',
    title: 'What makes a rule fair?',
    intro: 'Compare rules everyone can follow with rules that account for unequal starting points.',
    setup: 'A school gives everyone the same hour to ask a teacher for help. Some students can stay late, and others have to catch the only bus home. In what sense is the rule equal? What would have to change for that equality to matter in practice?',
    routes: [
      ['Test the rule with Kant', 'Ask whether everyone could act on the principle behind a decision.', '#read/kant-universal-rule'],
      ['Question the starting point with Wollstonecraft', 'Look at how unequal access to education can produce the differences people later use to defend it.', '#read/wollstonecraft-equal-education']
    ]
  },
  {
    id: 'control',
    title: 'What can I actually control?',
    intro: 'Separate what you can decide from outcomes you can only influence.',
    setup: 'You prepare carefully for an interview and still get turned down. How should you assess the effort you put in? Decide which parts of the result tell you something useful and which depend on someone else’s judgment.',
    routes: [
      ['Separate action from outcome with Epictetus', 'Identify what depends on your judgment and how to direct effort toward it.', '#path/stoicism/1'],
      ['Consider acting with less force', 'Explore the Daoist idea that the conditions can do some of the work if you notice how they already move.', '#path/daoism/2']
    ]
  },
  {
    id: 'certainty',
    title: 'How can I know I’m right?',
    intro: 'Examine your evidence and consider what would change your mind.',
    setup: 'Two friends remember the same conversation differently, and both are certain. If it matters which account is true, what could you check? Suppose there is no recording. How confident should either person be now?',
    routes: [
      ['Start with Descartes’s method of doubt', 'See what is left when you question the reliability of even your most familiar beliefs.', '#read/what-can-i-know'],
      ['Examine your first impression', 'Practice distinguishing an immediate impression from the judgment you choose to accept.', '#path/stoicism/2']
    ]
  },
  {
    id: 'good-life',
    title: 'What does it mean to live well?',
    intro: 'Compare pleasure, character, relationships, and the habits that shape them.',
    setup: 'Imagine a year full of enjoyable afternoons and another full of demanding work you are proud of. What would you want to know before deciding which year went better? Think about relationships, health, and what each year made possible afterward.',
    routes: [
      ['Explore flourishing with Aristotle', 'Look at the activities and relationships that make a life go well over time.', '#path/virtue-ethics/1'],
      ['Ask what kind of happiness matters with Mill', 'Compare kinds of enjoyment as well as their duration or intensity.', '#path/utilitarianism/2']
    ]
  },
  {
    id: 'free-choice',
    title: 'What makes a choice free?',
    intro: 'Ask how upbringing, pressure, and real opportunities affect responsibility.',
    setup: 'Two students choose to skip a club meeting. One wants to relax. The other has to look after a sibling. Both could physically attend, but the cost of doing so is very different. What does that difference tell you about their freedom?',
    routes: [
      ['Examine causes with Hume', 'Consider whether a choice can be caused and still express what someone wants.', '#read/choices-and-causes'],
      ['Look at real alternatives with Beauvoir', 'Ask which options a person can actually take and who has the power to expand them.', '#path/existentialism/4']
    ]
  }
];

const explorationPuzzles = [
  {
    id: 'weather-points',
    title: 'Can you beat 28 points?',
    kind: 'Decision theory · Type a number',
    intro: 'Calculate the average score of a plan that depends on the weather.',
    scenario: 'An outdoor competition gives your team 44 points on a dry day and 4 points on a rainy day. The chance of rain is 30%. An indoor competition guarantees 28 points.',
    prompt: 'How many points does the outdoor competition yield on average?',
    response: {
      number: 32,
      unit: 'points',
      hint: 'Rain gets 30% of the weight. What percentage is left for dry weather? Multiply each score by its probability, then add.'
    },
    takeaway: 'The dry-day contribution is 0.70 × 44 = 30.8. The rainy-day contribution is 0.30 × 4 = 1.2. Together they give 32 points on average, four more than the indoor option.',
    variation: 'Suppose you need at least 25 points to qualify. Which plan gives you a better chance of qualifying?',
    source: ['Decision Theory', 'decision-theory'],
    related: ['certainty', 'How can I know I’m right?']
  },
  {
    id: 'break-even',
    title: 'How likely does success have to be?',
    kind: 'Decision theory · Type a number',
    intro: 'Work backward to find the probability that makes two options equal.',
    scenario: 'One plan guarantees 30 points. Another earns 75 points if it succeeds and zero if it fails. Your goal is to maximize average points over many attempts.',
    prompt: 'At what percentage chance of success do the plans have the same average score?',
    response: {
      number: 40,
      unit: '%',
      hint: 'Multiply 75 by the probability of success to get the average score. What probability makes that product equal 30? Convert the result to a percentage.'
    },
    takeaway: 'Set 75 × p equal to 30. Dividing gives p = 0.4, or 40%. At a higher success rate the uncertain plan earns more on average.',
    variation: 'Now an unsuccessful attempt earns 15 points. Would the break-even success rate go up or down? Try working out the new percentage.',
    source: ['Decision Theory', 'decision-theory'],
    related: ['certainty', 'How can I know I’m right?']
  },
  {
    id: 'promise-to-a-friend',
    title: 'Should you break a promise to keep someone safe?',
    kind: 'Ethics · Write your reasoning',
    intro: 'Decide whether a promise of secrecy can have an exception.',
    scenario: 'You promised to keep a friend’s plans private. Later they tell you they intend to try a dangerous stunt, and you know a trusted coach could intervene. Your friend insists the promise still applies.',
    prompt: 'What would you do? Explain why the risk does or does not justify an exception to the promise.',
    response: {
      example: 'I would ask my friend to speak to the coach with me. If the danger were serious and imminent and they refused, I would tell the coach only what was needed to prevent it.'
    },
    takeaway: 'A strong argument takes the promise seriously, explains how grave and likely the harm is, and asks whether a narrower step could protect your friend while preserving more of their privacy.',
    variation: 'Suppose the risk is minor and there is time to talk it through. Where would you draw the line for involving someone else?',
    source: ['Promises', 'promises'],
    related: ['fairness', 'What makes a rule fair?']
  },
  {
    id: 'captain-selection',
    title: 'Can you design a fair tryout?',
    kind: 'Ethics · Write your reasoning',
    intro: 'Write a selection rule before you know which candidate you will be.',
    scenario: 'Three candidates want to lead a school team. One has years of experience. One learns quickly but joined recently. One has a part-time job and cannot attend every optional practice. The team needs a captain who can run required sessions and support newer members.',
    prompt: 'Write a rule for choosing the captain. Name one trade-off your rule makes and who could lose out under it.',
    response: {
      example: 'Ask each candidate to lead a short practice at a time they can attend. Score how clearly they teach, respond to disagreement, and plan for the required sessions. Optional attendance would count only when it demonstrates a skill the captain actually needs.'
    },
    takeaway: 'Look for two things in your rule. Each criterion should connect to the role, and each candidate should have a reasonable chance to show they meet it. A short tryout can reduce an access barrier while missing evidence about reliability over time.',
    variation: 'Suppose the captain must attend one late session every week. How would you check availability fairly, and could the team change the schedule?',
    source: ['Original Position', 'original-position'],
    related: ['fairness', 'What makes a rule fair?']
  },
  {
    id: 'sure-thing',
    title: 'Would you take the sure thing?',
    kind: 'Decision theory',
    intro: 'Compare a guaranteed payout with a gamble. Then see what changes when you need the money.',
    scenario: 'Take $40 for sure, or flip a fair coin for $100 on heads and $0 on tails.',
    prompt: 'Which option has the higher average payout over many plays?',
    choices: [
      { label: 'Take the guaranteed $40', note: 'The guaranteed option averages $40. The coin toss averages $50, so it pays more on average.' },
      { label: 'Flip the coin', note: 'The gamble averages $50: half the time it pays $100 and half the time it pays $0. The guaranteed option averages $40.' }
    ],
    takeaway: 'Expected value weights each outcome by its probability. It tells you the average payout, which is one way to compare choices.',
    variation: 'Now suppose you get one play and need $35 tonight. The sure option covers it. The gamble has a 50% chance of leaving you short. Would you still choose the highest average payout?',
    source: ['Decision Theory', 'decision-theory'],
    related: ['good-life', 'What does it mean to live well?']
  },
  {
    id: 'cooperate',
    title: 'Would you cooperate?',
    kind: 'Decision theory',
    intro: 'Work through a one-round Prisoner’s Dilemma and work out why private incentives can hurt both players.',
    scenario: 'Two players choose privately and at the same time. Each wants to maximize their own points, and there will be no second round. The table shows your points first.',
    prompt: 'Which move gives you more points for either move the other player could make?',
    matrix: [
      ['Your move', 'They cooperate', 'They defect'],
      ['Cooperate', '3, 3', '0, 5'],
      ['Defect', '5, 0', '1, 1']
    ],
    choices: [
      { label: 'Cooperate', note: 'Mutual cooperation gives both of you 3 points. Given the other player’s move, though, you would get more points by defecting: 5 instead of 3, or 1 instead of 0.' },
      { label: 'Defect', note: 'If they cooperate, defecting gets you 5 instead of 3. If they defect, it gets you 1 instead of 0. That makes defection a dominant move under these rules.' }
    ],
    takeaway: 'Both players following that incentive get 1 point each, even though both could have gotten 3 by cooperating. The tension is between the individually better move and the jointly better outcome.',
    variation: 'Suppose you play many rounds with the same person and can see their previous moves. How might the chance of future cooperation change what makes sense today?',
    source: ['Prisoner’s Dilemma', 'prisoner-dilemma'],
    related: ['fairness', 'What makes a rule fair?']
  },
  {
    id: 'trolley',
    title: 'Would you pull the lever?',
    kind: 'Ethics',
    intro: 'Decide whether saving more lives justifies redirecting a threat onto someone else.',
    scenario: 'A runaway trolley is heading toward five people. You can pull a lever to divert it onto a side track, where it will kill one person. Assume these are the only options and the outcomes are certain.',
    prompt: 'What would you do?',
    choices: [
      { label: 'Pull the lever', note: 'Saving five people at the cost of one gives you a strong reason to act. Someone who disagrees might ask what gives you the right to redirect a lethal threat onto someone it would otherwise spare.' },
      { label: 'Leave the lever alone', note: 'You may think you have a duty against redirecting a lethal threat onto an uninvolved person. Someone who disagrees might ask why that duty outweighs your only opportunity to save five lives.' }
    ],
    takeaway: 'The dilemma tests how much weight you give to the number of lives saved and to your role in bringing about harm. Philosophers disagree about how those reasons should be balanced.',
    variation: 'Imagine the same numbers, but the only way to stop the trolley is to push someone in front of it. If your answer changes, explain what changed morally. The numbers are the same.',
    source: ['Doing vs. Allowing Harm', 'doing-allowing'],
    related: ['good-life', 'What does it mean to live well?']
  },
  {
    id: 'unknown-seat',
    title: 'Which rule would you choose before knowing your seat?',
    kind: 'Ethics',
    intro: 'Choose how a school should allocate its budget before finding out what your own situation is.',
    scenario: 'A school can fund one program. A late bus would give a small group of students their only way home after tutoring. A study room would help many students who already have a way home. You have to choose before knowing which group you will be in.',
    prompt: 'Which program would you choose under those conditions?',
    choices: [
      { label: 'Fund the late bus', note: 'You’re giving priority to those who currently have no access. Ask how large and lasting that improvement is and whether the room would meet a serious unmet need for other students.' },
      { label: 'Fund the study room', note: 'You’re emphasizing the benefit spread across more students. Ask whether the size of that benefit justifies leaving some people completely unable to attend tutoring.' }
    ],
    takeaway: 'Rawls’s veil of ignorance asks us to choose principles while deprived of information about our own social position. This school scenario borrows that idea to test what you would choose without knowing which option helps you.',
    variation: 'Suppose the study room is the only quiet place available to many students, while a community group can give most of the bus riders a ride. Which facts matter most now?',
    source: ['Original Position', 'original-position'],
    related: ['fairness', 'What makes a rule fair?']
  }
];

function questionIndex(list, items, routeName) {
  const entries = items.map((item) => {
    const entry = pathElement('li');
    const link = pathLink('', '#questions/' + routeName + '/' + item.id, 'question-entry');
    const title = pathElement('h3', item.title);
    title.id = 'question-entry-' + item.id;
    link.setAttribute('aria-labelledby', title.id);
    const description = pathElement('div');
    const intro = pathElement('p', item.intro);
    description.append(title, intro);
    if (item.kind) description.append(pathElement('p', item.kind, 'question-kind'));
    link.append(description, icon('arrow-right'));
    entry.append(link);
    return entry;
  });
  list.replaceChildren(...entries);
}

function renderQuestion(question) {
  const prompt = pathElement('p', question.setup, 'question-scenario');
  const heading = pathElement('h2', 'Two places to start');
  const links = pathElement('ul', '', 'question-list question-reading-list');
  for (const [label, explanation, href] of question.routes) {
    const entry = pathElement('li');
    const destination = href + '?from=' + question.id;
    const link = pathLink(label, destination, 'read-link');
    link.append(icon('arrow-right'));
    entry.append(link, pathElement('p', explanation));
    links.append(entry);
  }
  return [prompt, heading, links];
}

function puzzleTable(rows) {
  const table = pathElement('table');
  const caption = pathElement('caption', 'Points for you and the other player');
  const header = table.createTHead().insertRow();
  for (const label of rows[0]) {
    const cell = pathElement('th', label);
    cell.scope = 'col';
    header.append(cell);
  }
  const body = table.createTBody();
  for (const [label, ...scores] of rows.slice(1)) {
    const row = body.insertRow();
    const cell = pathElement('th', label);
    cell.scope = 'row';
    row.append(cell, ...scores.map((score) => pathElement('td', score)));
  }
  table.prepend(caption);
  return table;
}

function puzzleWrittenInput(puzzle, fieldset) {
  const numeric = Number.isFinite(puzzle.response.number);
  const input = pathElement(numeric ? 'input' : 'textarea');
  input.id = 'puzzle-response';
  input.required = true;
  if (numeric) {
    input.type = 'number';
    input.step = 'any';
  } else {
    input.rows = 4;
    input.maxLength = 1200;
  }
  const label = pathElement('label', numeric ? 'Your answer (' + puzzle.response.unit + ')' : 'Your reasoning');
  label.htmlFor = input.id;
  const wrapper = pathElement('div', '', 'puzzle-written');
  wrapper.append(label, input);
  if (!numeric) {
    const note = pathElement('p', 'Your submitted response is saved on this device and syncs when you are signed in. Compare it with a sample argument after submitting.');
    note.id = 'puzzle-response-note';
    input.setAttribute('aria-describedby', note.id);
    wrapper.append(note);
  }
  fieldset.append(wrapper);
  return input;
}

function puzzleFeedback(feedback, puzzle, choice, written) {
  const response = puzzle.response;
  if (Number.isFinite(response?.number) && Math.abs(written.valueAsNumber - response.number) > 1e-9) {
    const heading = pathElement('h2', 'Try again');
    const solution = pathElement('details', '', 'path-answer');
    solution.append(pathElement('summary', 'Show the worked solution'), pathElement('p', puzzle.takeaway));
    feedback.replaceChildren(heading, pathElement('p', response.hint), solution);
    return heading;
  }

  const heading = pathElement('h2', response?.example ? 'Compare your reasoning' : written ? 'Correct' : 'Reasoning');
  const content = [heading];
  if (response?.example) {
    const answer = pathElement('blockquote', written.value.trim(), 'puzzle-own-answer');
    content.push(pathElement('h3', 'Your response'), answer,
      pathElement('h3', 'One possible answer'), pathElement('p', response.example));
  } else if (choice) {
    content.push(pathElement('p', choice.note));
  }
  feedback.replaceChildren(...content, pathElement('p', puzzle.takeaway),
    pathElement('h3', 'Change one thing'), pathElement('p', puzzle.variation));
  return heading;
}

function renderPuzzle(puzzle) {
  const form = pathElement('form', '', 'puzzle-form');
  const fieldset = pathElement('fieldset');
  fieldset.append(pathElement('legend', puzzle.prompt));
  const written = puzzle.response ? puzzleWrittenInput(puzzle, fieldset) : null;
  for (const [index, choice] of (puzzle.choices ?? []).entries()) {
    const input = pathElement('input');
    input.type = 'radio';
    input.name = 'puzzle-choice';
    input.value = index;
    input.required = true;
    const label = pathElement('label', '', 'puzzle-choice');
    label.append(input, pathElement('span', choice.label));
    fieldset.append(label);
  }
  const buttonText = puzzle.response?.example ? 'Compare with a sample'
    : written ? 'Check answer' : 'See the reasoning';
  const savedResponses = accounts.read('pages-puzzle-responses-v1', {});
  const previous = savedResponses[puzzle.id];
  if (written && typeof previous?.written === 'string') written.value = previous.written;
  if (!written && Number.isInteger(previous?.choice)) {
    const radio = fieldset.querySelector('input[value="' + previous.choice + '"]');
    if (radio) radio.checked = true;
  }
  const submit = pathElement('button', buttonText, 'primary');
  submit.type = 'submit';
  const feedback = pathElement('section', '', 'puzzle-feedback');
  feedback.hidden = true;
  form.append(fieldset, submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (puzzle.response?.example && !written.value.trim()) {
      written.setCustomValidity('Write a response before comparing it with the sample.');
      written.reportValidity();
      return;
    }
    const checked = form.querySelector('input:checked');
    const choice = checked && puzzle.choices[Number(checked.value)];
    if (!written && !choice) return;
    const responses = accounts.read('pages-puzzle-responses-v1', {});
    responses[puzzle.id] = {
      written: written ? written.value : null,
      choice: checked ? Number(checked.value) : null
    };
    accounts.write('pages-puzzle-responses-v1', responses);
    accounts.capture();
    const heading = puzzleFeedback(feedback, puzzle, choice, written);
    feedback.hidden = false;
    heading.tabIndex = -1;
    heading.focus();
  });
  form.addEventListener('input', () => {
    if (written) written.setCustomValidity('');
    feedback.hidden = true;
  });

  const [sourceName, sourceSlug] = puzzle.source;
  const source = pathSource(sourceName, 'https://plato.stanford.edu/entries/' + sourceSlug + '/');
  source.append(icon('external'));
  const related = pathLink(puzzle.related[1], '#questions/ask/' + puzzle.related[0]);
  related.append(icon('arrow-right'));
  const footer = pathElement('footer', '', 'question-footer');
  footer.append(related, source);
  const content = [pathElement('p', puzzle.scenario, 'question-scenario')];
  if (puzzle.matrix) content.push(puzzleTable(puzzle.matrix));
  return [...content, form, feedback, footer];
}

function showQuestions(hash) {
  const overview = get('questions-overview');
  const detail = get('question-detail');
  const [, kind, id] = hash.split('/');
  const question = kind === 'ask' && explorationQuestions.find((item) => item.id === id);
  const puzzle = kind === 'puzzle' && explorationPuzzles.find((item) => item.id === id);
  const entry = question || puzzle;
  overview.hidden = Boolean(entry);
  detail.hidden = !entry;
  if (!entry) {
    detail.replaceChildren();
    return get('questions-title');
  }

  const back = pathLink(puzzle ? 'All puzzles' : 'All questions',
    puzzle ? '#questions/puzzles' : '#questions', 'back-link');
  back.prepend(icon('arrow-left'));
  const heading = pathElement('h1', entry.title);
  const header = pathElement('header', '', 'question-header');
  header.append(back, heading, pathElement('p', entry.intro));
  detail.replaceChildren(header, ...(puzzle ? renderPuzzle(puzzle) : renderQuestion(question)));
  return heading;
}
