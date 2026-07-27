import Link from 'next/link';
import { ThemeToggle } from '@zegui/ui';
import { siteConfig } from '@/shared/config/site';

export function SiteHeader() {
  return (
    <header className="border-border/60 border-b">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-sans text-sm font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-6">
          <ul className="text-muted-foreground flex items-center gap-6 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foreground transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
