import { Card, ClockIcon } from '@zegui/ui';
import { FadeIn } from '@zegui/animations';
import { TechGrid } from './TechGrid';
import { ConstructionIllustration } from './ConstructionIllustration';
import { techStack } from '../data/tech-stack';

export function AboutCard() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 pb-16">
      <FadeIn>
        <Card className="grid gap-10 p-8 sm:p-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-8">
            <div className="space-y-2">
              <p className="text-primary font-mono text-sm">Sobre mim</p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Desenvolvedor Full Stack
              </h2>
              <p className="text-muted-foreground text-balance">
                Mais de 7 anos de experiência em desenvolvimento de sistemas web, APIs e soluções
                escaláveis, entregando tecnologia com qualidade, performance e foco em resultados
                reais.
              </p>
            </div>

            <div className="border-border space-y-4 border-t pt-6">
              <h3 className="text-muted-foreground text-sm font-medium uppercase tracking-wide">
                Tecnologias &amp; Ferramentas
              </h3>
              <TechGrid items={techStack} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <ConstructionIllustration />
            <div className="flex items-start gap-3">
              <ClockIcon className="text-primary mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-medium">Em breve</p>
                <p className="text-muted-foreground text-sm">
                  Novas páginas, projetos, artigos e conteúdos exclusivos serão publicados.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </FadeIn>
    </section>
  );
}
