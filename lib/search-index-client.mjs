/**
 * @typedef {{ title: string; text: string; url: string; kind: string }} SearchEntry
 */

/**
 * Resolve entries synchronously for the active locale so switching languages
 * never leaks entries from a previously viewed locale.
 *
 * @param {string} lang
 * @param {readonly SearchEntry[]} initialEntries
 * @param {Partial<Record<string, SearchEntry[]>>} cache
 * @returns {SearchEntry[]}
 */
export function resolveInitialSearchEntries(lang, initialEntries, cache) {
  if (initialEntries.length > 0) return [...initialEntries];
  const cached = cache[lang];
  return Array.isArray(cached) ? cached : [];
}

/**
 * Fetch the static search index for `lang`. Throws on non-2xx responses or
 * malformed payloads without poisoning `cache[lang]`.
 *
 * @param {string} lang
 * @param {{
 *   cache?: Partial<Record<string, SearchEntry[]>>;
 *   fetchImpl?: typeof fetch;
 *   signal?: AbortSignal;
 * }} [options]
 * @returns {Promise<SearchEntry[]>}
 */
export async function loadSearchIndex(lang, { cache, fetchImpl = fetch, signal } = {}) {
  const cached = cache?.[lang];
  if (Array.isArray(cached)) return cached;
  const res = await fetchImpl(`/downloads/search-index-${lang}.json`, signal ? { signal } : undefined);
  if (!res.ok) {
    throw new Error(`Failed to load search index for ${lang} (${res.status})`);
  }
  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new TypeError(`Invalid search index payload for ${lang}`);
  }
  if (cache) cache[lang] = data;
  return data;
}
