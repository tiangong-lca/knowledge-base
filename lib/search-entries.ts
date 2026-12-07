import { getSource } from '@/lib/source';

export function getPublishedPaths(): string[] {
  const staticToolRoutes = ['/', '/coverage/', '/controversies/', '/timeline/', '/research/', '/sources/', '/concepts/', '/claims/', '/changes/', '/print/'];
  const paths = new Set<string>(['/']);
  for (const lang of ['zh', 'en'] as const) {
    for (const r of staticToolRoutes) {
      paths.add(r === '/' ? `/${lang}/` : `/${lang}${r}`);
    }
    for (const page of getSource(lang).getPages()) {
      paths.add(page.url.endsWith('/') ? page.url : `${page.url}/`);
    }
  }
  return [...paths];
}
