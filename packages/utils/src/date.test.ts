import { describe, expect, it } from 'vitest';

import { formatDate } from './date';

describe('formatDate', () => {
  it('formats an ISO date string as a long pt-BR date by default', () => {
    expect(formatDate('2026-07-27')).toBe('27 de julho de 2026');
  });

  it('formats an ISO date string using a provided locale', () => {
    expect(formatDate('2026-07-27', 'en-US')).toBe('July 27, 2026');
  });
});
