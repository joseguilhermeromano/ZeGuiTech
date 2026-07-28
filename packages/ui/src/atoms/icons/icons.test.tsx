import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { MailIcon, PhoneIcon, MapPinIcon, ClockIcon, DatabaseIcon, LinkedinIcon } from './index';

const icons = [
  ['MailIcon', MailIcon],
  ['PhoneIcon', PhoneIcon],
  ['MapPinIcon', MapPinIcon],
  ['ClockIcon', ClockIcon],
  ['DatabaseIcon', DatabaseIcon],
  ['LinkedinIcon', LinkedinIcon],
] as const;

describe.each(icons)('%s', (_name, Icon) => {
  it('renders as a decorative, aria-hidden svg by default', () => {
    const { container } = render(<Icon />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg?.querySelector('title')).toBeNull();
  });

  it('exposes an accessible name when a title is provided', () => {
    const { container } = render(<Icon title="Rótulo" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg?.querySelector('title')?.textContent).toBe('Rótulo');
  });

  it('applies the provided className', () => {
    const { container } = render(<Icon className="size-4" />);
    expect(container.querySelector('svg')).toHaveClass('size-4');
  });

  it('has no accessibility violations when used as a labelled icon', async () => {
    const { container } = render(<Icon title="Rótulo" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
