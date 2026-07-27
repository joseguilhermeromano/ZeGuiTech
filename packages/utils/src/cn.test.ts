import { describe, expect, it } from 'vitest';

import { cn } from './cn';

describe('cn', () => {
  it('merges conflicting Tailwind classes, keeping the last one', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('keeps non-conflicting classes', () => {
    expect(cn('text-sm', 'font-bold')).toBe('text-sm font-bold');
  });

  it('ignores falsy values', () => {
    expect(cn('block', false, undefined, null, '', 'text-center')).toBe('block text-center');
  });

  it('supports conditional object syntax', () => {
    expect(cn('base', { hidden: true, block: false })).toBe('base hidden');
  });
});
