import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ThemeToggle } from './ThemeToggle';

const setTheme = vi.fn();
let mockResolvedTheme: 'light' | 'dark' = 'light';

vi.mock('next-themes', () => ({
  useTheme: () => ({
    theme: mockResolvedTheme,
    resolvedTheme: mockResolvedTheme,
    setTheme,
  }),
}));

describe('ThemeToggle', () => {
  beforeEach(() => {
    setTheme.mockClear();
    mockResolvedTheme = 'light';
  });

  it('renders a mounted, enabled button whose aria-label reflects the current (light) theme', async () => {
    render(<ThemeToggle />);

    const button = await screen.findByRole('button', { name: 'Switch to dark theme' });
    expect(button).toBeInTheDocument();
    expect(button).toBeEnabled();
  });

  it('calls setTheme with "dark" when the current theme is light and the button is clicked', async () => {
    render(<ThemeToggle />);

    const button = await screen.findByRole('button', { name: 'Switch to dark theme' });
    fireEvent.click(button);

    expect(setTheme).toHaveBeenCalledTimes(1);
    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  it('reflects the dark theme in its aria-label and calls setTheme with "light" when clicked', async () => {
    mockResolvedTheme = 'dark';
    render(<ThemeToggle />);

    const button = await screen.findByRole('button', { name: 'Switch to light theme' });
    fireEvent.click(button);

    expect(setTheme).toHaveBeenCalledWith('light');
  });

  it('has no accessibility violations once mounted', async () => {
    const { container } = render(<ThemeToggle />);
    await screen.findByRole('button', { name: 'Switch to dark theme' });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
