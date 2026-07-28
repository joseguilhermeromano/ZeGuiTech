import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its children with default variants', () => {
    render(<Badge>Site em construção</Badge>);
    const badge = screen.getByText('Site em construção');
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain('border-border');
    expect(badge.className).toContain('h-9');
  });

  it.each([
    ['outline', 'border-border'],
    ['primary', 'bg-primary/10'],
  ] as const)(
    'renders the "%s" intent variant with the expected class',
    (intent, expectedClass) => {
      render(<Badge intent={intent}>Badge</Badge>);
      expect(screen.getByText('Badge').className).toContain(expectedClass);
    },
  );

  it('merges a caller-provided className without dropping variant classes', () => {
    render(<Badge className="my-custom-class">Badge</Badge>);
    const badge = screen.getByText('Badge');
    expect(badge.className).toContain('my-custom-class');
    expect(badge.className).toContain('rounded-full');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Badge>Accessible badge</Badge>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
