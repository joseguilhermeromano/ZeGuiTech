export interface SeoInput {
  title: string;
  description: string;
  path: string; // route path, e.g. "/about"
  siteName: string;
  siteUrl: string; // e.g. "https://zegui.tech"
  imageUrl?: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    images?: { url: string }[];
    type: 'website';
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    images?: string[];
  };
}

/**
 * Builds framework-agnostic SEO metadata for a page. The resulting shape is
 * intentionally close to (but not typed against) Next.js's `Metadata` type,
 * so consumers like `apps/website` can spread/adapt it without this package
 * depending on `next`.
 */
export function buildSeoMetadata(input: SeoInput): SeoMetadata {
  const canonicalUrl = new URL(input.path, input.siteUrl).toString();

  return {
    title: input.title,
    description: input.description,
    canonicalUrl,
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonicalUrl,
      siteName: input.siteName,
      type: 'website',
      ...(input.imageUrl ? { images: [{ url: input.imageUrl }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: input.title,
      description: input.description,
      ...(input.imageUrl ? { images: [input.imageUrl] } : {}),
    },
  };
}
