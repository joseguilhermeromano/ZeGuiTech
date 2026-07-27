/**
 * Typography tokens
 *
 * `fontFamilyTokens` reference the `--font-sans` / `--font-mono` custom
 * properties defined in `@zegui/config/tailwind/theme.css`. `fontSizeTokens`
 * documents the type scale intended for use via Tailwind's `text-*`
 * utilities — the rem values intentionally mirror Tailwind's default scale
 * so this file and the generated utility classes never drift apart.
 */
export const fontFamilyTokens = {
  sans: 'var(--font-sans)',
  mono: 'var(--font-mono)',
} as const;

export type FontFamilyToken = keyof typeof fontFamilyTokens;

export const fontSizeTokens = {
  xs: '0.75rem', // 12px — Tailwind `text-xs`
  sm: '0.875rem', // 14px — Tailwind `text-sm`
  base: '1rem', // 16px — Tailwind `text-base`
  lg: '1.125rem', // 18px — Tailwind `text-lg`
  xl: '1.25rem', // 20px — Tailwind `text-xl`
  '2xl': '1.5rem', // 24px — Tailwind `text-2xl`
  '3xl': '1.875rem', // 30px — Tailwind `text-3xl`
  '4xl': '2.25rem', // 36px — Tailwind `text-4xl`
} as const;

export type FontSizeToken = keyof typeof fontSizeTokens;
