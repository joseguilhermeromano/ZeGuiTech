import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@zegui/utils';

/**
 * Style variants for {@link Button}, built with `class-variance-authority`.
 * Exported so consumers can compose the same visual treatment onto another
 * element (e.g. a Radix `Trigger` via `asChild`-style composition in a
 * future iteration) without duplicating the class list.
 */
export const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      intent: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-muted text-foreground hover:bg-muted/80',
        ghost: 'bg-transparent text-foreground hover:bg-muted',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: {
      intent: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

/**
 * `Button` — the design system's base interactive atom.
 *
 * A Server Component by default: it renders a plain native `<button>` and
 * accepts standard DOM handlers (`onClick`, etc.) as props like any native
 * element, so it does not need a `'use client'` directive itself. The
 * client boundary belongs to whichever feature/page component actually
 * wires up interactive behavior around it.
 *
 * See `README.md` in this directory for the full props table and usage
 * examples.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, intent, size, ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonVariants({ intent, size }), className)} {...props} />
    );
  },
);

Button.displayName = 'Button';
