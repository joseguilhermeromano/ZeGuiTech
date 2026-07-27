/**
 * Shared motion tokens for consistent timing and easing across every
 * animation in the product. Import these instead of hard-coding raw
 * duration/easing values in primitives or one-off animations.
 */

export const motionDurations = {
  /** Micro-interactions: hover states, small UI feedback. */
  fast: 0.2,
  /** Default duration for most entrance/exit animations. */
  base: 0.4,
  /** Larger, more deliberate transitions (hero reveals, page transitions). */
  slow: 0.8,
} as const;

export const motionEasings = {
  /** Default easing for most UI motion — smooth deceleration. */
  standard: 'power2.out',
  /** Stronger, more dramatic easing for emphasized or hero-level motion. */
  emphasized: 'power3.inOut',
} as const;

export type MotionDuration = keyof typeof motionDurations;
export type MotionEasing = keyof typeof motionEasings;
