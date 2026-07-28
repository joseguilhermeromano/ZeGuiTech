import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@zegui/utils';

/**
 * Style variants for {@link Badge}, built with `class-variance-authority`.
 */
export const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border font-sans text-sm font-medium',
  {
    variants: {
      intent: {
        outline: 'border-border text-foreground bg-transparent',
        primary: 'border-primary/30 text-primary bg-primary/10',
      },
      size: {
        sm: 'h-7 px-3 text-xs',
        md: 'h-9 px-4 text-sm',
      },
    },
    defaultVariants: {
      intent: 'outline',
      size: 'md',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

/**
 * `Badge` — small pill atom for status/labels (e.g. "Site em construção").
 *
 * A Server Component: plain `<span>`, no interactivity or client-only APIs.
 * See `README.md` in this directory for props and usage.
 */
export function Badge({ className, intent, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ intent, size }), className)} {...props} />;
}
