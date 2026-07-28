import type { MetadataRoute } from 'next';
import { siteConfig } from '@/shared/config/site';

// Exigido pelo `output: 'export'`: sem isso o Next não sabe pré-renderizar
// esta rota como arquivo estático em build time (ela usa `new Date()`, um
// valor dinâmico por padrão).
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}
