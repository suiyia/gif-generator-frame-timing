const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of [
    '84, 84, 84, 354',
    '100, 100, 400',
    '42, 42, 42, 42, 42, 42',
  ]) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), '2,0'])
    assert.throws(() => run(sample));
});
test('GIF frame timing boundaries', () => {
  assert.equal(run('5, 15, 25').value, '60 ms');
  assert.throws(() => run('655360'));
});
