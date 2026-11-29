import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import htmlParser from 'next/dist/compiled/node-html-parser/index.js';
import {
  baiduMobileMeta,
  buildDocBreadcrumbs,
  buildDocJsonLd,
  buildHomeJsonLd,
  buildSocialMetadata,
  buildVerificationMetadata,
  docsSearchMetadata,
  homePath,
  languageAlternates,
  localeMetadata,
  localizedPageAlternates,
  organizationId,
  siblingSites,
  siteOrigin,
} from '../lib/seo-policy.mjs';

test('docsSearchMetadata resolves question-led search titles for Chapter 28 while preserving fallback defaults', () => {
  assert.deepEqual(
    docsSearchMetadata('/docs/book/lca-database-landscape-and-history', 'zh', {
      title: '背景数据库的演变与方法差异',
      description: 'desc-zh',
    }),
    {
      title: '如何比较与选择 LCA 背景数据库：体系演变、系统模型与许可边界',
      description: 'desc-zh',
    },
  );
  assert.deepEqual(
    docsSearchMetadata('/docs/book/lca-database-landscape-and-history/', 'en', {
      title: 'Background Database Evolution and Methodological Divergences',
      description: 'desc-en',
    }),
    {
      title: 'Comparing & Choosing LCA Background Databases: Regions, Models & Licenses',
      description: 'desc-en',
    },
  );
  assert.deepEqual(
    docsSearchMetadata('/docs/book/data-applicability', 'zh', {
      title: '数据适用性',
      description: 'fallback-desc',
    }),
    {
      title: '数据适用性',
      description: 'fallback-desc',
    },
  );
});

test('localizedPageAlternates produces self-referencing canonicals and full bilingual hreflang alternates', () => {
  assert.deepEqual(localizedPageAlternates('', 'zh', ['zh', 'en']), {
    canonical: '/',
    languages: { 'x-default': '/', 'zh-CN': '/', en: '/en/' },
  });
  assert.deepEqual(localizedPageAlternates('/', 'zh', ['zh', 'en']), {
    canonical: '/',
    languages: { 'x-default': '/', 'zh-CN': '/', en: '/en/' },
  });
  assert.deepEqual(localizedPageAlternates('', 'en', ['zh', 'en']), {
    canonical: '/en/',
    languages: { 'x-default': '/', 'zh-CN': '/', en: '/en/' },
  });
  assert.deepEqual(localizedPageAlternates('/coverage', 'zh', ['zh', 'en']), {
    canonical: '/zh/coverage/',
    languages: { 'x-default': '/zh/coverage/', 'zh-CN': '/zh/coverage/', en: '/en/coverage/' },
  });
  assert.deepEqual(localizedPageAlternates('/claims/', 'en', ['en', 'zh']), {
    canonical: '/en/claims/',
    languages: { 'x-default': '/zh/claims/', en: '/en/claims/', 'zh-CN': '/zh/claims/' },
  });
  // Fail-closed default and EN_PUBLIC_ENABLED=false single-locale fallback
  assert.deepEqual(localizedPageAlternates('/coverage', 'zh'), {
    canonical: '/zh/coverage/',
    languages: { 'x-default': '/zh/coverage/', 'zh-CN': '/zh/coverage/' },
  });
  assert.deepEqual(localizedPageAlternates('/coverage', 'fr', ['zh']), {
    canonical: '/zh/coverage/',
    languages: { 'x-default': '/zh/coverage/', 'zh-CN': '/zh/coverage/' },
  });
  assert.equal(homePath('zh'), '/');
  assert.equal(homePath('en'), '/en/');
  assert.deepEqual(languageAlternates('/print', ['zh', 'en']), {
    'x-default': '/zh/print/',
    'zh-CN': '/zh/print/',
    en: '/en/print/',
  });
});

test('Wave 2 SEO policy builders emit canonical Organization @id, JSON-LD, social previews, sibling links, and optional Baidu verification', () => {
  assert.equal(organizationId, 'https://www.tiangong.earth/#organization');
  assert.equal(localeMetadata.zh.title, '生命周期评价的前世今生 | 天工 LCA 知识库');
  assert.equal(localeMetadata.en.title, 'The Past and Present of Life Cycle Assessment | TianGong LCA Knowledge Base');
  assert.deepEqual(baiduMobileMeta, { 'applicable-device': 'pc,mobile' });

  // Optional Baidu verification: nothing emitted when unset/blank
  assert.equal(buildVerificationMetadata({}), undefined);
  assert.equal(buildVerificationMetadata({ BAIDU_SITE_VERIFICATION: '   ' }), undefined);
  assert.deepEqual(buildVerificationMetadata({ BAIDU_SITE_VERIFICATION: ' codeva-test-123 ' }), {
    other: { 'baidu-site-verification': 'codeva-test-123' },
  });

  // Homepage JSON-LD (ZH & EN)
  for (const lang of ['zh', 'en']) {
    const ld = buildHomeJsonLd(lang);
    assert.equal(ld['@context'], 'https://schema.org');
    const org = ld['@graph'].find((n) => n['@type'] === 'Organization');
    const site = ld['@graph'].find((n) => n['@type'] === 'WebSite');
    const book = ld['@graph'].find((n) => n['@type'] === 'Book');
    assert.equal(org['@id'], 'https://www.tiangong.earth/#organization');
    assert.equal(org.name, 'TianGong Initiative');
    assert.equal(org.alternateName, '天工计划');
    assert.equal(org.url, 'https://www.tiangong.earth');
    assert.deepEqual(site.publisher, { '@id': 'https://www.tiangong.earth/#organization' });
    assert.deepEqual(book.publisher, { '@id': 'https://www.tiangong.earth/#organization' });
    assert.equal(site.url, lang === 'en' ? `${siteOrigin}/en/` : `${siteOrigin}/`);
    assert.equal(book.inLanguage, lang === 'en' ? 'en' : 'zh-CN');
  }

  // Doc JSON-LD and BreadcrumbList (never links non-existent /docs/appendices/)
  const ch28Ld = buildDocJsonLd({
    lang: 'en',
    logicalPath: '/docs/book/lca-database-landscape-and-history',
    canonicalPath: '/en/docs/book/lca-database-landscape-and-history/',
    headline: 'Comparing & Choosing LCA Background Databases: Regions, Models & Licenses',
    name: 'Background Database Evolution and Methodological Divergences',
    description: 'desc',
    unitKind: 'chapter',
    ordinal: 28,
  });
  const article = ch28Ld['@graph'].find((n) => Array.isArray(n['@type']) && n['@type'].includes('Article'));
  const crumbs = ch28Ld['@graph'].find((n) => n['@type'] === 'BreadcrumbList');
  assert.ok(article['@type'].includes('Chapter'));
  assert.equal(article.position, 28);
  assert.equal(article.isPartOf['@type'], 'Book');
  assert.deepEqual(article.publisher, { '@id': 'https://www.tiangong.earth/#organization' });
  assert.deepEqual(
    crumbs.itemListElement.map((i) => i.item),
    [
      `${siteOrigin}/en/`,
      `${siteOrigin}/en/docs/book/`,
      `${siteOrigin}/en/docs/book/lca-database-landscape-and-history/`,
    ],
  );

  const appendixCrumbs = buildDocBreadcrumbs('/docs/appendices/lca-timeline', 'zh', '生命周期评价发展大事记');
  assert.ok(!appendixCrumbs.some((c) => c.item.endsWith('/docs/appendices/')));
  assert.deepEqual(
    appendixCrumbs.map((c) => c.item),
    [
      `${siteOrigin}/`,
      `${siteOrigin}/zh/coverage/`,
      `${siteOrigin}/zh/docs/appendices/lca-timeline/`,
    ],
  );

  // Social metadata uses dedicated 1200x630 previews
  const socialZh = buildSocialMetadata({
    lang: 'zh',
    title: '章标题',
    description: '章描述',
    canonicalPath: '/zh/docs/book/integrative-ambitions/',
    type: 'article',
  });
  assert.equal(socialZh.openGraph.type, 'article');
  assert.equal(socialZh.openGraph.images[0].url, '/og-zh.png');
  assert.equal(socialZh.openGraph.images[0].width, 1200);
  assert.equal(socialZh.openGraph.images[0].height, 630);
  assert.equal(socialZh.twitter.card, 'summary_large_image');

  // Sibling site contract: 5 canonical URLs per locale, never /zh/ for static sites
  assert.equal(siblingSites.zh.length, 5);
  assert.equal(siblingSites.en.length, 5);
  for (const site of [...siblingSites.zh, ...siblingSites.en]) {
    assert.ok(!/\/zh\/?$/.test(site.href), `sibling URL must never point to static /zh/ alias: ${site.href}`);
  }
});

function walkHtml(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

test('rendered static HTML emits exact canonicals, hreflang alternates, and resolvable SSR bilingual links across all pages', () => {
  const outRoot = join(process.cwd(), 'out');
  if (!existsSync(join(outRoot, 'zh', 'index.html')) || !existsSync(join(outRoot, 'en', 'index.html'))) {
    return;
  }
  const rootHome = join(outRoot, 'index.html');
  const pages = [
    ...(existsSync(rootHome) ? [rootHome] : []),
    ...walkHtml(join(outRoot, 'zh')),
    ...walkHtml(join(outRoot, 'en')),
  ];
  assert.ok(pages.length >= 120, `expected >= 120 localized HTML pages, got ${pages.length}`);

  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    // Skip static redirect stubs
    if (/http-equiv=["']refresh["']/i.test(html)) continue;

    const doc = htmlParser.parse(html);
    const rel = relative(outRoot, file).replace(/\\/g, '/');
    const isRootHome = rel === 'index.html';
    const isEn = rel.startsWith('en/');
    const route = isRootHome ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    const logical = route.replace(/^\/(zh|en)(?=\/)/, '');

    let expectedCanonical;
    let expectedZhAlt;
    let expectedEnAlt;
    if (route === '/' || route === '/zh/') {
      expectedCanonical = `${siteOrigin}/`;
      expectedZhAlt = `${siteOrigin}/`;
      expectedEnAlt = `${siteOrigin}/en/`;
    } else if (route === '/en/') {
      expectedCanonical = `${siteOrigin}/en/`;
      expectedZhAlt = `${siteOrigin}/`;
      expectedEnAlt = `${siteOrigin}/en/`;
    } else if (route === '/zh/timeline/') {
      expectedCanonical = `${siteOrigin}/zh/docs/appendices/lca-timeline/`;
      expectedZhAlt = `${siteOrigin}/zh/docs/appendices/lca-timeline/`;
      expectedEnAlt = `${siteOrigin}/en/docs/appendices/lca-timeline/`;
    } else if (route === '/en/timeline/') {
      expectedCanonical = `${siteOrigin}/en/docs/appendices/lca-timeline/`;
      expectedZhAlt = `${siteOrigin}/zh/docs/appendices/lca-timeline/`;
      expectedEnAlt = `${siteOrigin}/en/docs/appendices/lca-timeline/`;
    } else {
      expectedCanonical = `${siteOrigin}${route}`;
      expectedZhAlt = `${siteOrigin}/zh${logical}`;
      expectedEnAlt = `${siteOrigin}/en${logical}`;
    }

    // Exactly one <link rel="canonical">
    const canonicalLinks = doc.querySelectorAll('head link[rel="canonical"]');
    assert.equal(canonicalLinks.length, 1, `expected exactly 1 canonical link on ${route}, got ${canonicalLinks.length}`);
    assert.equal(canonicalLinks[0].getAttribute('href'), expectedCanonical, `wrong canonical on ${route}`);

    // Exact head <link rel="alternate" hreflang="..."> tags
    const altLinks = doc.querySelectorAll('head link[rel="alternate"][hreflang]');
    const altByLang = new Map();
    for (const node of altLinks) {
      const hl = node.getAttribute('hreflang');
      assert.ok(!altByLang.has(hl), `duplicate hreflang="${hl}" on ${route}`);
      altByLang.set(hl, node.getAttribute('href'));
    }
    assert.equal(altByLang.get('zh-CN'), expectedZhAlt, `wrong hreflang="zh-CN" on ${route}`);
    assert.equal(altByLang.get('en'), expectedEnAlt, `wrong hreflang="en" on ${route}`);
    assert.equal(altByLang.get('x-default'), expectedZhAlt, `wrong hreflang="x-default" on ${route}`);

    // Parsed DOM static SSR counterpart <a> link must exist and resolve to a non-redirect HTML file
    const expectedCounterpart = (route === '/' || route === '/zh/')
      ? '/en/'
      : route === '/en/'
        ? '/zh/'
        : (isEn ? `/zh${logical}` : `/en${logical}`);
    const bodyAnchors = doc.querySelectorAll('body a[href]');
    const hasCounterpart = bodyAnchors.some((a) => a.getAttribute('href') === expectedCounterpart);
    assert.ok(hasCounterpart, `missing SSR bilingual counterpart <a> "${expectedCounterpart}" on ${route}`);

    const targetDisk = expectedCounterpart === '/'
      ? join(outRoot, 'index.html')
      : join(outRoot, expectedCounterpart.replace(/^\/|\/$/g, ''), 'index.html');
    assert.ok(existsSync(targetDisk), `counterpart link target missing on disk: ${expectedCounterpart}`);
    const targetHtml = readFileSync(targetDisk, 'utf8');
    assert.ok(!/http-equiv=["']refresh["']/i.test(targetHtml), `counterpart link resolves to redirect stub: ${expectedCounterpart}`);
  }

  // Verify sitemap omits non-canonical /timeline/ aliases
  const sitemapPath = join(outRoot, 'sitemap.xml');
  if (existsSync(sitemapPath)) {
    const xml = readFileSync(sitemapPath, 'utf8');
    assert.ok(!xml.includes('/zh/timeline/'), 'sitemap.xml should not list non-canonical /zh/timeline/ alias');
    assert.ok(!xml.includes('/en/timeline/'), 'sitemap.xml should not list non-canonical /en/timeline/ alias');
  }

  // Wave 0 (#374): verify Chapter 28 bilingual search metadata, contextual static SSR links to
  // www.tiangong.earth LCA database catalog, and question-led inbound links from entry pages.
  const ch28Checks = [
    {
      file: join(outRoot, 'zh', 'docs', 'book', 'lca-database-landscape-and-history', 'index.html'),
      expectedTitle: '如何比较与选择 LCA 背景数据库：体系演变、系统模型与许可边界 | 天工 LCA 知识库',
      expectedDescSubstring: '如何按地区、系统模型与许可边界比较和选择 LCA 背景数据库',
      expectedExternalHref: 'https://www.tiangong.earth/zh-CN/lca-database',
    },
    {
      file: join(outRoot, 'en', 'docs', 'book', 'lca-database-landscape-and-history', 'index.html'),
      expectedTitle: 'Comparing & Choosing LCA Background Databases: Regions, Models & Licenses | TianGong LCA Knowledge Base',
      expectedDescSubstring: 'How do you compare and choose an LCA background database by region, system model, and license?',
      expectedExternalHref: 'https://www.tiangong.earth/en/lca-database',
    },
  ];
  for (const check of ch28Checks) {
    assert.ok(existsSync(check.file), `missing rendered Chapter 28 HTML: ${check.file}`);
    const doc = htmlParser.parse(readFileSync(check.file, 'utf8'));
    assert.equal(doc.querySelector('head title')?.text, check.expectedTitle);
    const metaDesc = doc.querySelector('head meta[name="description"]')?.getAttribute('content') ?? '';
    assert.ok(metaDesc.includes(check.expectedDescSubstring), `unexpected meta description on ${check.file}: ${metaDesc}`);
    const extLinks = doc
      .querySelectorAll('article a[href], main a[href]')
      .filter((a) => a.getAttribute('href') === check.expectedExternalHref);
    assert.ok(extLinks.length >= 1, `missing static SSR link to ${check.expectedExternalHref} in ${check.file}`);
  }

  const inboundChecks = [
    {
      file: join(outRoot, 'index.html'),
      targetHref: '/zh/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: '如何按地区、系统模型与许可边界比较和选择 LCA 背景数据库',
      externalHref: 'https://www.tiangong.earth/zh-CN/lca-database',
    },
    {
      file: join(outRoot, 'en', 'index.html'),
      targetHref: '/en/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: 'How should I compare and choose an LCA background database by region, system model, and license',
      externalHref: 'https://www.tiangong.earth/en/lca-database',
    },
    {
      file: join(outRoot, 'zh', 'coverage', 'index.html'),
      targetHref: '/zh/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: '如何按地区、系统模型与许可边界比较和选择背景数据库',
      externalHref: 'https://www.tiangong.earth/zh-CN/lca-database',
    },
    {
      file: join(outRoot, 'en', 'coverage', 'index.html'),
      targetHref: '/en/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: 'How to compare and choose LCA background databases by region, model & license',
      externalHref: 'https://www.tiangong.earth/en/lca-database',
    },
    {
      file: join(outRoot, 'zh', 'docs', 'book', 'index.html'),
      targetHref: '/zh/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: '如何比较与选择 LCA 背景数据库',
      externalHref: 'https://www.tiangong.earth/zh-CN/lca-database',
    },
    {
      file: join(outRoot, 'en', 'docs', 'book', 'index.html'),
      targetHref: '/en/docs/book/lca-database-landscape-and-history/',
      anchorNeedle: 'how to compare and choose an LCA background database',
      externalHref: 'https://www.tiangong.earth/en/lca-database',
    },
  ];
  for (const check of inboundChecks) {
    assert.ok(existsSync(check.file), `missing entry HTML: ${check.file}`);
    const doc = htmlParser.parse(readFileSync(check.file, 'utf8'));
    const anchors = doc.querySelectorAll('body a[href]');
    const hasQuestionLink = anchors.some(
      (a) => a.getAttribute('href') === check.targetHref && a.text.includes(check.anchorNeedle),
    );
    assert.ok(hasQuestionLink, `missing question-led inbound link to ${check.targetHref} on ${check.file}`);
    const hasExt = anchors.some((a) => a.getAttribute('href') === check.externalHref);
    assert.ok(hasExt, `missing static SSR link to ${check.externalHref} on ${check.file}`);
  }

  // Wave 2 (#375): verify homepage titles, JSON-LD with canonical Organization @id,
  // per-chapter OG/Twitter 1200x630 images, distinct ZH descriptions, Baidu mobile meta,
  // valid BreadcrumbList targets, and all 5 sibling footer links in initial SSR HTML.
  const homeChecks = [
    {
      file: join(outRoot, 'index.html'),
      lang: 'zh',
      expectedTitle: '生命周期评价的前世今生 | 天工 LCA 知识库',
      expectedOgImage: `${siteOrigin}/og-zh.png`,
      expectedSiblings: siblingSites.zh.map((s) => s.href),
    },
    {
      file: join(outRoot, 'en', 'index.html'),
      lang: 'en',
      expectedTitle: 'The Past and Present of Life Cycle Assessment | TianGong LCA Knowledge Base',
      expectedOgImage: `${siteOrigin}/og-en.png`,
      expectedSiblings: siblingSites.en.map((s) => s.href),
    },
  ];
  for (const check of homeChecks) {
    const html = readFileSync(check.file, 'utf8');
    const doc = htmlParser.parse(html);
    assert.equal(doc.querySelector('head title')?.text, check.expectedTitle);
    assert.equal(
      doc.querySelector('head meta[name="applicable-device"]')?.getAttribute('content'),
      'pc,mobile',
    );
    assert.equal(
      doc.querySelector('head meta[property="og:image"]')?.getAttribute('content'),
      check.expectedOgImage,
    );
    assert.equal(doc.querySelector('head meta[property="og:image:width"]')?.getAttribute('content'), '1200');
    assert.equal(doc.querySelector('head meta[property="og:image:height"]')?.getAttribute('content'), '630');
    assert.equal(
      doc.querySelector('head meta[name="twitter:card"]')?.getAttribute('content'),
      'summary_large_image',
    );

    const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
    assert.ok(ldScripts.length >= 1, `missing JSON-LD on ${check.file}`);
    const nodes = ldScripts.flatMap((s) => {
      const parsed = JSON.parse(s.text);
      return Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    });
    const orgNode = nodes.find((n) => n['@type'] === 'Organization');
    const webSiteNode = nodes.find((n) => n['@type'] === 'WebSite');
    const bookNode = nodes.find((n) => n['@type'] === 'Book');
    assert.equal(orgNode?.['@id'], organizationId);
    assert.equal(webSiteNode?.publisher?.['@id'], organizationId);
    assert.equal(bookNode?.publisher?.['@id'], organizationId);

    const bodyHrefs = new Set(doc.querySelectorAll('body a[href]').map((a) => a.getAttribute('href')));
    for (const siblingHref of check.expectedSiblings) {
      assert.ok(bodyHrefs.has(siblingHref), `missing sibling link ${siblingHref} on ${check.file}`);
    }
  }

  // Verify Chapter 28 EN/ZH per-chapter OG, JSON-LD (Article/Chapter + BreadcrumbList), Baidu meta, and sibling links
  const ch28Wave2Checks = [
    {
      file: join(outRoot, 'zh', 'docs', 'book', 'lca-database-landscape-and-history', 'index.html'),
      expectedOgTitle: '如何比较与选择 LCA 背景数据库：体系演变、系统模型与许可边界',
      expectedOgImage: `${siteOrigin}/og-zh.png`,
      expectedSiblings: siblingSites.zh.map((s) => s.href),
    },
    {
      file: join(outRoot, 'en', 'docs', 'book', 'lca-database-landscape-and-history', 'index.html'),
      expectedOgTitle: 'Comparing & Choosing LCA Background Databases: Regions, Models & Licenses',
      expectedOgImage: `${siteOrigin}/og-en.png`,
      expectedSiblings: siblingSites.en.map((s) => s.href),
    },
  ];
  for (const check of ch28Wave2Checks) {
    const doc = htmlParser.parse(readFileSync(check.file, 'utf8'));
    assert.equal(
      doc.querySelector('head meta[property="og:type"]')?.getAttribute('content'),
      'article',
    );
    assert.equal(
      doc.querySelector('head meta[property="og:title"]')?.getAttribute('content'),
      check.expectedOgTitle,
    );
    assert.equal(
      doc.querySelector('head meta[property="og:image"]')?.getAttribute('content'),
      check.expectedOgImage,
    );
    assert.equal(
      doc.querySelector('head meta[name="twitter:card"]')?.getAttribute('content'),
      'summary_large_image',
    );
    assert.equal(
      doc.querySelector('head meta[name="applicable-device"]')?.getAttribute('content'),
      'pc,mobile',
    );
    const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
    assert.ok(ldScripts.length >= 1, `missing JSON-LD on ${check.file}`);
    const nodes = ldScripts.flatMap((s) => {
      const parsed = JSON.parse(s.text);
      return Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    });
    const articleNode = nodes.find((n) => {
      const types = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
      return types.includes('Article') || types.includes('Chapter');
    });
    const breadcrumbNode = nodes.find((n) => n['@type'] === 'BreadcrumbList');
    assert.equal(articleNode?.publisher?.['@id'], organizationId);
    assert.equal(articleNode?.isPartOf?.['@type'], 'Book');
    assert.ok(Array.isArray(breadcrumbNode?.itemListElement) && breadcrumbNode.itemListElement.length >= 2);
    for (const item of breadcrumbNode.itemListElement) {
      const relPath = item.item.replace(siteOrigin, '').replace(/^\/|\/$/g, '');
      const diskPath = relPath ? join(outRoot, relPath, 'index.html') : join(outRoot, 'index.html');
      assert.ok(existsSync(diskPath), `BreadcrumbList item does not exist on disk: ${item.item}`);
      assert.ok(!/http-equiv=["']refresh["']/i.test(readFileSync(diskPath, 'utf8')), `BreadcrumbList points to redirect: ${item.item}`);
    }
    const bodyHrefs = new Set(doc.querySelectorAll('body a[href]').map((a) => a.getAttribute('href')));
    for (const siblingHref of check.expectedSiblings) {
      assert.ok(bodyHrefs.has(siblingHref), `missing sibling link ${siblingHref} on ${check.file}`);
    }
  }

  // Verify no duplicate descriptions across home and ZH reference pages
  const zhDescRoutes = [
    join(outRoot, 'index.html'),
    join(outRoot, 'zh', 'claims', 'index.html'),
    join(outRoot, 'zh', 'concepts', 'index.html'),
    join(outRoot, 'zh', 'sources', 'index.html'),
    join(outRoot, 'zh', 'research', 'index.html'),
    join(outRoot, 'zh', 'print', 'index.html'),
    join(outRoot, 'zh', 'coverage', 'index.html'),
    join(outRoot, 'zh', 'changes', 'index.html'),
    join(outRoot, 'zh', 'controversies', 'index.html'),
  ];
  const seenDescs = new Map();
  for (const file of zhDescRoutes) {
    const doc = htmlParser.parse(readFileSync(file, 'utf8'));
    const desc = (doc.querySelector('head meta[name="description"]')?.getAttribute('content') ?? '').trim();
    assert.ok(desc.length >= 15, `missing or short description on ${file}`);
    assert.ok(!seenDescs.has(desc), `duplicate ZH description between ${seenDescs.get(desc)} and ${file}: ${desc}`);
    seenDescs.set(desc, file);
    assert.equal(
      doc.querySelector('head meta[property="og:image"]')?.getAttribute('content'),
      `${siteOrigin}/og-zh.png`,
      `expected dedicated /og-zh.png on ${file}`,
    );
  }
});
