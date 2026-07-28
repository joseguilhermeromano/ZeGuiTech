import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Card } from './Card';

describe('Card', () => {
  it('renders its children inside a bordered container', () => {
    render(<Card>Conteúdo</Card>);
    const content = screen.getByText('Conteúdo');
    expect(content).toBeInTheDocument();
    expect(content.className).toContain('border-border');
    expect(content.className).toContain('rounded-2xl');
  });

  it('merges a caller-provided className without dropping base classes', () => {
    render(<Card className="p-8">Conteúdo</Card>);
    const content = screen.getByText('Conteúdo');
    expect(content.className).toContain('p-8');
    expect(content.className).toContain('border-border');
  });

  it('forwards the ref to the underlying <div> element', () => {
    let node: HTMLDivElement | null = null;
    render(
      <Card
        ref={(el) => {
          node = el;
        }}
      >
        Conteúdo
      </Card>,
    );
    expect(node).toBeInstanceOf(HTMLDivElement);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Card>
        <h2>Título</h2>
        <p>Texto</p>
      </Card>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
