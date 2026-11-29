import type { Metadata } from 'next';
import { SiteChrome, SiteProvider } from '@/components/site-header';
import { getPublishedPaths } from '@/lib/search-entries';
import { EN_PUBLIC_ENABLED } from '@/lib/i18n';
import {
  baiduMobileMeta,
  buildSocialMetadata,
  buildVerificationMetadata,
  languageAlternates,
  localeMetadata,
  siteOrigin,
} from '@/lib/seo-policy.mjs';
import '../global.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: localeMetadata.zh.title, template: localeMetadata.zh.titleTemplate },
  description: localeMetadata.zh.description,
  alternates: {
    canonical: '/',
    languages: languageAlternates('', EN_PUBLIC_ENABLED ? ['zh', 'en'] : ['zh']),
  },
  verification: buildVerificationMetadata(),
  other: baiduMobileMeta,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo-light.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
  },
  ...buildSocialMetadata({
    lang: 'zh',
    title: localeMetadata.zh.title,
    description: localeMetadata.zh.description,
    canonicalPath: '/',
    type: 'website',
    enPublicEnabled: EN_PUBLIC_ENABLED,
  }),
};

export default function EntryRootLayout({ children }: { children: React.ReactNode }) {
  const publishedPaths = getPublishedPaths();
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <SiteProvider lang="zh" publishedPaths={publishedPaths}>
          <a className="skip-link" href="#main-content">跳转到正文</a>
          <SiteChrome lang="zh">{children}</SiteChrome>
        </SiteProvider>
      </body>
    </html>
  );
}
