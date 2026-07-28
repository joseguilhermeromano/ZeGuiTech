import * as React from 'react';
import { cn } from '@zegui/utils';

export type CardProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * `Card` — bordered, rounded container atom used to group related content
 * (e.g. a bio section, a contact block) into a visually distinct panel.
 *
 * A Server Component: plain `<div>`, no client-only APIs. See `README.md`
 * in this directory for usage.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('border-border bg-background rounded-2xl border', className)}
      {...props}
    />
  );
});

Card.displayName = 'Card';
