import { BrandIcon } from '@zegui/ui';
import type { TechStackItem } from '../data/tech-stack';

export interface TechGridProps {
  items: TechStackItem[];
}

export function TechGrid({ items }: TechGridProps) {
  return (
    <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5">
      {items.map((item) => (
        <li key={item.label} className="flex flex-col items-center gap-2 text-center">
          <div className="bg-muted flex size-12 items-center justify-center rounded-xl">
            {item.kind === 'brand' ? (
              <BrandIcon icon={item.icon} className="size-6" />
            ) : (
              <item.Icon className="text-foreground size-6" aria-hidden="true" />
            )}
          </div>
          <span className="text-muted-foreground text-xs">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
