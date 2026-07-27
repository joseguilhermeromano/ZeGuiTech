'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motionDurations, motionEasings } from '../config/motion-tokens';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export interface FadeInProps {
  children: React.ReactNode;
  /** Delay, in seconds, before the animation starts. Defaults to `0`. */
  delay?: number;
  /** Vertical offset (px) the content slides up from while fading in. Defaults to `16`. */
  y?: number;
  className?: string;
}

/**
 * Fades (and subtly slides) its children into view on mount.
 *
 * Respects `prefers-reduced-motion`: when the user has requested reduced
 * motion, the element is snapped directly to its final, fully-visible state
 * with no animation — this is an accessibility guarantee, not just a
 * shortened animation.
 *
 * The preference is read directly from `matchMedia` inside the mount effect
 * rather than via the `usePrefersReducedMotion` hook. That hook's value is
 * forced to `false` on the server and on the first client render (to avoid
 * a hydration mismatch), only correcting itself on a follow-up render — for
 * a mount-triggered animation, that window is enough to briefly start the
 * full animation for reduced-motion users too before self-correcting. An
 * effect only ever runs client-side, so reading `matchMedia` there gives the
 * real answer immediately, with no such race.
 */
export function FadeIn({ children, delay = 0, y = 16, className }: FadeInProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;

      if (prefersReducedMotion) {
        gsap.set(containerRef.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: motionDurations.base,
          ease: motionEasings.standard,
          delay,
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
