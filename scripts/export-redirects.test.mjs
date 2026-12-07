import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { filterPublishedEnClaims, renderRedirectHtml } from './export.mjs';
import { validateRepositoryFixture } from './validate.mjs';

function runRedirectScript(html, hash) {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'missing inline redirect script');
  let replaced = null;
  let linkHref = null;
  const sandbox = {
    window: {
      location: {
        hash,
        replace(url) { replaced = url; },
      },
    },
    document: {
      getElementById(id) {
        return id === 'redirect-link' ? { setAttribute(attr, value) { if (attr === 'href') linkHref = value; } } : null;
      },
    },
    decodeURIComponent,
    encodeURIComponent,
    Object,
  };
  vm.runInNewContext(match[1], sandbox);
  return { replaced, linkHref };
}

test('renderRedirectHtml distinguishes neutral route relocation from chapter merge', () => {
  const relocated = renderRedirectHtml({
    from: '/docs',
    to: '/zh/docs',
    title: '全书正文',
    kind: 'relocate',
  });
  assert.match(relocated, /页面已迁至新地址/);
  assert.doesNotMatch(relocated, /本章已合并/);
  assert.match(relocated, /href="\/zh\/docs\/"/);

  const merged = renderRedirectHtml({
    from: '/docs/book/framework-history',
    to: '/zh/docs/book/framework-responsibilities',
    title: '评价框架与分析步骤',
  });
  assert.match(merged, /本章已合并至《评价框架与分析步骤》/);
  assert.doesNotMatch(merged, /页面已迁至新地址/);
  assert.match(merged, /href="\/zh\/docs\/book\/framework-responsibilities\/"/);
});

test('renderRedirectHtml ignores Object.prototype hash keys and escapes </script> in serialized values', () => {
  const html = renderRedirectHtml({
    from: '/docs/old',
    to: '/zh/docs/new',
    title: '新章',
    anchors: { 'old-sec': 'new-sec' },
    defaultAnchor: '#fallback',
  });
  assert.match(html, /Object\.prototype\.hasOwnProperty\.call\(map,\s*decoded\)/);

  // Prototype keys such as #toString and #constructor must not resolve to Object.prototype functions.
  for (const protoKey of ['toString', 'constructor', 'valueOf', '__proto__']) {
    const { replaced, linkHref } = runRedirectScript(html, `#${protoKey}`);
    assert.equal(replaced, `/zh/docs/new/#${protoKey}`);
    assert.equal(linkHref, `/zh/docs/new/#${protoKey}`);
  }

  // Own string mappings still remap cleanly; empty hash uses fallback.
  assert.equal(runRedirectScript(html, '#old-sec').replaced, '/zh/docs/new/#new-sec');
  assert.equal(runRedirectScript(html, '').replaced, '/zh/docs/new/#fallback');

  // Serialized destPath, anchors, and fallbackHash must escape '<' as \u003c so </script> cannot break out.
  const injected = renderRedirectHtml({
    from: '/docs/old',
    to: '/zh/docs/</script><script>alert(1)',
    title: 'Unsafe </script>',
    anchors: { 'a</script>': 'b</script>' },
    defaultAnchor: '#c</script>',
  });
  const scriptMatches = injected.match(/<script>[\s\S]*?<\/script>/g) ?? [];
  assert.equal(scriptMatches.length, 1, 'injected </script> broke out of inline script tag');
  assert.doesNotMatch(scriptMatches[0].slice('<script>'.length, -'</script>'.length), /<\/script/i);
  assert.match(scriptMatches[0], /\\u003c\/script>/);
});

test('filterPublishedEnClaims admits only published EN claims backed by reviewed ZH claims', () => {
  const publishedZh = [{ id: 'cl-1' }, { id: 'cl-2' }];
  const enClaims = [
    { id: 'cl-1', status: 'published', text: 'Published & reviewed' },
    { id: 'cl-2', status: 'draft', text: 'Draft EN claim' },
    { id: 'cl-3', status: 'published', text: 'Orphan EN claim absent from reviewed ZH' },
    { id: 'cl-4', status: 'in-review', text: 'In-review EN claim' },
  ];
  assert.deepEqual(filterPublishedEnClaims(enClaims, publishedZh), [
    { id: 'cl-1', status: 'published', text: 'Published & reviewed' },
  ]);
});

test('validateRepositoryFixture validates both content/ and content-en/ MDX for claim refs and internal leakage', async () => {
  const root = await mkdtemp(join(tmpdir(), 'kb-en-validate-'));
  try {
    await mkdir(join(root, 'knowledge'), { recursive: true });
    await mkdir(join(root, 'content/docs'), { recursive: true });
    await mkdir(join(root, 'content-en/docs'), { recursive: true });
    const catalog = {
      schemaVersion: 1,
      sources: [
        {
          id: 'src-1',
          title: 'Source',
          url: 'https://example.org/src',
          version: '2026',
          publisher: 'Org',
          accessedAt: '2026-11-01',
          accessStatus: 'public-html-inspected',
          rights: 'Open',
          preservation: 'Public URL',
        },
      ],
      evidence: [
        { id: 'ev-1', sourceId: 'src-1', locator: 'Section 1', summary: 'Evidence summary', relation: 'supports' },
      ],
      claims: [
        {
          id: 'cl-pub',
          text: 'Published claim text.',
          kind: 'source-statement',
          scope: 'Scope',
          evidenceIds: ['ev-1'],
          premiseIds: [],
          conceptIds: [],
          caveats: [],
          status: 'reviewed',
          reviewedAt: '2026-11-01',
          reviewKind: 'agent-source-check',
        },
        {
          id: 'cl-draft',
          text: 'Draft claim text.',
          kind: 'source-statement',
          scope: 'Scope',
          evidenceIds: ['ev-1'],
          premiseIds: [],
          conceptIds: [],
          caveats: [],
          status: 'draft',
          reviewedAt: null,
          reviewKind: 'not-reviewed',
        },
      ],
      concepts: [],
      mappings: [],
      coverage: [],
    };
    await writeFile(join(root, 'knowledge/catalog.json'), JSON.stringify(catalog));
    await writeFile(join(root, 'content/docs/index.mdx'), '---\ntitle: Home\n---\n\n<Prose ids="cl-pub" />\n');
    await writeFile(join(root, 'content-en/docs/index.mdx'), '---\ntitle: Home\n---\n\n<Prose ids="cl-pub" />\n');
    assert.deepEqual(await validateRepositoryFixture(root), []);

    // Unpublished claim reference and internal developer link in content-en must fail validation.
    await writeFile(
      join(root, 'content-en/docs/index.mdx'),
      '---\ntitle: Home\n---\n\n<Prose ids="cl-draft" />\n[Internal](/_docs/secret.md)\n',
    );
    const errors = await validateRepositoryFixture(root);
    assert(errors.some(e => e.includes('content-en/docs/index.mdx') && e.includes('unpublished Prose claim cl-draft')));
    assert(errors.some(e => e.includes('content-en/docs/index.mdx') && e.includes('development Markdown')));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
