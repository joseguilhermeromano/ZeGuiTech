import { describe, expect, it } from 'vitest';

import { slugify, truncate } from './string';

describe('slugify', () => {
  it('lowercases and hyphenates spaces', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('strips accents and diacritics', () => {
    expect(slugify('São Paulo é Ótimo')).toBe('sao-paulo-e-otimo');
  });

  it('replaces special characters with hyphens', () => {
    expect(slugify('Café & Código!!')).toBe('cafe-codigo');
  });

  it('collapses repeated separators', () => {
    expect(slugify('a   b---c')).toBe('a-b-c');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('  -Leading and trailing-  ')).toBe('leading-and-trailing');
  });
});

describe('truncate', () => {
  it('returns the original string when shorter than maxLength', () => {
    expect(truncate('short', 10)).toBe('short');
  });

  it('returns the original string when exactly maxLength', () => {
    expect(truncate('exact', 5)).toBe('exact');
  });

  it('truncates and appends the default suffix when too long', () => {
    expect(truncate('this is a long string', 10)).toBe('this is a…');
  });

  it('truncates and appends a custom suffix when provided', () => {
    expect(truncate('this is a long string', 10, '...')).toBe('this is a...');
  });
});
