import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from './Hero';

describe('Hero', () => {
  it('renders the main heading with José Romano’s name', () => {
    render(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: 'José Romano' })).toBeInTheDocument();
  });

  it('renders a call-to-action link to the contact page', () => {
    render(<Hero />);

    expect(screen.getByRole('link', { name: 'Vamos conversar' })).toHaveAttribute(
      'href',
      '/contact',
    );
  });
});
