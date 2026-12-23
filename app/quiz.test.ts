import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { getWinners, isComplete, isValidDetails } from './quiz.ts';

test('requires all eight answers', () => {
  assert.equal(isComplete(['visual', 'auditori']), false);
  assert.equal(isComplete(Array(8).fill('visual')), true);
});

test('returns a single winner or both winners in a 3–3–2 tie', () => {
  assert.deepEqual(getWinners(['visual','visual','visual','visual','auditori','auditori','kinestetik','kinestetik']), ['visual']);
  assert.deepEqual(getWinners(['visual','visual','visual','auditori','auditori','auditori','kinestetik','kinestetik']), ['visual','auditori']);
});

test('requires a nonblank name and a reasonably valid email', () => {
  assert.equal(isValidDetails(' ', 'a@example.com'), false);
  assert.equal(isValidDetails('Ani', 'invalid'), false);
  assert.equal(isValidDetails('Ani', 'ani@example.com'), true);
});
