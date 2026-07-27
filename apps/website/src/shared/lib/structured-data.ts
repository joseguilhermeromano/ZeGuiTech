import { siteConfig } from '@/shared/config/site';

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'José Romano',
    url: siteConfig.url,
    jobTitle: 'Desenvolvedor e Consultor de Produtos Digitais',
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
  };
}
