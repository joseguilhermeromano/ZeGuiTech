const DIACRITICS_REGEX = /[\u0300-\u036f]/g;

/**
 * Converts a string into a URL-safe slug: lowercases, strips accents and
 * diacritics, replaces any run of non-alphanumeric characters with a single
 * hyphen, and trims leading/trailing hyphens.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(DIACRITICS_REGEX, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Truncates a string to at most `maxLength` characters, appending `suffix`
 * only when truncation actually occurs.
 */
export function truncate(input: string, maxLength: number, suffix = '…'): string {
  if (input.length <= maxLength) {
    return input;
  }

  return `${input.slice(0, maxLength).trimEnd()}${suffix}`;
}
