import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { siGithub } from 'simple-icons';
import { BrandIcon } from './BrandIcon';

describe('BrandIcon', () => {
  it('renders an accessible svg with the brand title', () => {
    const { container } = render(<BrandIcon icon={siGithub} />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('role', 'img');
    expect(container.querySelector('title')?.textContent).toBe(siGithub.title);
  });

  it('fills with the brand color by default', () => {
    const { container } = render(<BrandIcon icon={siGithub} />);
    expect(container.querySelector('svg')).toHaveAttribute('fill', `#${siGithub.hex}`);
  });

  it('falls back to currentColor when brandColor is false', () => {
    const { container } = render(<BrandIcon icon={siGithub} brandColor={false} />);
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor');
  });

  it('applies the provided className to the svg', () => {
    const { container } = render(<BrandIcon icon={siGithub} className="size-5" />);
    expect(container.querySelector('svg')).toHaveClass('size-5');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<BrandIcon icon={siGithub} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
