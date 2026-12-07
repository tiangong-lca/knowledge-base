import assert from 'node:assert/strict';
import test from 'node:test';
import {
  add,
  decimal,
  divide,
  exactResult,
  fixed,
  multiply,
  rational,
  result,
  subtract,
} from './exact-rational.mjs';

test('rational normalizes signs, reduces fractions, and rejects zero denominator', () => {
  assert.deepEqual(rational(6n, 8n), [3n, 4n]);
  assert.deepEqual(rational(6n, -8n), [-3n, 4n]);
  assert.deepEqual(rational(-6n, -8n), [3n, 4n]);
  assert.deepEqual(rational(0n, -5n), [0n, 1n]);
  assert.throws(() => rational(1n, 0n), /zero denominator/);
});

test('decimal parses exact finite decimal strings and rejects malformed inputs', () => {
  assert.deepEqual(decimal('0'), [0n, 1n]);
  assert.deepEqual(decimal('-0'), [0n, 1n]);
  assert.deepEqual(decimal('-0.00'), [0n, 1n]);
  assert.deepEqual(decimal('28.1'), [281n, 10n]);
  assert.deepEqual(decimal('-0.5'), [-1n, 2n]);
  assert.deepEqual(decimal('.5'), [1n, 2n]);
  assert.deepEqual(decimal('-.139686'), [-69843n, 500000n]);
  assert.deepEqual(decimal('12.340'), [617n, 50n]);

  for (const bad of ['1.2.3', '', '-', '.', '-.', '1.', '-1.', ' 1.2', '1.2 ', '1e5', '+1.2', '--1', 'abc', null, undefined, 1.2]) {
    assert.throws(() => decimal(bad), TypeError, `expected decimal(${JSON.stringify(bad)}) to throw`);
  }
});

test('arithmetic, fixed rounding, and exactResult formatting work across terminating and repeating fractions', () => {
  const half = decimal('0.5');
  const third = rational(1n, 3n);
  assert.deepEqual(add(half, third), [5n, 6n]);
  assert.deepEqual(subtract(half, third), [1n, 6n]);
  assert.deepEqual(multiply(half, decimal('-4')), [-2n, 1n]);
  assert.deepEqual(divide(half, rational(1n, 4n)), [2n, 1n]);
  assert.throws(() => divide(half, rational(0n, 1n)), /zero denominator/);

  assert.equal(fixed(rational(1n, 2n), 0), '1');
  assert.equal(fixed(rational(-1n, 2n), 0), '-1');
  assert.equal(fixed(rational(-1n, 1000n), 2), '0.00');
  assert.deepEqual(exactResult(rational(3n, 8n)), { exact: '0.375', numerator: '3', denominator: '8' });
  assert.deepEqual(exactResult(rational(2n, 3n)), { exact: '2/3', numerator: '2', denominator: '3' });
  assert.deepEqual(result(rational(2n, 3n)), { exact: '2/3', numerator: '2', denominator: '3', fixed6: '0.666667' });
});
