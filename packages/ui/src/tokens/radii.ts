/**
 * Radius tokens
 *
 * Named corner-radius scale matching Tailwind's default `rounded-*` steps,
 * so components reference the same values whether they use the Tailwind
 * utility class or need the raw value (e.g. for a third-party component
 * that takes a numeric radius prop). `Button` uses `md` via `rounded-md`.
 */
export const radiusTokens = {
  sm: '0.25rem', // Tailwind `rounded-sm`
  md: '0.375rem', // Tailwind `rounded-md` — used by Button
  lg: '0.5rem', // Tailwind `rounded-lg`
  full: '9999px', // Tailwind `rounded-full`
} as const;

export type RadiusToken = keyof typeof radiusTokens;
