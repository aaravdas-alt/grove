'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');
const path = require('node:path');
const context = vm.createContext({document: {querySelectorAll: () => []}});
for (const file of ['path-lessons.js', 'reading-paths.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
}
vm.runInContext(fs.readFileSync(path.join(__dirname, '../starting-quiz.js'), 'utf8'), context);
const {startingQuiz, readingPaths} = vm.runInContext('({startingQuiz, readingPaths})', context);

test('every quiz answer combination recommends three distinct published philosophy paths', () => {
  const winners = new Set();
  for (let combination = 0; combination < 1024; combination++) {
    let value = combination;
    const answers = Array.from({length: 5}, () => {
      const answer = value % 4;
      value = Math.floor(value / 4);
      return answer;
    });
    const ranked = startingQuiz.rank(answers);
    assert.equal(new Set(ranked.slice(0, 3)).size, 3);
    for (const id of ranked) assert.ok(readingPaths.find(path => path.id === id)?.steps.length, id);
    winners.add(ranked[0]);
  }
  assert.equal(winners.size, readingPaths.length);
});
