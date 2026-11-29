import { i18n } from './i18n.mjs';

export const siteOrigin = process.env.CANONICAL_ORIGIN ?? 'https://prism.tiangong.earth';

export const organizationId = 'https://www.tiangong.earth/#organization';

export const organizationEntity = {
  '@type': 'Organization',
  '@id': organizationId,
  name: 'TianGong Initiative',
  alternateName: '天工计划',
  url: 'https://www.tiangong.earth',
  sameAs: [
    'https://github.com/tiangong-lca',
    'https://prism.tiangong.earth/',
    'https://docs.tiangong.earth/',
    'https://tidas.tiangong.earth/',
    'https://pcr.tiangong.earth/',
    'https://lcdn.tiangong.earth/',
  ],
};

export const localeMetadata = {
  zh: {
    siteName: '天工 LCA 知识库',
    bookTitle: '生命周期评价的前世今生',
    title: '生命周期评价的前世今生 | 天工 LCA 知识库',
    titleTemplate: '%s | 天工 LCA 知识库',
    description: '从早期问题到方法分歧，沿着概念、模型与原始证据理解生命周期评价。',
    openGraphLocale: 'zh_CN',
    ogImage: '/og-zh.png',
    ogImageAlt: '生命周期评价的前世今生 — 天工 LCA 知识库',
    inLanguage: 'zh-CN',
  },
  en: {
    siteName: 'TianGong LCA Knowledge Base',
    bookTitle: 'The Past and Present of Life Cycle Assessment',
    title: 'The Past and Present of Life Cycle Assessment | TianGong LCA Knowledge Base',
    titleTemplate: '%s | TianGong LCA Knowledge Base',
    description: 'From early questions to methodological debates, understanding life cycle assessment through concepts, models, and primary evidence.',
    openGraphLocale: 'en_US',
    ogImage: '/og-en.png',
    ogImageAlt: 'The Past and Present of Life Cycle Assessment — TianGong LCA Knowledge Base',
    inLanguage: 'en',
  },
};

/**
 * Shared TianGong site-group sibling links (canonical per-locale URLs; never `/zh/` for static sites).
 * Matches `_docs/runbooks/workspace-seo.md` § Site-group link contract and § Brand naming table.
 */
export const siblingSites = {
  zh: [
    { id: 'portal', label: '天工 LCA', href: 'https://www.tiangong.earth/zh-CN/lca-database' },
    { id: 'docs', label: '天工 LCA 文档', href: 'https://docs.tiangong.earth/' },
    { id: 'tidas', label: 'TIDAS — 天工数据系统', href: 'https://tidas.tiangong.earth/' },
    { id: 'pcr', label: '天工 PCR', href: 'https://pcr.tiangong.earth/' },
    { id: 'lcdn', label: '天工生命周期数据网络', href: 'https://lcdn.tiangong.earth/' },
  ],
  en: [
    { id: 'portal', label: 'TianGong LCA', href: 'https://www.tiangong.earth/en/lca-database' },
    { id: 'docs', label: 'TianGong LCA Docs', href: 'https://docs.tiangong.earth/en/' },
    { id: 'tidas', label: 'TIDAS — TianGong Data System', href: 'https://tidas.tiangong.earth/en/' },
    { id: 'pcr', label: 'TianGong PCR', href: 'https://pcr.tiangong.earth/en/' },
    { id: 'lcdn', label: 'TianGong Life Cycle Data Network', href: 'https://lcdn.tiangong.earth/' },
  ],
};

export const baiduMobileMeta = {
  'applicable-device': 'pc,mobile',
};

/**
 * Returns optional Next.js `verification` metadata when `BAIDU_SITE_VERIFICATION` is set at build time.
 * Emits nothing when unset or blank.
 * @param {Record<string, string | undefined>} [env]
 */
export function buildVerificationMetadata(env = process.env) {
  const token = typeof env?.BAIDU_SITE_VERIFICATION === 'string'
    ? env.BAIDU_SITE_VERIFICATION.trim()
    : '';
  if (!token) return undefined;
  return {
    other: {
      'baidu-site-verification': token,
    },
  };
}

/**
 * Optional search-oriented `<title>` metadata overrides keyed by logical docs route.
 * Keeps canonical book/sidebar chapter titles in `config/reader-numbering.json` concise
 * while giving search engines question-led titles aligned with reader search intent.
 */
const docsSearchTitleOverrides = {
  '/docs/book/lca-database-landscape-and-history': {
    zh: '如何比较与选择 LCA 背景数据库：体系演变、系统模型与许可边界',
    en: 'Comparing & Choosing LCA Background Databases: Regions, Models & Licenses',
  },
};

/**
 * Resolves HTML `<title>` and `<meta name="description">` for a docs route while
 * preserving canonical frontmatter defaults when no override is registered.
 * @param {string} logicalPath Logical docs path without locale prefix (e.g. '/docs/book/lca-database-landscape-and-history')
 * @param {string} lang Locale code ('zh' | 'en')
 * @param {{ title?: string, description?: string }} fallback
 */
export function docsSearchMetadata(logicalPath = '', lang = i18n.defaultLanguage, fallback = {}) {
  const clean = logicalPath.replace(/\/+$/, '') || '/';
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const overrideTitle = docsSearchTitleOverrides[clean]?.[locale];
  return {
    title: overrideTitle ?? fallback.title,
    description: fallback.description,
  };
}

export function withTrailingSlash(path) {
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Resolves a site-relative path against `siteOrigin`.
 * @param {string} path
 */
export function absoluteUrl(path = '/') {
  const base = siteOrigin.replace(/\/+$/, '');
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Chinese is the x-default home at `/`; English keeps `/en/`.
 * `/zh/` is an explicit Chinese home with canonical `/`, so it is never a canonical or hreflang target.
 * @param {string} lang
 */
export function homePath(lang) {
  return lang === i18n.defaultLanguage ? '/' : `/${lang}/`;
}

/**
 * Emit hreflang entries ONLY for locales that actually publish this logical path.
 * Never emits `/zh/` for the home route.
 * @param {string} path Logical path without locale prefix (e.g. '' for home, '/docs/book/joint-production')
 * @param {readonly string[]} [availableLocales]
 */
export function languageAlternates(path = '', availableLocales = [i18n.defaultLanguage]) {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const suffix = clean.length === 0 ? '' : `/${clean}`;
  const localized = (lang) => (suffix === '' ? homePath(lang) : `/${lang}${suffix}/`);
  const published = availableLocales.filter((lang) => i18n.languages.includes(lang));
  const defaultTarget = published.includes(i18n.defaultLanguage)
    ? localized(i18n.defaultLanguage)
    : localized(published[0] ?? i18n.defaultLanguage);
  return {
    'x-default': suffix === '' ? '/' : defaultTarget,
    ...Object.fromEntries(
      published.map((lang) => [lang === 'zh' ? 'zh-CN' : lang, localized(lang)]),
    ),
  };
}

/**
 * Returns self-referencing canonical and hreflang alternates for a localized page.
 * Home resolves to `/` (zh) or `/en/` (en); every other logical path resolves to `/<lang>/<path>/`.
 * @param {string} logicalPath Logical path without locale prefix (e.g. '/coverage' or '/claims')
 * @param {string} [lang]
 * @param {readonly string[]} [availableLocales]
 */
export function localizedPageAlternates(
  logicalPath = '',
  lang = i18n.defaultLanguage,
  availableLocales = [i18n.defaultLanguage],
) {
  const clean = logicalPath.replace(/^\/+|\/+$/g, '');
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const canonical = clean.length === 0 ? homePath(locale) : `/${locale}/${clean}/`;
  return {
    canonical,
    languages: languageAlternates(clean ? `/${clean}` : '', availableLocales),
  };
}

/**
 * Builds complete OpenGraph and Twitter social metadata for a page so child routes
 * never silently inherit the homepage title or square app icon.
 * @param {{
 *   lang?: string,
 *   title: string,
 *   description: string,
 *   canonicalPath: string,
 *   type?: 'website' | 'article',
 *   enPublicEnabled?: boolean,
 * }} options
 */
export function buildSocialMetadata({
  lang = i18n.defaultLanguage,
  title,
  description,
  canonicalPath,
  type = 'website',
  enPublicEnabled = true,
}) {
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const meta = localeMetadata[locale];
  const isEn = locale === 'en';
  /** @type {'website' | 'article'} */
  const ogType = type === 'article' ? 'article' : 'website';
  /** @type {'summary_large_image'} */
  const twitterCard = 'summary_large_image';
  return {
    openGraph: {
      type: ogType,
      locale: meta.openGraphLocale,
      alternateLocale: isEn ? ['zh_CN'] : (enPublicEnabled ? ['en_US'] : []),
      siteName: meta.siteName,
      title,
      description,
      url: canonicalPath,
      images: [
        {
          url: meta.ogImage,
          width: 1200,
          height: 630,
          alt: meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: twitterCard,
      title,
      description,
      images: [meta.ogImage],
    },
  };
}

/**
 * Builds homepage JSON-LD (`Organization` + `WebSite` + `Book`) anchored to the
 * shared TianGong Initiative `@id`.
 * @param {string} [lang]
 */
export function buildHomeJsonLd(lang = i18n.defaultLanguage) {
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const meta = localeMetadata[locale];
  const homeUrl = absoluteUrl(homePath(locale));
  const websiteId = `${homeUrl}#website`;
  const bookId = `${homeUrl}#book`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationEntity,
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: homeUrl,
        name: meta.siteName,
        alternateName: meta.bookTitle,
        description: meta.description,
        inLanguage: meta.inLanguage,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'Book',
        '@id': bookId,
        name: meta.bookTitle,
        url: homeUrl,
        description: meta.description,
        inLanguage: meta.inLanguage,
        image: absoluteUrl(meta.ogImage),
        isPartOf: { '@id': websiteId },
        publisher: { '@id': organizationId },
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      },
    ],
  };
}

/**
 * Builds breadcrumb entries for a docs route using ONLY real existing canonical URLs
 * (never links to non-existent folder routes such as `/docs/appendices/`).
 * @param {string} logicalPath
 * @param {string} lang
 * @param {string} currentTitle
 */
export function buildDocBreadcrumbs(logicalPath = '/docs', lang = i18n.defaultLanguage, currentTitle = '') {
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const meta = localeMetadata[locale];
  const isEn = locale === 'en';
  const clean = logicalPath.replace(/\/+$/, '') || '/docs';
  const prefix = `/${locale}`;
  const home = { name: meta.siteName, item: absoluteUrl(homePath(locale)) };

  if (clean === '/docs') {
    return [
      home,
      { name: currentTitle || (isEn ? 'Preface' : '前言'), item: absoluteUrl(`${prefix}/docs/`) },
    ];
  }
  if (clean === '/docs/book') {
    return [
      home,
      { name: isEn ? 'Preface' : '前言', item: absoluteUrl(`${prefix}/docs/`) },
      { name: currentTitle || (isEn ? 'Reading Guide' : '阅读导论'), item: absoluteUrl(`${prefix}/docs/book/`) },
    ];
  }
  if (clean.startsWith('/docs/book/')) {
    return [
      home,
      { name: isEn ? 'Reading Guide' : '阅读导论', item: absoluteUrl(`${prefix}/docs/book/`) },
      { name: currentTitle, item: absoluteUrl(`${prefix}${clean}/`) },
    ];
  }
  if (clean.startsWith('/docs/appendices/')) {
    return [
      home,
      { name: isEn ? 'Book Guide' : '全书导览', item: absoluteUrl(`${prefix}/coverage/`) },
      { name: currentTitle, item: absoluteUrl(`${prefix}${clean}/`) },
    ];
  }
  return [
    home,
    { name: isEn ? 'Preface' : '前言', item: absoluteUrl(`${prefix}/docs/`) },
    { name: currentTitle, item: absoluteUrl(`${prefix}${clean}/`) },
  ];
}

/**
 * Builds JSON-LD (`Article` / `Chapter` + `BreadcrumbList`) for a docs/chapter page.
 * @param {{
 *   lang?: string,
 *   logicalPath?: string,
 *   canonicalPath: string,
 *   headline: string,
 *   name?: string,
 *   description?: string,
 *   unitKind?: string,
 *   ordinal?: number | null,
 * }} options
 */
export function buildDocJsonLd({
  lang = i18n.defaultLanguage,
  logicalPath = '/docs',
  canonicalPath,
  headline,
  name,
  description,
  unitKind = 'article',
  ordinal = null,
}) {
  const locale = i18n.languages.includes(lang) ? lang : i18n.defaultLanguage;
  const meta = localeMetadata[locale];
  const homeUrl = absoluteUrl(homePath(locale));
  const pageUrl = absoluteUrl(canonicalPath);
  const displayName = name || headline;
  const breadcrumbs = buildDocBreadcrumbs(logicalPath, locale, displayName);
  const isChapter = unitKind === 'chapter';

  const articleNode = {
    '@type': isChapter ? ['Article', 'Chapter'] : 'Article',
    '@id': `${pageUrl}#article`,
    headline,
    name: displayName,
    ...(description ? { description } : {}),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    inLanguage: meta.inLanguage,
    image: absoluteUrl(meta.ogImage),
    isPartOf: {
      '@type': 'Book',
      '@id': `${homeUrl}#book`,
      name: meta.bookTitle,
      url: homeUrl,
    },
    publisher: { '@id': organizationId },
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    ...(isChapter && typeof ordinal === 'number' ? { position: ordinal } : {}),
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [articleNode, breadcrumbNode],
  };
}

/**
 * Safely serializes JSON-LD for inline `<script type="application/ld+json">`.
 * @param {unknown} data
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
