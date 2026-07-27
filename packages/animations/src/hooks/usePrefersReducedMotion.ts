'use client';

import { useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Reads the user's `prefers-reduced-motion` preference and keeps it in sync
 * with live changes (e.g. the user toggling the OS setting while the page is
 * open).
 *
 * SSR-safe: `getServerSnapshot` always returns `false` on the server and
 * during the initial client render (React reconciles this via
 * `useSyncExternalStore`, so there's no server/client mismatch), then
 * updates to the real value before any animation-triggering effect runs.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
