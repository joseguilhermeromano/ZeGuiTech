/**
 * Color tokens
 *
 * These constants are a typed *reference* to the color custom properties
 * already defined as the single source of truth in
 * `@zegui/config/tailwind/theme.css` (the `@theme` block, backed by the
 * `--zegui-*` values and their `.dark` overrides). They exist so plain
 * TypeScript/JS code that isn't writing Tailwind class names — e.g. a
 * canvas/SVG chart, or `@zegui/animations` driving a color tween — can
 * reference a token *name* type-safely instead of a hardcoded hex/oklch
 * value. Components should still prefer Tailwind utility classes
 * (`bg-primary`, `text-foreground`, etc.) directly.
 */
export const colorTokens = {
  background: 'var(--color-background)',
  foreground: 'var(--color-foreground)',
  muted: 'var(--color-muted)',
  mutedForeground: 'var(--color-muted-foreground)',
  border: 'var(--color-border)',
  primary: 'var(--color-primary)',
  primaryForeground: 'var(--color-primary-foreground)',
} as const;

export type ColorToken = keyof typeof colorTokens;
