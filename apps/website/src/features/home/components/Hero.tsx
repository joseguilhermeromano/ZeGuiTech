import Link from 'next/link';
import { buttonVariants } from '@zegui/ui';
import { FadeIn } from '@zegui/animations';

export function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-24 sm:py-32">
      <FadeIn>
        <p className="text-primary font-mono text-sm">Olá, eu sou</p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">José Romano</h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="text-muted-foreground max-w-2xl text-balance text-lg">
          Desenvolvedor e consultor de produtos digitais. Ajudo empresas a transformar ideias em
          produtos de software bem arquitetados, performáticos e prontos para escalar.
        </p>
      </FadeIn>
      <FadeIn delay={0.3}>
        <Link href="/contact" className={buttonVariants({ intent: 'primary', size: 'lg' })}>
          Vamos conversar
        </Link>
      </FadeIn>
    </section>
  );
}
