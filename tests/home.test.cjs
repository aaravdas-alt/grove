'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const home = html.slice(html.indexOf('<div id="home"'), html.indexOf('<div id="library"'));

test('Home preserves the original editorial landing page and new learning entrances', () => {
  for (const id of ['hero-title', 'now-reading', 'home-quote', 'demo-passages', 'demo-notes',
    'home-starting-quiz', 'home-rail', 'home-stats', 'teaser', 'home-questions', 'closer-title']) {
    assert.match(home, new RegExp('id="' + id + '"'));
  }
  assert.match(home, /class="arch"><img src="philosopher\.jpg\?v=grove-\d+"/);
  assert.ok(fs.existsSync(path.join(root, 'philosopher.jpg')));
  for (const destination of ['library', 'paths', 'tree', 'curriculum', 'read/examined-life']) {
    assert.ok(home.includes('href="#' + destination + '"'), destination);
  }
  assert.equal(new Set([...html.matchAll(/\?v=(grove-\d+)/g)].map(match => match[1])).size, 1);
  assert.ok(html.includes('data-starting-quiz'));
});
