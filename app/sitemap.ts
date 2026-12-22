import { MetadataRoute } from 'next';
import { getAllNews } from '@/lib/cms';

const BASE = 'https://finnova.eu';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = ['es', 'en', 'fr', 'it'];
  
  // 1. Root and static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  ];

  // Multilingual static pages
  const paths = [
    '',
    '/programas/life',
    '/programas/horizon',
    '/programas/interreg',
    '/programas/erasmus',
    '/programas/economia-circular',
    '/servicios/consultoria-europea',
    '/servicios/aceleradora-startup',
    '/servicios/alertas-mailing',
    '/servicios/empleabilidad',
    '/servicios/cursos-fondos-europeos',
    '/servicios/seminarios',
    '/noticias',
    '/privacidad',
    '/cookies',
    '/proteccion-datos',
    '/equipo',
  ];

  for (const locale of locales) {
    for (const p of paths) {
      if (p === '' && locale === 'es') continue; // Handled by root BASE
      staticRoutes.push({
        url: `${BASE}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: p.includes('noticias') ? 'daily' : 'weekly',
        priority: p === '' ? 1.0 : 0.8,
      });
    }
  }

  // 2. Fetch news
  let newsRoutes: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    try {
      const news = await getAllNews(locale);
      for (const n of news) {
        if (!n.slug) continue;
        newsRoutes.push({
          url: `${BASE}/${locale}/noticias/${n.slug}`,
          lastModified: n.date ? new Date(n.date) : new Date(),
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      }
    } catch {}
  }

  return [...staticRoutes, ...newsRoutes];
}
