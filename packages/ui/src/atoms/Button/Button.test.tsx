import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Button } from './Button';

describe('Button', () => {
  it('renders with default props and is in the document', () => {
    render(<Button>Click me</Button>);

    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    // Default variants: intent="primary", size="md"
    expect(button.className).toContain('bg-primary');
    expect(button.className).toContain('h-10');
  });

  it.each([
    ['primary', 'bg-primary'],
    ['secondary', 'bg-muted'],
    ['ghost', 'bg-transparent'],
  ] as const)(
    'renders the "%s" intent variant with the expected class',
    (intent, expectedClass) => {
      render(<Button intent={intent}>Button</Button>);
      expect(screen.getByRole('button', { name: 'Button' }).className).toContain(expectedClass);
    },
  );

  it.each([
    ['sm', 'h-8'],
    ['md', 'h-10'],
    ['lg', 'h-12'],
  ] as const)('renders the "%s" size variant with the expected class', (size, expectedClass) => {
    render(<Button size={size}>Button</Button>);
    expect(screen.getByRole('button', { name: 'Button' }).className).toContain(expectedClass);
  });

  it('merges a caller-provided className without dropping variant classes', () => {
    render(<Button className="my-custom-class">Button</Button>);
    const button = screen.getByRole('button', { name: 'Button' });
    expect(button.className).toContain('my-custom-class');
    expect(button.className).toContain('bg-primary');
  });

  it('forwards the ref to the underlying <button> element', () => {
    let node: HTMLButtonElement | null = null;
    render(
      <Button
        ref={(el) => {
          node = el;
        }}
      >
        Button
      </Button>,
    );
    expect(node).toBeInstanceOf(HTMLButtonElement);
  });

  it('respects the native disabled attribute', () => {
    render(<Button disabled>Button</Button>);
    expect(screen.getByRole('button', { name: 'Button' })).toBeDisabled();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Button>Accessible button</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
