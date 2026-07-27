# FadeIn

A `Client Component` that fades (and subtly slides) its children into view on
mount, built on GSAP via `@gsap/react`'s `useGSAP` hook.

## Usage

```tsx
import { FadeIn } from '@zegui/animations';

export function Hero() {
  return (
    <FadeIn delay={0.1} y={24} className="hero">
      <h1>José Romano</h1>
    </FadeIn>
  );
}
```

## Props

| Prop        | Type              | Default | Description                                                      |
| ----------- | ----------------- | ------- | ---------------------------------------------------------------- |
| `children`  | `React.ReactNode` | —       | Content to render and animate in.                                |
| `delay`     | `number`          | `0`     | Delay, in seconds, before the animation starts.                  |
| `y`         | `number`          | `16`    | Vertical offset (px) the content slides up from while fading in. |
| `className` | `string`          | —       | Class(es) applied to the wrapping `<div>`.                       |

## Reduced motion

`FadeIn` reads `prefers-reduced-motion` via `usePrefersReducedMotion`. When
the user has requested reduced motion, no animation runs at all — the
element is set directly to its final visible state (`opacity: 1`, `y: 0`)
with `gsap.set`. This is a hard accessibility guarantee (WCAG 2.3.3), not a
shortened or simplified animation.
