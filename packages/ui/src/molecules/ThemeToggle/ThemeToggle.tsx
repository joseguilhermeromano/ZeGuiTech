'use client';

import * as React from 'react';
import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { cn } from '@zegui/utils';
import { Button } from '../../atoms/Button';

const noopSubscribe = () => () => {};

/**
 * Whether this component has hydrated on the client yet. `useSyncExternalStore`
 * with a snapshot that only differs between server/client is the canonical
 * React pattern for this check — it resolves in the same render pass instead
 * of needing a `useEffect` that calls `setState` just to flip a boolean after
 * mount.
 */
function useIsMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/**
 * Square icon-button sizing shared by both the placeholder (pre-mount) and
 * the real toggle, so mounting doesn't shift layout.
 */
const ICON_BUTTON_CLASS = 'h-9 w-9 p-0';
const ICON_CLASS = 'h-4 w-4';

function SunIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

export interface ThemeToggleProps {
  /** Additional classes merged onto the underlying icon Button. */
  className?: string;
}

/**
 * `ThemeToggle` — the site-wide light/dark mode control.
 *
 * `'use client'` is required (and is the only thing forcing a client
 * boundary here) because this component reads and writes theme state via
 * `next-themes`' `useTheme()` hook, which touches `document`/`localStorage`
 * and must run in the browser.
 *
 * Must be rendered somewhere inside the app's `next-themes` `ThemeProvider`
 * (wired up at the `apps/website` root layout) — this package intentionally
 * does not provide the provider itself, only the toggle control.
 *
 * Hydration safety: `useTheme()`'s `resolvedTheme` is `undefined` on the
 * very first client render (next-themes withholds it until mount, to avoid
 * a server/client mismatch on a value that depends on `localStorage`/the
 * OS preference). Until this component has mounted, it renders a disabled
 * placeholder button of the same size instead of guessing the theme, so
 * there's no layout shift and no flash of the wrong icon.
 *
 * See `README.md` in this directory for a usage example.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  if (!mounted) {
    return (
      <Button
        intent="ghost"
        size="sm"
        className={cn(ICON_BUTTON_CLASS, className)}
        disabled
        aria-label="Toggle theme"
      >
        <span className={ICON_CLASS} aria-hidden="true" />
      </Button>
    );
  }

  const isDark = resolvedTheme === 'dark';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <Button
      intent="ghost"
      size="sm"
      className={cn(ICON_BUTTON_CLASS, className)}
      aria-label={label}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? <SunIcon className={ICON_CLASS} /> : <MoonIcon className={ICON_CLASS} />}
    </Button>
  );
}
