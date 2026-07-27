/**
 * Spacing tokens
 *
 * The design system follows Tailwind's default spacing scale (a 0.25rem /
 * 4px base unit) for all layout spacing — prefer Tailwind's `p-*`, `m-*`,
 * and `gap-*` utilities directly rather than reaching for these constants.
 *
 * This small named scale exists only for component-internal spacing
 * decisions where a semantic name (e.g. "the gap between an icon and its
 * label") reads better in component source than a raw Tailwind step
 * number, while still resolving to a value on the same 4px grid.
 */
export const spacingTokens = {
  xs: '0.5rem', // 8px — Tailwind `2`
  sm: '0.75rem', // 12px — Tailwind `3`
  md: '1rem', // 16px — Tailwind `4`
  lg: '1.5rem', // 24px — Tailwind `6`
  xl: '2rem', // 32px — Tailwind `8`
} as const;

export type SpacingToken = keyof typeof spacingTokens;
