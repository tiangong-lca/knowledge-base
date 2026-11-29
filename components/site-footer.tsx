import type { Locale } from '@/lib/i18n';
import { UI_SURFACES } from '@/lib/ui-glossary';
import { siblingSites } from '@/lib/seo-policy.mjs';
import enUi from '@/config/editions/en/ui.json';

export function SiteFooter({ lang = 'zh' }: { lang?: Locale }) {
  const isEn = lang === 'en';
  const prefix = `/${lang}`;
  const siblings = isEn ? siblingSites.en : siblingSites.zh;

  return (
    <footer
      className="site-footer"
      style={{
        flexDirection: 'column',
        gap: '1.25rem',
        width: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1.25rem 2rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <strong>{isEn ? enUi.footer.title : '天工 LCA 知识库'}</strong>
          <p style={{ margin: '0.25rem 0 0' }}>
            {isEn ? enUi.footer.tagline : '每个判断均可回溯出处，每次修订说明所改之处。'}
          </p>
        </div>
        <nav aria-label={isEn ? 'Footer navigation' : '页脚导航'}>
          <a href={`${prefix}/timeline/`}>{UI_SURFACES.timeline[lang]}</a>
          <a href={`${prefix}/controversies/`}>{UI_SURFACES.controversies[lang]}</a>
          <a href={`${prefix}/changes/`}>{UI_SURFACES.revisionsErrata[lang]}</a>
          <a href={`${prefix}/print/`}>{UI_SURFACES.fullTextPrint[lang]}</a>
          <a href="https://github.com/tiangong-lca/knowledge-base">GitHub</a>
        </nav>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: '0.6rem 1.25rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--color-fd-border)',
        }}
      >
        <span
          style={{
            fontWeight: 500,
            color: 'var(--color-fd-foreground)',
            whiteSpace: 'nowrap',
          }}
        >
          {isEn ? 'TianGong Ecosystem' : '天工生态站点'}
        </span>
        <nav
          aria-label={isEn ? 'TianGong sibling sites' : '天工关联站点'}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem 1.2rem',
          }}
        >
          {siblings.map((site) => (
            <a
              key={site.id}
              href={site.href}
              style={{ textDecoration: 'underline', textUnderlineOffset: '0.2em' }}
            >
              {site.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
