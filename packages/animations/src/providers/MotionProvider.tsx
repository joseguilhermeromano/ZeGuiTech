'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isScrollTriggerRegistered = false;

/**
 * Registers the GSAP `ScrollTrigger` plugin exactly once for the app.
 *
 * Intentionally minimal: it does not hold or provide any React context.
 * Reduced-motion state is read independently by each animation primitive
 * via `usePrefersReducedMotion`, so no shared state needs to flow through
 * this provider — its only responsibility is one-time plugin registration.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (isScrollTriggerRegistered) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    isScrollTriggerRegistered = true;
  }, []);

  return <>{children}</>;
}
