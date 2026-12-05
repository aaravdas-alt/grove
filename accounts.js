'use strict';

const accounts = (() => {
  const keys = ['philosophy-in-pages-v1', 'pages-notebook-v1', 'pages-reading-settings-v1', 'pages-path-reflections-v1'];
  const guestKey = 'pages-guest-data-v1';
  const ownerKey = 'pages-account-owner-v1';
  const levels = { beginner: 'Beginner', familiar: 'Some familiarity', experienced: 'Experienced' };
  let user = null;
  let baseline = {};
  let pending = {};
  let saving;
  let timer;
  let dialog;
  let status;
  let button;
  let available = false;

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }
  function remove(key) { try { localStorage.removeItem(key); } catch {} }
  function localState() { return Object.fromEntries(keys.map(key => [key, read(key, null)])); }
  function applyState(state) {
    for (const key of keys) {
      if (state[key] == null) remove(key);
      else write(key, state[key]);
    }
  }
  function guest() {
    if (read(ownerKey, null)) applyState(read(guestKey, {}));
    remove(ownerKey);
  }
  async function request(path, body) {
    const response = await fetch('/api/account' + path, {
      signal: AbortSignal.timeout(15000),
      method: body === undefined ? 'GET' : 'POST', credentials: 'same-origin',
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    let result;
    try { result = await response.json(); } catch { throw new Error('Accounts are unavailable. Please try again later.'); }
    if (!response.ok) throw new Error(result.error || 'Please try again.');
    return result;
  }
  function records(state) {
    const output = {};
    const pref = state[keys[0]] || {};
    for (const id of pref.saved || []) output['saved:' + id] = true;
    for (const [id, note] of Object.entries(pref.notes || {})) output['notes:' + id] = note;
    for (const [id, progress] of Object.entries(pref.paths || {})) output['paths:' + id] = progress;
    for (const entry of state[keys[1]]?.entries || []) output['notebook:' + entry.id] = entry;
    if (state[keys[1]]?.migrated) output['meta:migrated'] = true;
    if (state[keys[2]]) output['settings:reading'] = state[keys[2]];
    for (const [id, value] of Object.entries(state[keys[3]] || {})) output['reflections:' + id] = value;
    return output;
  }
  function stateFrom(values) {
    const prefs = { saved: [], notes: {}, paths: {} };
    const notebook = { entries: [], migrated: Boolean(values['meta:migrated']) };
    const reflections = {};
    for (const [key, value] of Object.entries(values)) {
      const split = key.indexOf(':');
      const group = key.slice(0, split);
      const id = key.slice(split + 1);
      if (['__proto__', 'constructor', 'prototype'].includes(id)) continue;
      if (group === 'saved' && value) prefs.saved.push(id);
      if (group === 'notes') prefs.notes[id] = value;
      if (group === 'paths') prefs.paths[id] = value;
      if (group === 'notebook') notebook.entries.push(value);
      if (group === 'reflections') reflections[id] = value;
    }
    return { [keys[0]]: prefs, [keys[1]]: notebook,
      [keys[2]]: values['settings:reading'] || null, [keys[3]]: reflections };
  }
  function pendingKey() { return 'pages-account-pending:' + user.username; }
  function message(text) { if (status) status.textContent = text; }
  function capture() {
    if (!user) return;
    const next = records(localState());
    for (const key of new Set([...Object.keys(next), ...Object.keys(baseline)])) {
      if (JSON.stringify(next[key]) !== JSON.stringify(baseline[key])) pending[key] = next[key] ?? null;
    }
    baseline = next;
    write(pendingKey(), pending);
    message('Saving progress…');
    clearTimeout(timer);
    timer = setTimeout(() => { flush().catch(() => {}); }, 600);
  }
  async function flush() {
    if (!user) return;
    if (saving) { await saving; return flush(); }
    if (!Object.keys(pending).length) return;
    const current = Object.entries(pending).slice(0, 100);
    saving = request('/state', { operations: current.map(([key, value]) => ({ key, value })) });
    try {
      await saving;
      for (const [key, value] of current) {
        if (JSON.stringify(pending[key]) === JSON.stringify(value)) delete pending[key];
      }
      write(pendingKey(), pending);
      message('Progress saved to your account.');
    } catch (error) {
      message(error.message + ' Your changes are kept on this device. Use Retry sync.');
      throw error;
    } finally { saving = null; }
    if (Object.keys(pending).length) await flush();
  }
  async function initialize() {
    try {
      const result = await request('');
      user = result.user;
      if (!user) {
        guest();
        available = true;
        return;
      }
      if (!read(ownerKey, null)) write(guestKey, localState());
      pending = read(pendingKey(), {});
      await flush();
      const resultState = await request('/state');
      baseline = resultState.records;
      applyState(stateFrom(baseline));
      write(ownerKey, user.username);
      document.documentElement.dataset.experience = user.experience;
      available = true;
    } catch (error) {
      user = null;
      guest();
      message(error.message);
    }
  }
  const enabled = document.documentElement.dataset.accounts === 'enabled';
  const ready = enabled ? initialize() : Promise.resolve();

  function node(tag, text, className) {
    const value = document.createElement(tag);
    if (text) value.textContent = text;
    if (className) value.className = className;
    return value;
  }
  function field(form, labelText, name, type, autocomplete) {
    const label = node('label', labelText);
    const input = node('input');
    input.name = name;
    input.type = type;
    input.id = 'account-' + name;
    input.required = true;
    input.autocomplete = autocomplete || 'off';
    if (name === 'username') {
      input.minLength = 3; input.maxLength = 24;
      input.pattern = '[A-Za-z0-9_]{3,24}';
      input.autocapitalize = 'none';
      input.spellcheck = false;
    }
    if (name === 'password') { input.minLength = 15; input.maxLength = 128; }
    label.htmlFor = input.id;
    form.append(label, input);
    return input;
  }
  function levelField(form) {
    const label = node('label', 'Experience level');
    label.htmlFor = 'account-level';
    const select = node('select');
    select.id = 'account-level';
    select.name = 'experience';
    for (const [value, text] of Object.entries(levels)) {
      const option = node('option', text);
      option.value = value;
      select.append(option);
    }
    form.append(label, select);
    const explanation = node('p', 'Choose how familiar you are with reading philosophy. You can change this later.');
    explanation.id = 'account-level-help';
    select.setAttribute('aria-describedby', explanation.id);
    form.append(explanation);
    return select;
  }
  function action(text, run, className = 'secondary-button') {
    const b = node('button', text, className);
    b.type = 'button';
    b.addEventListener('click', run);
    return b;
  }
  async function submit(form, work) {
    const buttons = form.querySelectorAll('button');
    buttons.forEach(b => { b.disabled = true; });
    message('Working…');
    try { await work(); } catch (error) { message(error.message); }
    finally { buttons.forEach(b => { b.disabled = false; }); }
  }
  function recoveryScreen(code) {
    const heading = node('h3', 'Save your recovery code');
    const label = node('label', 'Recovery code');
    const input = node('input');
    input.id = 'account-recovery-code';
    label.htmlFor = input.id;
    input.readOnly = true;
    input.value = code;
    input.addEventListener('click', () => input.select());
    const next = action('I saved my code', () => location.reload(), 'primary');
    dialog.querySelector('.account-body').replaceChildren(heading,
      node('p', 'Keep this code somewhere private. You’ll need it to reset a forgotten password. A new code replaces the old one after a reset.'),
      label, input, next);
    message('Your account is ready.');
  }
  function render(mode = 'login') {
    const body = node('div', '', 'account-body');
    const title = node('h2', user ? 'Your account' : mode === 'signup' ? 'Create your Grove account' : mode === 'recover' ? 'Reset your password' : 'Sign in to Grove');
    title.id = 'account-title';
    title.tabIndex = -1;
    const close = action('Close', () => { if (!dialog.dataset.recovery) dialog.close(); });
    const header = node('div', '', 'account-dialog-header');
    header.append(title, close);
    status = node('p', '', 'account-status');
    status.setAttribute('role', 'status');
    dialog.replaceChildren(header, body, status);
    if (dialog.open) title.focus({ preventScroll: true });
    if (!available) {
      const explanation = enabled
        ? 'Sign-in is temporarily unavailable. Your notes and lesson progress are saved in this browser.'
        : 'Grove accounts aren’t available yet. Your notes and lesson progress are saved in this browser.';
      body.append(node('p', explanation, 'account-intro'), action('Continue browsing', () => dialog.close(), 'primary'));
      return;
    }
    if (user) {
      body.append(node('p', 'Signed in as ' + user.username));
      const form = node('form');
      const level = levelField(form);
      level.value = user.experience;
      const save = node('button', 'Save experience level', 'primary');
      form.append(save);
      form.addEventListener('submit', e => { e.preventDefault(); submit(form, async () => {
        const result = await request('/profile', { experience: level.value });
        user = result.user;
        document.documentElement.dataset.experience = user.experience;
        message('Experience level saved.');
      }); });
      const recommendations = {
        beginner: ['Start with a short reading', '#read/examined-life'],
        familiar: ['Continue with a guided reading', '#read/what-can-i-know'],
        experienced: ['Read Camus with context', '#path/absurdism/1']
      };
      const [text, href] = recommendations[user.experience];
      const link = node('a', text, 'read-link'); link.href = href;
      link.addEventListener('click', () => dialog.close());
      body.append(form, link, action('Retry sync', () => submit(body, async () => { await flush(); message('Progress saved to your account.'); })),
        action('Sign out', () => submit(body, async () => {
          await flush();
          await request('/logout', {});
          user = null;
          guest();
          location.reload();
        })));
      message(Object.keys(pending).length ? 'You have changes waiting to sync.' : 'Your progress syncs with this account.');
      return;
    }
    const form = node('form');
    field(form, 'Username', 'username', 'text', 'username');
    body.append(node('p', 'Use 3–24 letters, numbers, or underscores for your username.'));
    if (mode === 'recover') field(form, 'Recovery code', 'recovery', 'text');
    const password = field(form, mode === 'recover' ? 'New password' : 'Password', 'password', 'password', mode === 'login' ? 'current-password' : 'new-password');
    if (mode !== 'login') form.append(node('p', 'Use a password or passphrase with at least 15 characters.'));
    if (mode === 'signup') levelField(form);
    let include;
    if (mode !== 'recover') {
      const label = node('label', '', 'account-import');
      include = node('input'); include.type = 'checkbox';
      label.append(include, node('span', 'Include readings, notes, and reflections saved on this device'));
      form.append(label);
    }
    const send = node('button', mode === 'signup' ? 'Create account' : mode === 'recover' ? 'Reset password' : 'Sign in', 'primary');
    form.append(send);
    form.addEventListener('submit', e => {
      e.preventDefault();
      submit(form, async () => {
        const payload = Object.fromEntries(new FormData(form));
        const guestRecords = include?.checked ? records(localState()) : {};
        const result = await request('/' + mode, payload);
        password.value = '';
        user = result.user;
        if (!read(ownerKey, null)) write(guestKey, localState());
        if (include?.checked) {
          pending = { ...read(pendingKey(), {}), ...guestRecords };
          write(pendingKey(), pending);
        }
        // Switch only after the server has authenticated the account.
        // Cloud state is loaded on the next page load.
        if (result.recovery) {
          await flush();
          user = null;
          dialog.dataset.recovery = 'true';
          recoveryScreen(result.recovery);
        } else location.reload();
      });
    });
    body.append(form);
    const switches = node('div', '', 'account-switches');
    switches.append(action(mode === 'signup' ? 'Already have an account? Sign in' : 'Create an account', () => render(mode === 'signup' ? 'login' : 'signup')),
      action(mode === 'recover' ? 'Back to sign in' : 'Forgot password?', () => render(mode === 'recover' ? 'login' : 'recover')));
    body.append(switches);
  }
  function init() {
    button = document.getElementById('account-button');
    dialog = node('dialog', '', 'account-dialog');
    dialog.id = 'account-dialog';
    dialog.setAttribute('aria-labelledby', 'account-title');
    document.body.append(dialog);
    dialog.addEventListener('cancel', e => { if (dialog.dataset.recovery) e.preventDefault(); });
    button.addEventListener('click', () => { render(); dialog.showModal(); });
    button.querySelector('.account-button-label').textContent = user ? 'Account' : 'Sign in';
    button.disabled = false;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flush().catch(() => {});
    });
    window.addEventListener('storage', e => {
      if (e.key === ownerKey) location.reload();
    });
    window.addEventListener('online', () => flush().catch(() => {}));
  }
  return { ready, init, capture, flush, read, write, get user() { return user; } };
})();
