import { Badge } from '@zegui/ui';
import { FadeIn } from '@zegui/animations';
import { SocialLinks } from './SocialLinks';
import { siteConfig } from '@/shared/config/site';

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 py-24 text-center sm:py-32">
      <FadeIn>
        <Badge>🚧 Site em construção</Badge>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          Algo incrível está sendo <span className="text-primary">construído</span>.
        </h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="text-muted-foreground max-w-2xl text-balance text-lg">
          O novo site da {siteConfig.name} está em desenvolvimento. Em breve, você encontrará
          conteúdos, projetos e soluções inovadoras em tecnologia.
        </p>
      </FadeIn>
      <FadeIn delay={0.3}>
        <SocialLinks />
      </FadeIn>
    </section>
  );
}
