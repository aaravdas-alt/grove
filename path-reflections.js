'use strict';

const pathReflections = (() => {
  const storageKey = 'pages-path-reflections-v1';
  const openingQuestions = {
    absurdism: 'What makes an activity or a relationship worth caring about if life has no final, predetermined purpose?',
    buddhism: 'When life feels unsatisfying, what do you think causes it, and what would have to change for you to feel differently?',
    stoicism: 'How much should your happiness depend on outcomes you cannot control? What would you still be responsible for?',
    existentialism: 'How much choice do you have in who you become, and what responsibility comes with that choice?',
    daoism: 'When a situation resists your efforts, how do you decide whether to push harder or change your approach?',
    confucianism: 'How do your relationships shape the kind of person you are? What do you owe the people around you?',
    utilitarianism: 'What makes a decision right when it benefits some people and harms others? Whose interests should count?',
    'virtue-ethics': 'What would make a life go well as a whole, and how would you recognize a choice that helps someone live that way?'
  };

  function readEntries() {
    const values = accounts.read(storageKey, {});
    if (!values || typeof values !== 'object' || Array.isArray(values)) return {};
    return Object.fromEntries(Object.entries(values).filter(([id, entry]) => {
      return entry && entry.id === id && typeof entry.pathId === 'string'
        && ['opening', 'lesson', 'closing'].includes(entry.stage)
        && typeof entry.question === 'string' && typeof entry.response === 'string'
        && Number.isFinite(Date.parse(entry.createdAt));
    }));
  }
  function entriesFor(pathId) {
    return Object.values(readEntries()).filter(entry => entry.pathId === pathId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
  }
  function latest(pathId, stage, lessonIndex) {
    return entriesFor(pathId).filter(entry => entry.stage === stage
      && (lessonIndex === undefined || entry.lessonIndex === lessonIndex)).at(-1);
  }
  function save(path, index, stage, question, response) {
    const text = response.trim();
    if (!text) return { error: 'Write a response before saving.' };
    if (text.length > 8000) return { error: 'Keep your response within 8,000 characters.' };
    const entries = readEntries();
    const previous = latest(path.id, stage, stage === 'lesson' ? index : undefined);
    if (stage === 'opening' && previous) return { error: 'Your starting reflection is already saved. Add your current view below a lesson.' };
    if (previous?.response === text) return { entry: previous };
    const lastSaved = entriesFor(path.id).at(-1);
    const createdAt = new Date(Math.max(Date.now(), lastSaved ? Date.parse(lastSaved.createdAt) + 1 : 0)).toISOString();
    const entry = {
      id: crypto.randomUUID(), pathId: path.id, pathTitle: path.title, stage, lessonIndex: index,
      question, response: text, createdAt
    };
    entries[entry.id] = entry;
    if (!accounts.write(storageKey, entries)) {
      return { error: 'This browser could not save your reflection. Copy your response somewhere safe, then try again.' };
    }
    accounts.capture();
    return { entry };
  }
  function timestamp(entry) {
    const time = pathElement('time', new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium', timeStyle: 'short'
    }).format(new Date(entry.createdAt)), 'reflection-timestamp');
    time.dateTime = entry.createdAt;
    return time;
  }
  function record(entry, title) {
    const section = pathElement('section', '', 'reflection-record');
    section.append(pathElement('h3', title), timestamp(entry),
      pathElement('p', 'Recorded during Lesson ' + (entry.lessonIndex + 1), 'reflection-guidance'),
      pathElement('p', entry.question, 'reflection-record-question'),
      pathElement('blockquote', entry.response, 'reflection-response'));
    return section;
  }
  function savedStatus(status) {
    status.textContent = accounts.user ? 'Saved on this device. Syncing to your account…'
      : 'Saved on this device. Sign in to sync your reflections across devices.';
    if (accounts.user) accounts.flush().then(() => {
      if (status.isConnected && status.textContent.includes('Syncing')) status.textContent = 'Saved to your account.';
    }).catch(() => {
      if (status.isConnected) status.textContent = 'Saved on this device. Sync is pending; use Retry sync in your account.';
    });
  }
  function editor(path, index, stage, question, title, onSave) {
    const section = pathElement('section', '', 'path-reflection reflection-editor');
    const heading = pathElement('h2', title);
    const form = pathElement('form');
    const label = pathElement('label', question);
    const input = pathElement('textarea');
    input.id = 'path-response-' + stage;
    input.rows = stage === 'closing' ? 6 : 4;
    input.maxLength = 8000;
    input.required = true;
    label.htmlFor = input.id;
    const previous = latest(path.id, stage, stage === 'lesson' ? index : undefined);
    input.value = previous?.response || '';
    const guidance = pathElement('p', stage === 'opening'
      ? 'Write what you think now, with a reason or an example. This first response becomes your starting point for comparison.'
      : stage === 'closing'
        ? 'Which passage changed, challenged, or strengthened your view? Explain what you think now and why.'
        : 'Give your own reasons. Point to a passage or an example that supports or challenges your answer.',
      'reflection-guidance');
    guidance.id = input.id + '-help';
    input.setAttribute('aria-describedby', guidance.id);
    const submit = pathElement('button', previous ? 'Save a new reflection' : 'Save reflection', 'secondary-button');
    submit.type = 'submit';
    const status = pathElement('p', '', 'note-status');
    status.setAttribute('role', 'status');
    form.append(label, guidance, input, submit, status);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const result = save(path, index, stage, question, input.value);
      if (result.error) { status.textContent = result.error; input.focus(); return; }
      onSave();
      savedStatus(status);
      submit.textContent = 'Save a new reflection';
      if (stage === 'opening') {
        input.readOnly = true;
        submit.hidden = true;
        guidance.textContent = 'Your first response is preserved. You can record a new view as you read and revisit this question at the end.';
      }
    });
    section.append(heading, form);
    return section;
  }
  function history(path) {
    const details = pathElement('details', '', 'reflection-history');
    const summary = pathElement('summary');
    const list = pathElement('div', '', 'reflection-history-list');
    details.append(summary, list);
    const refresh = () => {
      const entries = entriesFor(path.id);
      summary.textContent = 'Your reflections (' + entries.length + ')';
      list.replaceChildren();
      if (!entries.length) {
        list.append(pathElement('p', 'Your saved responses will appear here as you read.'));
        return;
      }
      for (const entry of entries) {
        const title = entry.stage === 'opening' ? 'Your starting point'
          : entry.stage === 'closing' ? 'Looking back' : 'Lesson ' + (entry.lessonIndex + 1);
        const item = record(entry, title);
        const link = pathLink('Return to lesson', pathHref(path, entry.lessonIndex));
        item.append(link);
        list.append(item);
      }
    };
    refresh();
    return { element: details, refresh };
  }
  function comparison(path) {
    const section = pathElement('section', '', 'reflection-comparison');
    const refresh = () => {
      const entries = entriesFor(path.id);
      const first = entries.find(entry => entry.stage === 'opening');
      const final = entries.filter(entry => entry.stage === 'closing').at(-1);
      section.replaceChildren(pathElement('h2', 'Your thinking, then and now'));
      if (!first && !final) {
        section.append(pathElement('p', 'Save a starting reflection and a final reflection to compare your views here.'));
        return;
      }
      const grid = pathElement('div', '', 'reflection-comparison-grid');
      if (first) grid.append(record(first, first.lessonIndex > 0 ? 'First response' : 'At the start'));
      else grid.append(pathElement('p', 'You haven’t saved a starting reflection for this path.'));
      if (final) grid.append(record(final, 'Now'));
      else grid.append(pathElement('p', 'Save your response to the closing question to place it beside your first answer.'));
      section.append(grid, pathElement('p', 'Your view can change, become more precise, or stay the same for better reasons. Look for what the reading helped you notice.', 'reflection-guidance'));
    };
    refresh();
    return { element: section, refresh };
  }
  function attach(path, index, content, lessonReflection) {
    const journal = history(path);
    const compare = comparison(path);
    const update = () => { journal.refresh(); compare.refresh(); };
    const opening = entriesFor(path.id).find(entry => entry.stage === 'opening');
    if (!opening) {
      const start = editor(path, index, 'opening', openingQuestions[path.id],
        index === 0 ? 'Before you begin' : 'Before you continue', update);
      if (index > 0) {
        start.querySelector('h2').after(pathElement('p', 'You haven’t recorded a first answer to this path’s question yet. Write one now, and Grove will date it so you can compare later.', 'reflection-intro'));
      }
      content.prepend(start);
    } else if (index === 0) {
      const start = record(opening, 'Your starting point');
      start.classList.add('reflection-starting-point');
      content.prepend(start);
    }
    const step = path.steps[index];
    const reflection = editor(path, index, 'lesson', step.prompt,
      'Pause and reflect', update);
    // Keep model answers available after the reader has considered the question.
    if (step.answer) {
      const example = pathElement('details', '', 'path-answer');
      example.append(pathElement('summary', 'See a sample answer'), pathElement('p', step.answer));
      reflection.append(example);
    }
    lessonReflection.replaceWith(reflection);
    const controls = content.querySelector('.path-controls');
    if (index === path.steps.length - 1) {
      controls.before(editor(path, index, 'closing', openingQuestions[path.id], 'Return to your first question', update), compare.element);
    }
    controls.before(journal.element);
  }
  return { attach, save, entriesFor, openingQuestions };
})();
