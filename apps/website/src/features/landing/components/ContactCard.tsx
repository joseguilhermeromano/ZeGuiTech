import { Card } from '@zegui/ui';
import { FadeIn } from '@zegui/animations';
import { ContactItem } from './ContactItem';
import { contactInfo } from '../data/contact-info';

export function ContactCard() {
  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 pb-24">
      <FadeIn>
        <Card className="flex flex-col gap-8 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Vamos conversar?</h2>
            <p className="text-muted-foreground max-w-sm text-balance">
              Estou aberto a novas oportunidades e projetos desafiadores. Entre em contato!
            </p>
          </div>

          <ul className="flex flex-col gap-5 sm:flex-row sm:gap-10">
            {contactInfo.map((item) => (
              <li key={item.label}>
                <ContactItem item={item} />
              </li>
            ))}
          </ul>
        </Card>
      </FadeIn>
    </section>
  );
}
