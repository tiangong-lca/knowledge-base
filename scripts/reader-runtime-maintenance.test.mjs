import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { inspectReadableBookEdition, sha256 } from './reader-current-edition.mjs';
import { readReadableBookFiles, readReadableBookHistoryFiles } from './reader-current-edition-files.mjs';

const currentManifestSha = '2f75f7f6244349d952882c902fcce24da7c6ad129ca9a131542574ce2f4927cd';
const priorFumadocsManifestSha = 'c73d9a07c6ea73319751f17891b2834fa5cfd6c5400d6013647464254e55574b';
const previousManifestSha = '32f212e1ee0a98cf915427d99096728afacce1c285b72d14e20f6473cd2c938b';
const stylingManifestSha = '24971188eceb36fa984f9abf64c296347952200e6bc1338ceecb409ec989c30b';
const checkpointManifestSha = '49fc65f45e5908fa0ad7d86c19cdf8266709d754af3754665f545c0af47b500a';
const historicalManifestSha = '6c45509459669d6cf9bb739b3fdce9c189c18ab836748ea6fe5ee0d86aec7d7d';

test('security, styling, and fumadocs maintenance preserves actual source bytes and only projects authorized manifests for editorial replay', async () => {
  const manifest = await readFile(new URL('../package.json', import.meta.url));
  assert.equal(sha256(manifest), currentManifestSha);
  const priorFumadocsManifest = Buffer.from(manifest.toString()
    .replace('"fumadocs-core": "16.20.1"', '"fumadocs-core": "16.19.9"')
    .replace('"fumadocs-ui": "16.20.1"', '"fumadocs-ui": "16.19.9"')
    .replace('"postcss": "8.5.34"', '"postcss": "8.5.33"'));
  assert.equal(sha256(priorFumadocsManifest), priorFumadocsManifestSha);
  const previousManifest = Buffer.from(priorFumadocsManifest.toString()
    .replace('"fumadocs-core": "16.19.9"', '"fumadocs-core": "16.19.7"')
    .replace('"fumadocs-ui": "16.19.9"', '"fumadocs-ui": "16.19.7"')
    .replace('"@types/react": "19.3.3"', '"@types/react": "19.3.0"'));
  assert.equal(sha256(previousManifest), previousManifestSha);
  const stylingManifest = Buffer.from(previousManifest.toString()
    .replace('"fumadocs-core": "16.19.7"', '"fumadocs-core": "16.17.10"')
    .replace('"fumadocs-ui": "16.19.7"', '"fumadocs-ui": "16.17.10"')
    .replace('"fumadocs-mdx": "15.6.4"', '"fumadocs-mdx": "15.4.10"'));
  assert.equal(sha256(stylingManifest), stylingManifestSha);
  const checkpointManifest = Buffer.from(stylingManifest.toString()
    .replace('"@tailwindcss/postcss": "4.3.5"', '"@tailwindcss/postcss": "4.3.4"')
    .replace('"tailwindcss": "4.3.5"', '"tailwindcss": "4.3.4"')
    .replace('"postcss": "8.5.33"', '"postcss": "8.5.32"'));
  assert.equal(sha256(checkpointManifest), checkpointManifestSha);
  const [catalog, readings, literature] = await Promise.all([
    readFile(new URL('../knowledge/catalog.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../knowledge/research/readings.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../knowledge/research/literature-map.json', import.meta.url), 'utf8').then(JSON.parse),
  ]);
  const directory = await mkdtemp(join(tmpdir(), 'knowledge-runtime-maintenance-'));
  try {
    await mkdir(join(directory, 'content'));
    await mkdir(join(directory, 'knowledge/cases'), { recursive: true });
    // The raw loader also reads the current mutable publication files.
    const mutableFiles = [
      'config/book-edition.json', 'config/reader-numbering.json',
      'components/teaching-case-client.tsx', 'components/joint-production-case.tsx', 'app/global.css',
    ];
    for (const path of mutableFiles) {
      await mkdir(join(directory, path, '..'), { recursive: true });
      await writeFile(join(directory, path), await readFile(new URL(`../${path}`, import.meta.url)));
    }
    const variants = [
      [manifest, historicalManifestSha],
      [priorFumadocsManifest, historicalManifestSha],
      [previousManifest, historicalManifestSha],
      [stylingManifest, historicalManifestSha],
      [checkpointManifest, historicalManifestSha],
      [Buffer.from(manifest.toString().replace('"next": "16.4.6"', '"next": "16.4.7"')), null],
      [Buffer.from(manifest.toString().replace('"tailwindcss": "4.3.5"', '"tailwindcss": "4.3.6"')), null],
      [Buffer.from(previousManifest.toString().replace('"fumadocs-core": "16.19.7"', '"fumadocs-core": "16.19.8"')), null],
      [Buffer.from(previousManifest.toString().replace('"@types/react": "19.3.0"', '"@types/react": "19.3.3"')), null],
      [Buffer.from(priorFumadocsManifest.toString().replace('"fumadocs-core": "16.19.9"', '"fumadocs-core": "16.19.10"')), null],
      [Buffer.from(priorFumadocsManifest.toString().replace('"fumadocs-ui": "16.19.9"', '"fumadocs-ui": "16.19.10"')), null],
      [Buffer.from(manifest.toString().replace('"fumadocs-core": "16.20.1"', '"fumadocs-core": "16.20.2"')), null],
      [Buffer.from(manifest.toString().replace('"fumadocs-ui": "16.20.1"', '"fumadocs-ui": "16.20.2"')), null],
      [Buffer.from(manifest.toString().replace('"postcss": "8.5.34"', '"postcss": "8.5.35"')), null],
      [Buffer.from(manifest.toString().replace('"fumadocs-mdx": "15.6.4"', '"fumadocs-mdx": "15.6.5"')), null],
      [Buffer.from(manifest.toString().replace('"@types/react": "19.3.3"', '"@types/react": "19.3.4"')), null],
      [Buffer.from(manifest.toString().replace('"private": true', '"private": true, "extra": true')), null],
    ];
    for (const [bytes, expectedHistorySha] of variants) {
      await writeFile(join(directory, 'package.json'), bytes);
      const rawFiles = await readReadableBookFiles(directory, ['package.json']);
      const historyFiles = await readReadableBookHistoryFiles(directory, ['package.json']);
      assert.deepEqual(rawFiles.get('package.json'), bytes);
      const raw = inspectReadableBookEdition({ catalog, readings, literature, files: rawFiles });
      const historical = inspectReadableBookEdition({ catalog, readings, literature, files: historyFiles });
      assert.equal(raw.files['package.json'], sha256(bytes));
      assert.equal(historical.files['package.json'], expectedHistorySha ?? sha256(bytes));
    }
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
