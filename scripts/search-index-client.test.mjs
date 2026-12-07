import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSearchIndex, resolveInitialSearchEntries } from '../lib/search-index-client.mjs';

test('resolveInitialSearchEntries resets to new locale cache or empty array without leaking previous language', () => {
  const zhEntries = [{ title: '功能单位', text: '服务参照', url: '/zh/concepts/#cn-fu', kind: '概念' }];
  const enEntries = [{ title: 'Functional unit', text: 'Service reference', url: '/en/concepts/#cn-fu', kind: 'Concept' }];
  const cache = { zh: zhEntries };

  assert.deepEqual(resolveInitialSearchEntries('zh', [], cache), zhEntries);
  // Switching to EN before EN index is loaded returns [] instead of prior ZH entries.
  assert.deepEqual(resolveInitialSearchEntries('en', [], cache), []);

  cache.en = enEntries;
  assert.deepEqual(resolveInitialSearchEntries('en', [], cache), enEntries);
  assert.deepEqual(resolveInitialSearchEntries('zh', [], cache), zhEntries);

  // Explicit initialEntries override cache.
  assert.deepEqual(resolveInitialSearchEntries('en', zhEntries, cache), zhEntries);
});

test('loadSearchIndex rejects non-2xx and malformed responses without poisoning cache, allowing retry', async () => {
  const cache = {};
  const calls = [];
  const enEntries = [{ title: 'Allocation', text: 'Multifunctionality', url: '/en/docs/allocation/', kind: 'Topic' }];

  const responses = [
    { ok: false, status: 503, json: async () => [] },
    { ok: true, status: 200, json: async () => ({ notAnArray: true }) },
    { ok: true, status: 200, json: async () => enEntries },
  ];
  const fetchImpl = async url => {
    calls.push(url);
    return responses.shift();
  };

  // First request fails with 503 -> throws and does not populate cache.
  await assert.rejects(
    () => loadSearchIndex('en', { cache, fetchImpl }),
    /Failed to load search index for en \(503\)/,
  );
  assert.equal(Object.hasOwn(cache, 'en'), false);

  // Second request returns non-array -> throws and does not populate cache.
  await assert.rejects(
    () => loadSearchIndex('en', { cache, fetchImpl }),
    /Invalid search index payload for en/,
  );
  assert.equal(Object.hasOwn(cache, 'en'), false);

  // Retry succeeds -> returns entries and caches them.
  const loaded = await loadSearchIndex('en', { cache, fetchImpl });
  assert.deepEqual(loaded, enEntries);
  assert.deepEqual(cache.en, enEntries);
  assert.deepEqual(calls, [
    '/downloads/search-index-en.json',
    '/downloads/search-index-en.json',
    '/downloads/search-index-en.json',
  ]);

  // Subsequent load hits cache without fetching again.
  const cached = await loadSearchIndex('en', { cache, fetchImpl });
  assert.deepEqual(cached, enEntries);
  assert.equal(calls.length, 3);
});
