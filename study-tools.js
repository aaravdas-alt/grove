'use strict';

const studyTools = (() => {
  const notebookKey = 'pages-notebook-v1';
  const settingsKey = 'pages-reading-settings-v1';
  const defaults = { size: 20, spacing: 1.65, width: 'comfortable', theme: 'light' };
  let notebook = { entries: [], migrated: false };
  let undoEntry;
  let glossaryDialog;
  let exportDialog;
  let notebookFilter = '';
  let notebookTheme = '';
  let notebookPersistent = true;

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(text, onClick, className = 'secondary-button') {
    const element = node('button', text, className);
    element.type = 'button';
    element.addEventListener('click', onClick);
    return element;
  }

  function readStorage(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      accounts.capture();
      return true;
    } catch {
      return false;
    }
  }

  function loadNotebook() {
    if (!notebookPersistent) return notebook;
    const stored = readStorage(notebookKey, notebook);
    if (Array.isArray(stored.entries)) {
      notebook = {
        entries: stored.entries.filter((entry) => entry && typeof entry.id === 'string' && typeof entry.note === 'string')
          .map((entry) => ({ ...entry, quote: typeof entry.quote === 'string' ? entry.quote : '',
            tags: Array.isArray(entry.tags) ? entry.tags.filter((tag) => typeof tag === 'string') : [] })),
        migrated: Boolean(stored.migrated)
      };
    }
    return notebook;
  }

  function saveEntry(entry) {
    loadNotebook();
    const previous = notebook.entries.find((item) => item.id === entry.id);
    const now = new Date().toISOString();
    const record = { ...previous, ...entry, created: previous?.created || now, updated: now };
    notebook.entries = [record, ...notebook.entries.filter((item) => item.id !== record.id)];
    notebookPersistent = writeStorage(notebookKey, notebook);
    return notebookPersistent;
  }

  function readingContext(reading) {
    return {
      key: 'read/' + reading.id, route: '#read/' + reading.id, title: reading.title,
      author: reading.author, work: reading.work, section: reading.section,
      edition: reading.edition, source: reading.source, quoteKind: 'quote'
    };
  }

  function pathContext(path, index) {
    const step = path.steps[index];
    return {
      key: 'path/' + path.id + '/' + (index + 1), route: pathHref(path, index),
      title: step.title, author: step.author || path.author || 'Early Buddhist teachings',
      work: step.excerpt?.[1] || path.title, section: 'Lesson ' + (index + 1),
      edition: step.excerpt?.[1] || 'Grove guided lesson', source: step.excerpt?.[2] || step.source[1],
      path: path.id, quoteKind: step.excerpt ? 'quote' : 'lesson'
    };
  }

  function syncReflection(reading, text) {
    if (!text.trim()) {
      loadNotebook();
      notebook.entries = notebook.entries.filter((entry) => entry.id !== 'reflection/' + reading.id);
      notebookPersistent = writeStorage(notebookKey, notebook);
      return notebookPersistent;
    }
    return saveEntry({ ...readingContext(reading), id: 'reflection/' + reading.id, kind: 'reflection',
      quote: '', note: text, objection: '', tags: [] });
  }

  function field(label, value = '', multiline = false) {
    const wrapper = node('label', label, 'study-field');
    const input = node(multiline ? 'textarea' : 'input');
    input.value = value;
    input.maxLength = multiline ? 8000 : 240;
    if (!multiline) input.type = 'text';
    else input.rows = 3;
    wrapper.append(input);
    return { wrapper, input };
  }

  function disclosure(title, className = '') {
    const details = node('details', '', 'study-disclosure ' + className);
    details.append(node('summary', title));
    return details;
  }

  function citation(entry) {
    const parts = [entry.author, entry.work, entry.section, entry.edition].filter(Boolean);
    const unique = [...new Set(parts)];
    if (entry.quoteKind === 'lesson') unique.push('Grove lesson text');
    return unique.join(', ') + (entry.source ? '\n' + entry.source : '');
  }

  function statusText(persisted) {
    return persisted ? accounts.user ? 'Saved in your notebook. Syncing to your account.' : 'Saved in your notebook on this device.' : 'Kept for this visit. Use Export notebook to keep a copy.';
  }

  function captureForm(context, targets) {
    const details = disclosure('Add to notebook', 'notebook-capture');
    const preview = node('blockquote', '', 'capture-preview');
    preview.hidden = true;
    const hint = node('p', 'Highlight words in the reading to save a quotation, or write a note below.', 'study-hint');
    const form = node('form');
    const note = field('Your interpretation or note', '', true);
    const objection = field('A question or objection', '', true);
    const tags = field('Themes, separated by commas');
    const status = node('p', '', 'study-status');
    status.setAttribute('role', 'status');
    const save = node('button', 'Save to notebook', 'secondary-button');
    save.type = 'submit';
    let selected = '';
    let quoteKind = context.quoteKind;
    const clear = button('Clear quotation', () => {
      selected = '';
      preview.hidden = true;
      preview.textContent = '';
      clear.hidden = true;
      details.querySelector('summary').textContent = 'Add to notebook';
    });
    clear.hidden = true;
    const rememberSelection = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) return;
      const target = targets.find((item) => item.contains(selection.anchorNode));
      const end = targets.find((item) => item.contains(selection.focusNode));
      if (!target || !end) return;
      if (target !== end && (target.parentElement !== end.parentElement || target.dataset.studyKind !== end.dataset.studyKind)) return;
      const text = selection.toString().trim();
      if (!text) return;
      if (text.length > 8000) {
        status.textContent = 'Select a shorter passage, up to 8,000 characters.';
        return;
      }
      selected = text;
      details.querySelector('summary').textContent = 'Add highlighted quote to notebook';
      quoteKind = target.dataset.studyKind || context.quoteKind;
      preview.textContent = selected;
      preview.hidden = false;
      clear.hidden = false;
      status.textContent = 'Quotation selected. Open Add to notebook to save it.';
    };
    for (const target of targets) {
      target.addEventListener('pointerup', rememberSelection);
      target.addEventListener('keyup', rememberSelection);
    }
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!selected && !note.input.value.trim() && !objection.input.value.trim()) {
        status.textContent = 'Highlight a quotation or write a note first.';
        note.input.focus();
        return;
      }
      const persisted = saveEntry({ ...context, id: crypto.randomUUID(), kind: selected ? 'quote' : 'reflection',
        quoteKind, quote: selected, note: note.input.value.trim(), objection: objection.input.value.trim(),
        tags: splitTags(tags.input.value) });
      status.textContent = statusText(persisted);
      selected = '';
      preview.hidden = true;
      clear.hidden = true;
      form.reset();
      details.querySelector('summary').textContent = 'Add to notebook';
    });
    form.append(note.wrapper, objection.wrapper, tags.wrapper, save, status);
    details.append(hint, preview, clear, form);
    return details;
  }

  function argumentPanel(guide, targets) {
    const details = disclosure('Follow the argument');
    const list = node('dl', '', 'argument-steps');
    for (const [title, text] of [['Claim', guide.claim], ['Reason', guide.reason],
      ['Assumption to examine', guide.assumption], ['A possible objection', guide.objection]]) {
      list.append(node('dt', title), node('dd', text));
    }
    const evidence = node('blockquote', guide.evidence.text, 'argument-evidence');
    const supportingText = targets.find((target) => target.textContent.includes(guide.evidence.text));
    details.append(list, node('p', guide.evidence.kind === 'lesson' ? 'From this lesson' : 'From the original passage', 'study-hint'), evidence);
    if (supportingText) {
      details.append(button(guide.evidence.kind === 'lesson' ? 'Show lesson paragraph' : 'Show original passage', () => {
        document.querySelectorAll('.study-evidence').forEach((element) => element.classList.remove('study-evidence'));
        supportingText.classList.add('study-evidence');
        supportingText.tabIndex = -1;
        supportingText.focus({ preventScroll: true });
        supportingText.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }));
    }
    return details;
  }

  function recallPanel(context, guide) {
    const details = disclosure('Explain it yourself');
    details.append(node('p', 'Try answering from memory, then compare your reasoning with the sample.', 'study-hint'));
    const prior = loadNotebook().entries.find((entry) => entry.id === 'recall/' + context.key);
    const answer = field(guide.recall.question, prior?.note || '', true);
    const sample = disclosure('See a sample explanation', 'recall-sample');
    sample.append(node('p', guide.recall.answer));
    const status = node('p', '', 'study-status');
    status.setAttribute('role', 'status');
    details.append(answer.wrapper, sample, button('Save my response', () => {
      if (!answer.input.value.trim()) {
        status.textContent = 'Write your explanation first.';
        answer.input.focus();
        return;
      }
      status.textContent = statusText(saveEntry({ ...context, id: 'recall/' + context.key, kind: 'recall',
        quote: '', note: answer.input.value.trim(), objection: '', prompt: guide.recall.question, tags: ['Practice'] }));
    }), status);
    return details;
  }

  function glossaryEntries(context) {
    const author = context.author.toLocaleLowerCase();
    return philosophyGlossary.filter((entry) => !entry.authors.length && !entry.paths.length ||
      entry.authors.some((name) => author.includes(name.toLocaleLowerCase())) || entry.paths.includes(context.path));
  }

  function showDefinition(entry, context) {
    const title = node('h2', entry.term);
    title.id = 'glossary-dialog-title';
    const close = button('Close definition', () => glossaryDialog.close());
    const search = node('a', 'Search the texts for this idea', 'btn');
    search.href = archive.exploreLink(entry.query);
    search.addEventListener('click', () => glossaryDialog.close());
    glossaryDialog.replaceChildren(title, node('p', context.author, 'study-hint'),
      node('p', entry.definition), node('p', entry.example, 'definition-example'), node('div', '', 'dialog-actions'));
    glossaryDialog.querySelector('.dialog-actions').append(search, close);
    glossaryDialog.showModal();
  }

  function annotateTerms(targets, context) {
    const entries = glossaryEntries(context);
    const forms = new Map();
    for (const entry of entries) {
      for (const form of entry.forms) if (!forms.has(form.toLocaleLowerCase())) forms.set(form.toLocaleLowerCase(), entry);
    }
    const escaped = [...forms.keys()].sort((a, b) => b.length - a.length)
      .map((form) => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!escaped.length) return [];
    const pattern = new RegExp('(?<![\\p{L}\\p{N}])(' + escaped.join('|') + ')(?![\\p{L}\\p{N}])', 'giu');
    const found = new Map();
    for (const target of targets) {
      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) {
        if (!walker.currentNode.parentElement.closest('button, a, script, style')) texts.push(walker.currentNode);
      }
      for (const text of texts) {
        const matches = [...text.data.matchAll(pattern)];
        if (!matches.length) continue;
        const fragment = document.createDocumentFragment();
        let position = 0;
        for (const match of matches) {
          const entry = forms.get(match[0].toLocaleLowerCase());
          fragment.append(text.data.slice(position, match.index));
          const term = button(match[0], () => showDefinition(entry, context), 'term-link');
          term.setAttribute('aria-label', 'Define ' + match[0]);
          term.setAttribute('aria-haspopup', 'dialog');
          fragment.append(term);
          found.set(entry.id, entry);
          position = match.index + match[0].length;
        }
        fragment.append(text.data.slice(position));
        text.replaceWith(fragment);
      }
    }
    return [...found.values()];
  }

  function attach(root, context, targets, host) {
    const textTargets = [...targets];
    const panel = node('section', '', 'reading-study-tools');
    panel.setAttribute('aria-label', 'Reading tools');
    const guide = studyGuides[context.key];
    if (guide) panel.append(argumentPanel(guide, textTargets));
    const terms = annotateTerms(textTargets, context);
    if (terms.length) {
      const glossary = disclosure('Terms in this reading');
      const links = node('div', '', 'term-list');
      for (const term of terms) links.append(button(term.term, () => showDefinition(term, context)));
      glossary.append(links);
      panel.append(glossary);
    }
    panel.append(captureForm(context, textTargets));
    if (guide) panel.append(recallPanel(context, guide));
    host.after(panel);
    return panel;
  }

  function splitTags(text) {
    return [...new Set(text.split(',').map((tag) => tag.trim()).filter(Boolean))].slice(0, 12);
  }

  function sourceLink(entry) {
    const anchor = node('a', 'Open reading', 'read-link');
    anchor.href = entry.route;
    return anchor;
  }

  const themeKey = tag => tag.trim().toLocaleLowerCase();

  function themeButton(label, key, className) {
    const control = button(label, () => {
      notebookTheme = key;
      renderNotebook();
      get('notebook-themes').querySelector('[aria-pressed="true"]')?.focus();
    }, className);
    control.setAttribute('aria-pressed', String(notebookTheme === key));
    return control;
  }

  function renderThemes(entries) {
    const labels = new Map();
    for (const entry of entries) {
      for (const tag of entry.tags || []) {
        const key = themeKey(tag);
        if (key && !labels.has(key)) labels.set(key, tag.trim());
      }
    }
    if (!labels.has(notebookTheme)) notebookTheme = '';
    const themes = get('notebook-themes');
    themes.hidden = !labels.size;
    if (!labels.size) {
      themes.replaceChildren();
      return '';
    }
    const ordered = [...labels].sort((a, b) => a[1].localeCompare(b[1]));
    themes.replaceChildren(themeButton('All themes', '', 'chip'),
      ...ordered.map(([key, label]) => themeButton(label, key, 'chip')));
    return labels.get(notebookTheme) || '';
  }

  function notebookCard(entry) {
    const article = node('article', '', 'notebook-card');
    const head = node('header', '', 'notebook-card-head');
    head.append(node('p', [entry.author, entry.section].filter(Boolean).join(', '), 'notebook-source'), node('h2', entry.title));
    article.append(head);
    if (entry.quote) article.append(node('blockquote', entry.quote));
    if (entry.prompt) article.append(node('p', entry.prompt, 'notebook-prompt'));
    // The note reads as text; the form only opens when the reader asks to edit.
    const reading = node('div', '', 'notebook-reading');
    if (entry.note) reading.append(node('p', entry.note, 'notebook-note'));
    if (entry.objection) reading.append(node('p', 'A question or objection', 'notebook-label'), node('p', entry.objection, 'notebook-objection'));
    if (entry.tags?.length) {
      const tags = node('div', '', 'notebook-tags');
      tags.append(...entry.tags.filter(tag => themeKey(tag))
        .map(tag => themeButton(tag, themeKey(tag), 'chip')));
      reading.append(tags);
    }
    article.append(reading);
    const form = node('form', '', 'notebook-edit');
    form.hidden = Boolean(entry.note);
    const note = field(entry.kind === 'recall' ? 'Your explanation' : 'Your interpretation or note', entry.note, true);
    const objection = field('A question or objection', entry.objection || '', true);
    const tags = field('Themes, separated by commas', (entry.tags || []).join(', '));
    const status = node('p', '', 'study-status');
    status.setAttribute('role', 'status');
    const save = node('button', 'Save changes', 'secondary-button');
    save.type = 'submit';
    form.append(note.wrapper, objection.wrapper, tags.wrapper, save);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = statusText(saveEntry({ ...entry, note: note.input.value.trim(),
        objection: objection.input.value.trim(), tags: splitTags(tags.input.value) }));
      if (entry.id.startsWith('reflection/')) {
        preferences.notes[entry.id.slice(11)] = note.input.value;
        persist();
      }
      // Show the saved note as text again.
      renderNotebook();
      get('notebook-status').textContent = message;
    });
    const actions = node('div', '', 'notebook-actions');
    const edit = button(form.hidden ? 'Edit note' : 'Close editor', () => {
      form.hidden = !form.hidden;
      reading.hidden = !form.hidden;
      edit.textContent = form.hidden ? 'Edit note' : 'Close editor';
      if (!form.hidden) note.input.focus();
    }, 'btn-ghost');
    if (form.hidden === false) reading.hidden = true;
    actions.append(sourceLink(entry), edit, button('Copy citation', async () => {
      try {
        await navigator.clipboard.writeText(citation(entry));
        status.textContent = 'Citation copied.';
      } catch {
        status.textContent = citation(entry);
      }
    }), button('Remove note', () => {
      loadNotebook();
      undoEntry = entry;
      notebook.entries = notebook.entries.filter((item) => item.id !== entry.id);
      const persisted = writeStorage(notebookKey, notebook);
      notebookPersistent = persisted;
      renderNotebook();
      get('notebook-status').textContent = persisted ? 'Note removed. You can undo this.' : 'Note removed for this visit. You can undo this.';
    }));
    article.append(form, actions, status);
    return article;
  }

  function renderNotebook() {
    const state = loadNotebook();
    const filter = notebookFilter.trim().toLocaleLowerCase();
    const theme = renderThemes(state.entries);
    const entries = state.entries.filter((entry) => {
      if (theme && !entry.tags?.some(tag => themeKey(tag) === notebookTheme)) return false;
      return [entry.title, entry.author, entry.work, entry.quote,
        entry.note, entry.objection, ...(entry.tags || [])].filter(Boolean).join(' ').toLocaleLowerCase().includes(filter);
    });
    get('notebook-list').replaceChildren(...entries.map(notebookCard));
    get('notebook-count').textContent = theme || filter
      ? entries.length + (entries.length === 1 ? ' note' : ' notes') + (theme ? ' tagged “' + theme + '”' : ' found')
      : state.entries.length + (state.entries.length === 1 ? ' note' : ' notes') + ', saved on this device';
    get('notebook-empty-card').hidden = entries.length > 0;
    get('notebook-empty-card').querySelector('.btn').hidden = Boolean(filter || theme);
    get('notebook-empty').textContent = theme ? 'No notes in this theme match your search.' : filter ? 'No notes match “' + filter.trim() + '”. Try one word, or a thinker’s name.' : 'Notes you write while reading appear here. Highlight a passage or save a reflection to add one.';
    get('notebook-export').disabled = state.entries.length === 0;
    get('notebook-undo').hidden = !undoEntry;
    return get('notebook-title');
  }

  function notebookMarkdown() {
    const entries = loadNotebook().entries;
    return ['# Grove reading notebook', '', ...entries.flatMap((entry) => [
      '## ' + entry.title, '', entry.prompt || '', '',
      entry.quote ? '> ' + entry.quote.replace(/\n/g, '\n> ') : '', '',
      entry.note, '', entry.objection ? 'Question or objection\n\n' + entry.objection : '', '',
      entry.tags?.length ? 'Themes — ' + entry.tags.join(', ') : '', '', citation(entry),
      '\nReading — ' + new URL(entry.route, location.href).href, '', '---', ''
    ])].join('\n');
  }

  function exportNotebook() {
    const content = notebookMarkdown();
    const title = node('h2', 'Export notebook');
    title.id = 'notebook-export-title';
    const text = node('textarea', '', 'export-text');
    text.value = content;
    text.readOnly = true;
    text.rows = 12;
    text.setAttribute('aria-label', 'Notebook export text');
    const status = node('p', '', 'study-status');
    status.setAttribute('role', 'status');
    const actions = node('div', '', 'notebook-actions');
    actions.append(button('Download Markdown', () => {
      const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
      const link = node('a');
      link.href = url;
      link.download = 'pages-reading-notebook.md';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Download requested. You can also copy the text below.';
    }), button('Copy notebook text', async () => {
      try {
        await navigator.clipboard.writeText(content);
        status.textContent = 'Notebook text copied.';
      } catch {
        text.focus();
        text.select();
        status.textContent = 'The export text is selected. Use your device’s Copy command.';
      }
    }), button('Close export', () => exportDialog.close()));
    exportDialog.replaceChildren(title, node('p', 'Your notes, quotations, themes, and source references are included.', 'study-hint'), actions, text, status);
    exportDialog.showModal();
  }

  function validSettings(value) {
    return {
      size: [16, 18, 20, 22, 24, 26].includes(Number(value.size)) ? Number(value.size) : defaults.size,
      spacing: [1.5, 1.65, 1.9, 2.2].includes(Number(value.spacing)) ? Number(value.spacing) : defaults.spacing,
      width: ['compact', 'comfortable', 'wide'].includes(value.width) ? value.width : defaults.width,
      theme: ['light', 'dark', 'system'].includes(value.theme) ? value.theme : defaults.theme
    };
  }

  function applySettings(value) {
    const settings = validSettings(value);
    const root = document.documentElement;
    root.style.setProperty('--reading-size', settings.size + 'px');
    root.style.setProperty('--reading-spacing', settings.spacing);
    root.dataset.readingWidth = settings.width;
    root.dataset.appearance = settings.theme === 'system'
      ? matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' : settings.theme;
    document.querySelector('meta[name="theme-color"]').content = root.dataset.appearance === 'dark' ? '#0E0F12' : '#F3F2EE';
    for (const name of Object.keys(defaults)) get('setting-' + name).value = String(settings[name]);
    return settings;
  }

  function init() {
    loadNotebook();
    if (!notebook.migrated) {
      for (const [id, note] of Object.entries(preferences.notes)) {
        const reading = readings.find((item) => item.id === id);
        if (reading && typeof note === 'string' && note.trim() && !notebook.entries.some((entry) => entry.id === 'reflection/' + id)) {
          notebook.entries.push({ ...readingContext(reading), id: 'reflection/' + id, kind: 'reflection',
            quote: '', note, objection: '', tags: [], created: new Date().toISOString() });
        }
      }
      notebook.migrated = true;
      notebookPersistent = writeStorage(notebookKey, notebook);
    }
    glossaryDialog = node('dialog', '', 'reading-dialog glossary-dialog');
    glossaryDialog.setAttribute('aria-labelledby', 'glossary-dialog-title');
    document.body.append(glossaryDialog);
    exportDialog = node('dialog', '', 'reading-dialog notebook-export-dialog');
    exportDialog.setAttribute('aria-labelledby', 'notebook-export-title');
    document.body.append(exportDialog);
    const settings = get('reading-settings-dialog');
    get('reading-settings-button').addEventListener('click', () => settings.showModal());
    get('reading-settings-close').addEventListener('click', () => settings.close());
    applySettings(readStorage(settingsKey, defaults));
    settings.addEventListener('change', () => {
      const value = Object.fromEntries(Object.keys(defaults).map((name) => [name, get('setting-' + name).value]));
      const persisted = writeStorage(settingsKey, applySettings(value));
      get('settings-status').textContent = persisted ? 'Reading preferences saved.' : 'Applied for this visit.';
    });
    get('reading-settings-reset').addEventListener('click', () => {
      applySettings(defaults);
      get('settings-status').textContent = writeStorage(settingsKey, defaults) ? 'Default preferences restored.' : 'Defaults applied for this visit.';
    });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applySettings(readStorage(settingsKey, defaults)));
    get('notebook-search').addEventListener('input', (event) => {
      notebookFilter = event.target.value;
      renderNotebook();
    });
    get('notebook-export').addEventListener('click', exportNotebook);
    get('notebook-undo').addEventListener('click', () => {
      if (!undoEntry) return;
      const persisted = saveEntry(undoEntry);
      undoEntry = null;
      renderNotebook();
      get('notebook-status').textContent = statusText(persisted);
    });
    window.addEventListener('storage', ({ key }) => {
      if (key === notebookKey && location.hash.startsWith('#notebook')) renderNotebook();
      if (key === settingsKey) applySettings(readStorage(settingsKey, defaults));
    });
  }

  return { init, attach, readingContext, pathContext, syncReflection, renderNotebook };
})();
