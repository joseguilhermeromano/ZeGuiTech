/**
 * Formats an ISO date string into a human-readable long date using the
 * native `Intl.DateTimeFormat` API (e.g. "27 de julho de 2026" for
 * `pt-BR`, the default locale since this is a Brazilian dev's site).
 */
export function formatDate(isoDate: string, locale = 'pt-BR'): string {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    // Date-only ISO strings (e.g. "2026-07-27") parse as UTC midnight.
    // Pin the formatter to UTC so the displayed calendar date matches the
    // input regardless of the host machine's local timezone.
    timeZone: 'UTC',
  }).format(date);
}
