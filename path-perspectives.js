'use strict';

const pathPerspectives = {
  absurdism: {
    scenario: 'You and your friends spent a year growing a school garden. It has to be removed when the building is repaired. A friend asks why you would plant another one if everything you make eventually disappears.',
    prompt: 'How might an absurdist respond to your friend, and why?',
    heading: 'How Camus might think about it',
    explanation: 'Camus would notice the gap between wanting the work to have an ultimate purpose and having no assurance that it does. He calls that tension the absurd. He could acknowledge the disappointment, decide that planting together is worth doing, and start another garden without assuming the loss happened for a reason. He could also choose a different project. What matters for Camus is facing the lack of a final guarantee while still choosing how to live.',
    nextStep: 'The school offers space for a new garden, but only for one season. Would you plant it? Explain what the short time changes about your reason for doing it.',
    comparison: {
      title: 'Compare with Stoicism',
      situation: 'Suppose both Camus and Epictetus decide to plant the garden for one season. What could lead each of them to that choice?',
      views: [
        {
          title: 'Camus · Absurdism',
          reason: 'Camus might plant the garden because he can choose to spend that season growing something with his friends. He can do the work while keeping the larger question of ultimate purpose open. A ruined garden still hurts, and he needs no story that makes its loss part of a plan.',
          source: ['Read Camus on revolt', '#path/absurdism/2/context']
        },
        {
          title: 'Epictetus · Stoicism',
          reason: 'Epictetus might plant the garden because cooperating with his friends is a good way to act now. He can judge how to help, divide the work fairly, and keep his commitments. Whether the school renews permission lies beyond his choice. He can judge the quality of his action even if the garden eventually goes away.',
          source: ['Read Epictetus on what’s up to us', '#read/within-your-control']
        }
      ],
      prompt: 'Both might plant the garden. How would you explain the difference in their reasons to a friend?'
    }
  },
  buddhism: {
    scenario: 'A close friend cancels plans you were looking forward to. The disappointment keeps growing as you replay how the evening was supposed to go.',
    prompt: 'How might someone following early Buddhist teachings respond, and why?',
    heading: 'How early Buddhist teachings approach it',
    explanation: 'A Buddhist response can acknowledge the disappointment and notice the extra strain of insisting that the evening had to unfold a certain way. Plans and feelings change. Seeing that can give you room to stop rehearsing the loss and respond to your friend with care. You can still ask what happened and make new plans.',
    nextStep: 'Your friend cancels again the following week. How could you loosen your grip on the evening you imagined and still be honest about what you need from the friendship?'
  },
  stoicism: {
    scenario: 'You practiced for a school presentation. A technical problem cut it short, and you worry your classmates now think you were unprepared.',
    prompt: 'How might a Stoic respond, and why?',
    heading: 'How Epictetus might think about it',
    explanation: 'Epictetus would separate your judgment and your next choice from a technical failure and the opinions of others. You could ask for another chance to present and consider what you would change. You can work on how you prepare and respond, while your classmates’ final opinions depend on them.',
    nextStep: 'You learn the glitch happened because you skipped an equipment check. What would a Stoic take responsibility for now, and what still depends on other people?'
  },
  existentialism: {
    scenario: 'You’ve always agreed to take notes for a team. Now you want to lead part of the project, but someone says that taking notes is just your role.',
    prompt: 'How might an existentialist respond, and why?',
    heading: 'How Sartre might think about it',
    explanation: 'Sartre would take your past choices and the team’s expectations seriously while asking what you choose to make of them now. Calling yourself the note-taker can describe an arrangement. Treating it as your fixed identity can hide your role in maintaining or challenging it. You might propose leading the next meeting and own the commitments that follow from that choice.',
    nextStep: 'Your teammates agree to let you lead if you help someone else learn to take notes first. What would you choose, and what would that choice commit you to?'
  },
  daoism: {
    scenario: 'Your study group has stopped sharing ideas. You’ve tried filling every silence with another question, and people are getting quieter.',
    prompt: 'How might someone guided by the Dao De Jing respond, and why?',
    heading: 'How a Daoist approach might work',
    explanation: 'The Dao De Jing gives reasons to look for what extra effort may be disturbing. You could leave a little silence, try pairs, or notice which topic already gets people talking and follow that interest. The idea of acting without forcing can involve a small deliberate change that gives the group room to find its own way forward.',
    nextStep: 'One person tells you they stay quiet because they aren’t sure what the group is trying to do. What small change could give them room to contribute?'
  },
  confucianism: {
    scenario: 'A new student joins a club. Everyone says hello at the start of the meeting, but the student sits alone and leaves without getting to participate.',
    prompt: 'How might someone guided by the Analects respond, and why?',
    heading: 'How Confucius might think about it',
    explanation: 'The Analects gives ordinary gestures a role in cultivating genuine regard for others. A greeting can be a beginning. You could introduce the student to the group and make space for them to speak or join the activity. Repeating a welcome in a form that actually includes people can teach the group what considerate membership involves.',
    nextStep: 'The new student says they would rather watch for the first meeting. What would a considerate welcome look like now?'
  },
  utilitarianism: {
    scenario: 'Your class can spend its project budget on a celebration most students will enjoy or on fixing an access problem that keeps a few students out of the club room.',
    prompt: 'How might a utilitarian reason through the decision, and why?',
    heading: 'How Mill might think about it',
    explanation: 'Mill would ask who is affected and how much each option would change their lives. A celebration brings real enjoyment. Making the room accessible could enable students to participate in something they would otherwise miss, week after week. A utilitarian has to compare the size and duration of those effects and consider alternatives, such as a smaller celebration that leaves enough money for the fix.',
    nextStep: 'The school offers the club a different room that everyone can enter, but it is available less often. How would that change the comparison between the two spending choices?'
  },
  'virtue-ethics': {
    scenario: 'A teammate takes credit for work a quieter friend did. You could interrupt in front of everyone, talk to the teammate afterward, or stay silent.',
    prompt: 'How might someone applying Aristotle’s virtue ethics respond, and why?',
    heading: 'How Aristotle might think about it',
    explanation: 'Aristotle would ask what courage and fairness call for in these circumstances. Silence could leave the friend without credit. A public accusation could do harm if you are unsure what happened. Practical wisdom helps you notice the difference between those cases. If the facts are clear, you might calmly name your friend’s contribution and give them space to explain their work.',
    nextStep: 'Your friend asks you to handle it privately. How might courage and fairness guide what you do now?'
  }
};

const perspectiveExercise = (() => {
  let storage;
  try { storage = window.localStorage; } catch { /* Responses remain available during the session. */ }
  const progress = curriculum.makeProgress(storage);
  const el = pathElement;

  function choiceGroup(id, field, prompt, items, onChange) {
    const group = el('fieldset', '', 'path-activity-choices');
    group.append(el('legend', prompt));
    items.forEach((text, index) => {
      const label = el('label');
      const input = el('input');
      input.type = 'radio';
      input.name = field;
      input.checked = progress.read(id, field) === index;
      input.addEventListener('change', () => onChange(progress.write(id, field, index)));
      label.append(input, el('span', text));
      group.append(label);
    });
    return group;
  }

  function check(path, index) {
    const [prompt, ...options] = pathDeepChecks[path.id][index - 1];
    const field = 'deep-check-' + index;
    const feedback = el('p', '', 'path-activity-feedback');
    feedback.setAttribute('role', 'status');
    const reveal = (saved = true, animate = false) => {
      const answer = options[progress.read(path.id, field) ?? -1];
      feedback.textContent = answer ? answer[1] + (saved ? '' : ' Your choice is available until you reload.') : '';
      if (animate && answer) animateFeedback(feedback);
    };
    const section = el('section', '', 'path-activity path-activity-followup');
    section.append(el('h2', 'Test the idea'),
      choiceGroup(path.id, field, prompt, options.map(([label]) => label), saved => reveal(saved, true)), feedback);
    reveal();
    return section;
  }

  function guided(path, closing = false) {
    const journey = pathJourneys[path.id];
    const example = pathPerspectives[path.id];
    const start = el('section', '', 'path-activity');
    const startHeading = el('h2', 'Try the opening case');
    const finish = el('section', '', 'path-activity path-activity-followup');
    const feedback = el('p', '', 'path-activity-feedback');
    feedback.setAttribute('role', 'status');
    const review = el('p', '', 'path-activity-feedback');
    review.setAttribute('aria-live', 'polite');
    const status = el('p', '', 'note-status');
    status.setAttribute('role', 'status');
    const current = field => progress.read(path.id, 'case-' + field);
    const caption = (options, index) => Number.isInteger(index) ? options[index] : null;
    let openingChoices = [];

    function compare() {
      const baseline = current('baseline');
      const first = caption(journey.answers, baseline ? baseline.first : current('first'));
      const reason = caption(journey.reasons, baseline ? baseline.reason : current('reason'));
      const final = caption(journey.answers, current(closing ? 'path-end' : 'final'));
      openingChoices.forEach(group => { group.disabled = Boolean(baseline); });
      if (baseline) startHeading.textContent = 'Your opening choices';
      const lines = [];
      if (first) lines.push('Before reading: ' + first + (reason ? ' · ' + reason : ''));
      if (final) lines.push((closing ? 'After the path: ' : 'After reading: ') + final);
      review.replaceChildren(...lines.map(line => el('span', line)));
      review.hidden = lines.length === 0;
    }

    function choices(field, prompt, items, onChange = compare) {
      return choiceGroup(path.id, 'case-' + field, prompt, items, saved => {
        const message = saved ? '' : 'Your choice is available until you reload.';
        if (status.textContent !== message) status.textContent = message;
        onChange();
      });
    }

    function saveBaseline() {
      const first = current('first');
      const reason = current('reason');
      if (!current('baseline') && Number.isInteger(first)) {
        progress.write(path.id, 'case-baseline', { first, reason });
      }
      compare();
      if (!review.hidden) animateFeedback(review);
    }

    if (closing) {
      finish.append(el('h2', 'Return to the opening case'), el('p', example.scenario), review,
        choices('path-end', journey.question, journey.answers, saveBaseline), status);
      compare();
      return { finish };
    }

    openingChoices = [
      choices('first', journey.question, journey.answers),
      choices('reason', 'What matters most to you here?', journey.reasons)
    ];
    start.append(startHeading, el('p', example.scenario), ...openingChoices);
    const showFeedback = (animate = false) => {
      const answer = journey.options[current('test') ?? -1];
      feedback.textContent = answer?.[1] || '';
      if (animate && answer) animateFeedback(feedback);
    };
    finish.append(el('h2', example.heading), el('p', example.explanation),
      el('h3', 'Change one detail'), el('p', journey.change),
      choices('test', journey.test, journey.options.map(([label]) => label), () => showFeedback(true)), feedback,
      el('h3', 'Revisit the opening question'), review,
      choices('final', journey.question, journey.answers, saveBaseline), status);
    showFeedback();
    compare();
    return { start, finish };
  }

  function render(id, surface, optional = false) {
    const example = pathPerspectives[id];
    if (!example) return document.createDocumentFragment();
    const section = el('section', '', 'perspective-exercise');
    const form = el(optional ? 'div' : 'form', '', 'perspective-responses');
    const status = el('p', '', 'note-status');
    status.setAttribute('role', 'status');

    function response(field, prompt, feedback, required = false) {
      const input = el('textarea');
      const draft = 'perspective-' + field;
      input.id = surface + '-' + draft;
      input.rows = 3;
      input.required = required;
      input.maxLength = 8000;
      input.value = progress.read(id, draft) || '';
      const label = el('label', prompt);
      label.htmlFor = input.id;
      input.addEventListener('input', () => {
        input.setCustomValidity('');
        const saved = progress.write(id, draft, input.value);
        const message = saved ? 'Drafts saved on this device.' : 'Drafts are available until you reload.';
        if (feedback.textContent !== message) feedback.textContent = message;
      });
      return { label, input };
    }

    const own = response('own', 'What would you do, and why?', status, !optional);
    const view = response('philosopher', example.prompt, status, !optional);
    form.append(own.label, own.input, view.label, view.input);
    const explanation = el('div', '', 'perspective-explanation');
    explanation.id = surface + '-perspective-explanation';
    explanation.hidden = !optional && progress.read(id, 'perspective-compared') !== true;
    const heading = el('h3', example.heading);
    heading.tabIndex = -1;
    const nextStep = el('div', '', 'perspective-next-step');
    const nextStatus = el('p', '', 'note-status');
    nextStatus.setAttribute('role', 'status');
    const reflection = response('next', example.nextStep, nextStatus);
    nextStep.append(el('h3', 'Next step · Change one detail'), reflection.label, reflection.input, nextStatus);
    if (!optional) {
      explanation.append(heading, el('p', example.explanation),
        el('p', 'Compare the reasons in both of your answers. You can revise either one.', 'perspective-guidance'));
    }
    explanation.append(nextStep);
    if (example.comparison) {
      const { title, situation, views, prompt } = example.comparison;
      const detail = el('details', '', 'path-answer perspective-comparison');
      const viewpoints = el('div', '', 'perspective-comparison-grid');
      for (const { title, reason, source } of views) {
        const card = el('section');
        card.append(el('h4', title), el('p', reason), pathLink(...source, 'lk'));
        viewpoints.append(card);
      }
      const comparisonStatus = el('p', '', 'note-status');
      comparisonStatus.setAttribute('role', 'status');
      const draft = response('comparison', prompt, comparisonStatus);
      detail.open = Boolean(draft.input.value.trim());
      detail.append(el('summary', title), el('p', situation), viewpoints, draft.label, draft.input, comparisonStatus);
      explanation.append(detail);
    }
    if (!optional) {
      const compare = el('button', 'Compare perspectives', 'btn-ghost');
      compare.type = 'submit';
      compare.setAttribute('aria-controls', explanation.id);
      compare.setAttribute('aria-expanded', String(!explanation.hidden));
      form.append(compare);
      form.addEventListener('submit', event => {
        event.preventDefault();
        const empty = [own.input, view.input].find(input => !input.value.trim());
        if (empty) {
          empty.setCustomValidity('Write a short response first.');
          empty.reportValidity();
          return;
        }
        progress.write(id, 'perspective-compared', true);
        explanation.hidden = false;
        compare.setAttribute('aria-expanded', 'true');
        heading.focus();
      });
      section.append(el('h2', 'Work through this situation'), el('p', example.scenario));
    }
    form.append(status);
    section.append(form, explanation);
    return section;
  }

  return { guided, check, render };
})();
