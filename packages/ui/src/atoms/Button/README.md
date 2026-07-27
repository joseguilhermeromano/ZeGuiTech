# Button

The design system's base interactive atom. A styled, accessible native
`<button>` with `intent` and `size` variants driven by `class-variance-authority`.

**Rendering:** Server Component by default — `Button` does not declare
`'use client'`. It renders a plain `<button>` and accepts standard DOM
event handlers (`onClick`, etc.) as props like any native element, exactly
as it would in plain HTML/React. The client boundary belongs to whichever
page or feature component wires up interactive behavior around it, not to
this presentational atom itself.

## Props

`ButtonProps` extends `React.ButtonHTMLAttributes<HTMLButtonElement>`, so
every native button attribute (`onClick`, `disabled`, `type`, `form`,
`aria-*`, etc.) is supported in addition to the variants below.

| Prop        | Type                                  | Default     | Description                                                              |
| ----------- | ------------------------------------- | ----------- | ------------------------------------------------------------------------ |
| `intent`    | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | Visual treatment, mapped to the design system's color tokens.            |
| `size`      | `'sm' \| 'md' \| 'lg'`                | `'md'`      | Height, horizontal padding, and font size.                               |
| `className` | `string`                              | —           | Merged with the variant classes via `cn` (caller wins on conflicts).     |
| `disabled`  | `boolean`                             | —           | Native disabled state; also dims the button and disables pointer events. |
| `ref`       | `React.Ref<HTMLButtonElement>`        | —           | Forwarded to the underlying `<button>` element.                          |

## Accessibility

- Visible `:focus-visible` ring (`ring-2 ring-primary`, offset against
  `--color-background`) — the native outline is only ever removed alongside
  this replacement, never on its own.
- `disabled` wires directly to the native `disabled` attribute (dimmed via
  `disabled:opacity-50`, non-interactive via `disabled:pointer-events-none`),
  so it is correctly exposed to assistive technology without extra ARIA.
- Color combinations for every `intent` variant use the design system's
  `--color-*` tokens, which are authored to meet WCAG AA contrast in both
  light and dark mode.
- The `transition-colors` used for hover/focus states is automatically
  neutralized by the global `prefers-reduced-motion: reduce` rule in
  `@zegui/config/tailwind/theme.css` — `Button` does not need its own
  reduced-motion logic.

## Usage

```tsx
import { Button } from '@zegui/ui';

// Default: primary intent, md size
<Button onClick={() => console.log('clicked')}>Get started</Button>;

// Secondary, small
<Button intent="secondary" size="sm">
  Learn more
</Button>;

// Ghost, with an onClick handler — the 'use client' directive belongs at
// the top of the *calling* component file, not on Button itself, since
// Button stays a Server Component:
<Button intent="ghost" onClick={handleDismiss}>
  Dismiss
</Button>;
```
