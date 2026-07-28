import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { LandingPage } from './LandingPage';

describe('LandingPage', () => {
  it('renders the "under construction" heading', () => {
    render(<LandingPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Algo incrível está sendo construído/ }),
    ).toBeInTheDocument();
  });

  it('renders GitHub, LinkedIn and e-mail links', () => {
    render(<LandingPage />);

    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/joseguilhermeromano',
    );
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Enviar e-mail/ })).toHaveAttribute(
      'href',
      'mailto:contato@zegui.tech',
    );
  });

  it('renders the tech stack grid, including a brand icon and the generic SQL icon', () => {
    render(<LandingPage />);

    expect(screen.getByText('React', { selector: 'span' })).toBeInTheDocument();
    expect(screen.getByText('SQL', { selector: 'span' })).toBeInTheDocument();
  });

  it('renders the contact section with the e-mail, phone and location', () => {
    render(<LandingPage />);

    expect(screen.getByText('contato@zegui.tech')).toBeInTheDocument();
    expect(screen.getByText('(11) 99999-9999')).toBeInTheDocument();
    expect(screen.getByText('Guarulhos - SP, Brasil')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<LandingPage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
