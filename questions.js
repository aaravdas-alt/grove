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

function questionIndex(list) {
  const entries = explorationQuestions.map((item) => {
    const entry = pathElement('li');
    const link = pathLink('', '#questions/ask/' + item.id, 'question-entry');
    const title = pathElement('h3', item.title);
    title.id = 'question-entry-' + item.id;
    link.setAttribute('aria-labelledby', title.id);
    const description = pathElement('div');
    const intro = pathElement('p', item.intro);
    description.append(title, intro);
    link.append(description);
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
    entry.append(link, pathElement('p', explanation));
    links.append(entry);
  }
  return [prompt, heading, links];
}

function showQuestions(hash) {
  const overview = get('questions-overview');
  const detail = get('question-detail');
  const [, kind, id] = hash.split('/');
  const question = kind === 'ask' && explorationQuestions.find((item) => item.id === id);
  overview.hidden = Boolean(question);
  detail.hidden = !question;
  if (!question) {
    detail.replaceChildren();
    return get('questions-title');
  }

  const back = pathLink('All questions', '#questions', 'back-link');
  const heading = pathElement('h1', question.title);
  const header = pathElement('header', '', 'question-header');
  header.append(back, heading, pathElement('p', question.intro));
  detail.replaceChildren(header, ...renderQuestion(question));
  return heading;
}
