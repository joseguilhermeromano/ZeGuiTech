import type { MetadataRoute } from 'next';
import { siteConfig } from '@/shared/config/site';

// Exigido pelo `output: 'export'`: sem isso o Next não sabe pré-renderizar
// esta rota como arquivo estático em build time.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
