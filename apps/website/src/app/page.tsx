import { LandingPage } from '@/features/landing';
import { buildPersonJsonLd } from '@/shared/lib/structured-data';

export default function Home() {
  const personJsonLd = buildPersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <LandingPage />
    </>
  );
}
