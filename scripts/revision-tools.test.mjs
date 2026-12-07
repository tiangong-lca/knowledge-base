import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  applyCatalogAndMdxTransform,
  assertNoInternalIds,
  validateMdxInvariants,
} from './revision-apply.mjs';
import { refreshRevisionArtifacts } from './revision-refresh.mjs';
import { createUiRevision } from './revision-ui.mjs';
import { extractRenderedArticleText } from './reader-extract-text.mjs';

function makeFixture() {
  const origCatalog = {
    claims: [
      { id: 'cl-a', text: 'First claim.', kind: 'fact', scope: 's1', evidenceIds: ['ev-1'], evidenceLinks: [{ evidenceId: 'ev-1', relation: 'supports' }], premiseIds: [], conceptIds: [], caveats: ['c1'], status: 'reviewed', reviewKind: 'agent-source-check', reviewedAt: '2026-11-01' },
      { id: 'cl-b', text: 'Second claim.', kind: 'interpretation', scope: 's2', evidenceIds: ['ev-2'], evidenceLinks: [{ evidenceId: 'ev-2', relation: 'supports' }], premiseIds: ['cl-a'], conceptIds: [], caveats: [], status: 'reviewed', reviewKind: 'agent-source-check', reviewedAt: '2026-11-01' },
      { id: 'cl-cb', text: 'Case bound claim.', kind: 'calculation', scope: 's3', evidenceIds: [], evidenceLinks: [], premiseIds: ['cl-a'], conceptIds: [], caveats: [], caseBinding: { caseId: 'CASE-X', version: '1.0.0', inputSha256: 'a'.repeat(64), inputFile: 'x.json' }, status: 'reviewed', reviewKind: 'agent-source-check', reviewedAt: '2026-11-01' },
    ],
    concepts: [{ id: 'cn-1', definitionClaimIds: ['cl-a'] }],
  };
  const files = {
    'content/docs/book/sample.mdx': '---\ntitle: Sample\n---\n\n## 第一节 [#s1]\n\n<Prose ids="cl-a cl-b cl-cb" />\n',
    'knowledge/cases/x.publication.json': '{"caseId":"CASE-X","claims":[]}\n',
  };
  return { origCatalog, readBaselineFile: p => files[p] };
}

test('revision-apply updates prose, scope, caveats, and mdxEdits cleanly', () => {
  const { origCatalog, readBaselineFile } = makeFixture();
  const res = applyCatalogAndMdxTransform({
    spec: {
      id: 'test-rev',
      date: '2026-11-22',
      rationale: '整合改写测试说明。',
      routes: ['/docs/book/sample'],
      updates: {
        'cl-b': {
          chapter: '/docs/book/sample',
          text: 'Updated second claim.',
          scope: 'Updated scope.',
          replaceCaveats: ['New caveat.'],
          premiseIds: ['cl-a'],
          correctionScope: '压实段落并更新注释范围。',
        },
      },
      mdxEdits: {
        'content/docs/book/sample.mdx': [{ old: '## 第一节 [#s1]', new: '## 第一节 [#s1]' }],
      },
    },
    origCatalog,
    readBaselineFile,
  });

  const updated = res.newCatalog.claims.find(c => c.id === 'cl-b');
  assert.equal(updated.text, 'Updated second claim.');
  assert.equal(updated.scope, 'Updated scope.');
  assert.deepEqual(updated.caveats, ['New caveat.']);
  assert.equal(res.revisionClaims.length, 1);
  assert.equal(res.revisionFiles.length, 1);
});

test('revision-apply refuses caseBinding modification unless explicitly authorized with publication transition', () => {
  const { origCatalog, readBaselineFile } = makeFixture();
  const baseSpec = {
    id: 'test-cb',
    date: '2026-11-22',
    rationale: '算例维护说明。',
    routes: ['/docs/book/sample'],
    updates: {
      'cl-cb': {
        chapter: '/docs/book/sample',
        text: 'Updated case claim.',
        correctionScope: '更新算例文字。',
      },
    },
  };

  assert.throws(
    () => applyCatalogAndMdxTransform({ spec: baseSpec, origCatalog, readBaselineFile, allowCaseBinding: false }),
    /FORBIDDEN: attempted to modify caseBinding claim cl-cb/,
  );

  // Also refused if allowCaseBinding=true but no publication fileTransition is provided
  assert.throws(
    () => applyCatalogAndMdxTransform({ spec: baseSpec, origCatalog, readBaselineFile, allowCaseBinding: true }),
    /FORBIDDEN: attempted to modify caseBinding claim cl-cb/,
  );

  // Allowed when BOTH allowCaseBinding=true AND publication fileTransition are present
  const ok = applyCatalogAndMdxTransform({
    spec: {
      ...baseSpec,
      fileTransitions: [{ path: 'knowledge/cases/x.publication.json', content: '{"caseId":"CASE-X","claims":["ok"]}\n' }],
    },
    origCatalog,
    readBaselineFile,
    allowCaseBinding: true,
  });
  assert.equal(ok.newCatalog.claims.find(c => c.id === 'cl-cb').text, 'Updated case claim.');
  assert.equal(ok.revisionFiles[0].path, 'knowledge/cases/x.publication.json');
});

test('Clean-Delivery guard rejects internal cl- IDs in rationale and correctionScope', () => {
  assert.throws(() => assertNoInternalIds('rationale', 'Updated cl-foo-bar wording'), /Clean-Delivery violation/);
  const { origCatalog, readBaselineFile } = makeFixture();
  assert.throws(
    () =>
      applyCatalogAndMdxTransform({
        spec: {
          id: 'test-leak',
          date: '2026-11-22',
          rationale: '无泄露说明。',
          routes: ['/docs/book/sample'],
          updates: {
            'cl-b': {
              chapter: '/docs/book/sample',
              text: 'Clean text.',
              correctionScope: '修改 cl-b 的表述',
            },
          },
        },
        origCatalog,
        readBaselineFile,
      }),
    /Clean-Delivery violation/,
  );
});

test('validateMdxInvariants rejects H2 count/anchor changes and forward premises', () => {
  const { origCatalog } = makeFixture();
  const claimMap = new Map(origCatalog.claims.map(c => [c.id, c]));
  const orig = '## 第一节 [#s1]\n\n<Prose ids="cl-a cl-b" />\n';

  assert.throws(
    () => validateMdxInvariants('a.mdx', orig, '## 第一节 [#s1]\n## 第二节 [#s2]\n<Prose ids="cl-a cl-b" />\n', claimMap),
    /H2 count changed/,
  );
  assert.throws(
    () => validateMdxInvariants('a.mdx', orig, '## 第一节 [#changed]\n\n<Prose ids="cl-a cl-b" />\n', claimMap),
    /H2 anchor changed/,
  );
  assert.throws(
    () => validateMdxInvariants('a.mdx', orig, '## 第一节 [#s1]\n\n<Prose ids="cl-b cl-a" />\n', claimMap),
    /Forward premise/,
  );
});

test('extractRenderedArticleText extracts headings, paragraphs, tables, and ignores nav/script', () => {
  const html = `
    <html><body>
      <nav>Skip navigation</nav>
      <main id="main-content">
        <article data-reader-route="/docs/book/sample">
          <h1>示例章</h1>
          <script>window.__ignored = true;</script>
          <h2>第一节</h2>
          <p>第一段正文。</p>
          <table><tr><th>指标</th><th>数值</th></tr><tr><td>气候</td><td>1.2</td></tr></table>
        </article>
      </main>
    </body></html>
  `;
  const text = extractRenderedArticleText(html);
  assert.match(text, /# 示例章/);
  assert.match(text, /## 第一节/);
  assert.match(text, /第一段正文。/);
  assert.match(text, /\| 指标 \| 数值 \|/);
  assert.match(text, /\| 气候 \| 1\.2 \|/);
  assert.doesNotMatch(text, /Skip navigation/);
  assert.doesNotMatch(text, /__ignored/);
});

async function makeTempRevisionRepo({ includePin = true } = {}) {
  const repo = await mkdtemp(join(tmpdir(), 'kb-rev-tools-'));
  await mkdir(join(repo, 'config/revisions'), { recursive: true });
  await mkdir(join(repo, 'scripts'), { recursive: true });
  await mkdir(join(repo, 'out/_next/static/css'), { recursive: true });
  await mkdir(join(repo, 'out/downloads'), { recursive: true });
  await mkdir(join(repo, 'out/zh/changes'), { recursive: true });
  await writeFile(join(repo, 'config/book-edition.json'), JSON.stringify({ version: 1, units: [] }) + '\n');
  await writeFile(
    join(repo, 'config/revisions/index.json'),
    JSON.stringify({ schemaVersion: 1, checkpointId: 'checkpoint-2026-11-21', revisions: [] }, null, 2) + '\n',
  );
  const cpBody = includePin
    ? `export const revisionsIndexPin = '${'0'.repeat(64)}';\n`
    : `export const otherConstant = 'missing-pin';\n`;
  await writeFile(join(repo, 'scripts/reader-checkpoint.mjs'), cpBody);
  await writeFile(join(repo, 'out/_next/static/css/app.css'), 'body{color:#111;}\n');
  await writeFile(join(repo, 'out/downloads/bibliography.json'), '{"schemaVersion":2}\n');
  await writeFile(join(repo, 'out/zh/changes/index.html'), '<main id="main-content">changes</main>');
  execFileSync('git', ['init', '-q'], { cwd: repo });
  execFileSync('git', ['add', 'config', 'scripts'], { cwd: repo });
  execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.org', 'commit', '-qm', 'init'], { cwd: repo });
  return repo;
}

test('createUiRevision fails closed when revisionsIndexPin cannot be replaced and succeeds on valid repo', async () => {
  const brokenRepo = await makeTempRevisionRepo({ includePin: false });
  try {
    await assert.rejects(
      () => createUiRevision({
        id: 'ui-broken-test',
        date: '2026-12-07',
        task: 'tiangong-lca/knowledge-base#412',
        title: 'UI test',
        rationale: 'Verify pin replacement guard.',
        routes: ['/docs/book/sample'],
        repo: brokenRepo,
        skipBuild: true,
        verify: false,
      }),
      /Failed to update revisionsIndexPin/,
    );
  } finally {
    await rm(brokenRepo, { recursive: true, force: true });
  }

  const validRepo = await makeTempRevisionRepo({ includePin: true });
  try {
    const res = await createUiRevision({
      id: 'ui-valid-test',
      date: '2026-12-07',
      task: 'tiangong-lca/knowledge-base#412',
      title: 'UI test',
      rationale: 'Verify UI revision registration.',
      routes: ['/docs/book/sample'],
      htmlTargets: ['downloads/bibliography.json'],
      repo: validRepo,
      skipBuild: true,
      verify: false,
    });
    assert.equal(res.revId, 'ui-valid-test');
    assert.equal(res.count, 2);
    const cp = await readFile(join(validRepo, 'scripts/reader-checkpoint.mjs'), 'utf8');
    assert.match(cp, new RegExp(`export const revisionsIndexPin = '${res.newPin}';`));
    const rev = JSON.parse(await readFile(join(validRepo, 'config/revisions/ui-valid-test.json'), 'utf8'));
    assert.deepEqual(rev.publicArtifacts.map(a => a.path), ['downloads/bibliography.json', 'asset:reader-css']);
  } finally {
    await rm(validRepo, { recursive: true, force: true });
  }
});

test('refreshRevisionArtifacts rejects unknown revision IDs and missing pin declarations', async () => {
  const repo = await makeTempRevisionRepo({ includePin: true });
  try {
    await assert.rejects(
      () => refreshRevisionArtifacts('nonexistent-rev', { repo }),
      /Revision nonexistent-rev not found/,
    );
    await createUiRevision({
      id: 'ui-refresh-test',
      date: '2026-12-07',
      task: 'tiangong-lca/knowledge-base#412',
      title: 'UI refresh test',
      rationale: 'Verify refresh guard.',
      routes: ['/docs/book/sample'],
      repo,
      skipBuild: true,
      verify: false,
    });
    await writeFile(join(repo, 'scripts/reader-checkpoint.mjs'), 'export const noPinHere = true;\n');
    await assert.rejects(
      () => refreshRevisionArtifacts('ui-refresh-test', { repo, includeCss: true, targets: [] }),
      /Failed to update revisionsIndexPin/,
    );
  } finally {
    await rm(repo, { recursive: true, force: true });
  }
});
