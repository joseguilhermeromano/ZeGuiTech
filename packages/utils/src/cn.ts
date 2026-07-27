import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges className values, resolving conflicting Tailwind utility classes
 * in favor of the last one provided. This is the canonical className-merge
 * helper for the whole design system — always use this instead of
 * duplicating classname logic elsewhere.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
