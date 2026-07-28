import Link from 'next/link';
import type { ContactInfoItem } from '../data/contact-info';

export interface ContactItemProps {
  item: ContactInfoItem;
}

export function ContactItem({ item }: ContactItemProps) {
  const content = (
    <span className="flex items-center gap-3">
      <item.Icon className="text-primary size-5 shrink-0" />
      <span className="text-left">
        <span className="text-muted-foreground block text-xs">{item.label}</span>
        <span className="text-sm font-medium">{item.value}</span>
      </span>
    </span>
  );

  if (item.href) {
    return (
      <Link href={item.href} className="hover:text-primary inline-flex transition-colors">
        {content}
      </Link>
    );
  }

  return content;
}
