import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PublicationShell } from '@/components/publication-shell';
import { Claim } from '@/components/evidence';
import { enClaimsMap } from '@/components/en-chapter-content';
import enMappingsFile from '@/knowledge/editions/en/mappings.json';
import { formatEnConceptTitle } from '@/lib/en-citation-format';
import { formatMathNotation } from '@/scripts/reader-math-notation.mjs';
import { EN_PUBLIC_ENABLED, isSupportedLocale } from '@/lib/i18n';
import { buildSocialMetadata, localizedPageAlternates } from '@/lib/seo-policy.mjs';
import { UI_SURFACES } from '@/lib/ui-glossary';
import catalog from '@/lib/catalog';

const enMappingConditions = (enMappingsFile.mappings ?? {}) as Record<string, string[]>;

const EN_RELATIONS: Record<string, string> = {
  related: 'Related',
  exact: 'Exact match',
  close: 'Close match',
  overlap: 'Partially overlaps',
  overlaps: 'Partially overlaps',
  broader: 'Broader scope',
  narrower: 'Narrower scope',
  'conditional-equivalence': 'Conditional equivalence',
  conditional: 'Conditional correspondence',
  'not-equivalent': 'Not directly equivalent',
  unresolved: 'Unresolved',
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const alternates = localizedPageAlternates('/concepts', lang, EN_PUBLIC_ENABLED ? ['zh', 'en'] : ['zh']);
  if (lang === 'en') {
    const title = UI_SURFACES.conceptIndex.en;
    const description = 'Core LCA concepts, cross-framework definitions, and conceptual mappings.';
    return {
      title,
      description,
      alternates,
      ...buildSocialMetadata({
        lang: 'en',
        title,
        description,
        canonicalPath: alternates.canonical,
        enPublicEnabled: EN_PUBLIC_ENABLED,
      }),
      robots: !EN_PUBLIC_ENABLED ? { index: false, follow: false } : undefined,
    };
  }
  const title = UI_SURFACES.conceptIndex.zh;
  const description = '生命周期评价核心术语与概念索引，对照英文原词、来源标准体系定义及跨体系条件映射关系。';
  return {
    title,
    description,
    alternates,
    ...buildSocialMetadata({
      lang: 'zh',
      title,
      description,
      canonicalPath: alternates.canonical,
      enPublicEnabled: EN_PUBLIC_ENABLED,
    }),
  };
}

export default async function LocalizedConceptsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isSupportedLocale(lang)) notFound();
  const conceptsById = new Map(catalog.concepts.map(c => [c.id, c]));
  const claimsById = new Map(catalog.claims.map(c => [c.id, c]));
  const mappingsByConcept = new Map<string, typeof catalog.mappings>();
  const addMapping = (conceptId: string, m: (typeof catalog.mappings)[number]) => {
    const group = mappingsByConcept.get(conceptId);
    if (group) group.push(m);
    else mappingsByConcept.set(conceptId, [m]);
  };
  for (const m of catalog.mappings) {
    addMapping(m.from, m);
    if (m.to !== m.from) addMapping(m.to, m);
  }

  if (lang === 'en') {
    return (
      <PublicationShell
        lang="en"
        logicalPath="/concepts/"
        title={UI_SURFACES.conceptIndex.en}
        description="Names are only entry points. Each concept's meaning depends on its source framework, version, object level, and scope of applicability."
      >
        <div className="concept-jump">
          {catalog.concepts.map(c => (
            <a key={c.id} href={`#${c.id}`}>{formatEnConceptTitle(c.english || c.label)}</a>
          ))}
        </div>
        {catalog.concepts.map(c => (
          <article className="concept-record" id={c.id} key={c.id}>
            <h2>
              {formatEnConceptTitle(c.english || c.label)}
              <span className="english-term">{c.label}</span>
            </h2>
            {c.definitionClaimIds.map(id => {
              const enClaim = enClaimsMap[id];
              return (
                <div className="concept-definition" key={id}>
                  <p className="claim-text">{formatMathNotation(enClaim?.text ?? claimsById.get(id)?.text ?? '')}</p>
                  {enClaim?.scope && (
                    <p className="subtle">
                      <strong>Scope:</strong> {formatMathNotation(enClaim.scope)}{' '}
                      <Link href={`/en/claims/#${id}`}>View full note &amp; sources →</Link>
                    </p>
                  )}
                </div>
              );
            })}
            {(mappingsByConcept.get(c.id) ?? []).map(m => {
              const fromConcept = conceptsById.get(m.from);
              const toConcept = conceptsById.get(m.to);
              const conditions = enMappingConditions[m.id];
              return (
                <aside className="mapping-record" key={m.id}>
                  <strong>Concept relation: {EN_RELATIONS[m.relation] ?? m.relation}</strong>
                  <p>
                    <a href={`#${m.from}`}>{formatEnConceptTitle(fromConcept?.english || fromConcept?.label)}</a> ↔{' '}
                    <a href={`#${m.to}`}>{formatEnConceptTitle(toConcept?.english || toConcept?.label)}</a>
                  </p>
                  {conditions && conditions.length > 0 && (
                    <p>{formatMathNotation(conditions.join(' '))}</p>
                  )}
                  <p>
                    {m.claimIds.map(id => (
                      <Link key={id} href={`/en/claims/#${id}`}>
                        {formatMathNotation(enClaimsMap[id]?.text ?? claimsById.get(id)?.text ?? '')}{' '}
                      </Link>
                    ))}
                  </p>
                </aside>
              );
            })}
          </article>
        ))}
      </PublicationShell>
    );
  }

  return <PublicationShell logicalPath="/concepts/" title="概念索引" description="名称只是入口。概念的含义需要结合来源体系、版本、对象层次和适用边界理解。"><div className="concept-jump">{catalog.concepts.map(c => <a key={c.id} href={`#${c.id}`}>{c.label}</a>)}</div>{catalog.concepts.map(c => <article className="concept-record" id={c.id} key={c.id}><h2>{c.label}<span className="english-term">{c.english}</span></h2>{c.aliases.length > 0 && <p className="subtle">相关名称：{c.aliases.join('、')}</p>}{c.definitionClaimIds.map(id => <Claim id={id} key={id} />)}{(mappingsByConcept.get(c.id) ?? []).map(m => <aside className="mapping-record" key={m.id}><strong>概念关系：{({ related: '相关', exact: '精确对应', close: '近似对应', overlap: '部分重叠', overlaps: '部分重叠', broader: '范围更宽', narrower: '范围更窄', 'conditional-equivalence': '条件对应', conditional: '条件对应', 'not-equivalent': '不能直接等同', unresolved: '待决' } as Record<string, string>)[m.relation] ?? m.relation}</strong><p><a href={`#${m.from}`}>{conceptsById.get(m.from)?.label}</a> ↔ <a href={`#${m.to}`}>{conceptsById.get(m.to)?.label}</a></p><p>{formatMathNotation(Array.isArray(m.conditions) ? m.conditions.map(text => text.replace(/[。；;\s]+$/, '')).join('；') : m.conditions)}</p><p>{m.claimIds.map(id => <a key={id} href={`/zh/claims/#${id}`}>{formatMathNotation(claimsById.get(id)?.text ?? '')} </a>)}</p></aside>)}</article>)}</PublicationShell>;
}
