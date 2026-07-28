# Card

Bordered, rounded container atom used to group related content into a
visually distinct panel. Deliberately unopinionated about internal spacing —
callers control padding/layout via `className` so the same primitive fits
both dense and spacious sections.

**Rendering:** Server Component — plain `<div>`, no client-only APIs.

## Props

`CardProps` extends `React.HTMLAttributes<HTMLDivElement>` (no extra props).

| Prop        | Type                        | Description                            |
| ----------- | --------------------------- | -------------------------------------- |
| `className` | `string`                    | Merged with the base classes via `cn`. |
| `ref`       | `React.Ref<HTMLDivElement>` | Forwarded to the underlying `<div>`.   |

## Accessibility

- No implicit ARIA role — a `Card` is a generic grouping container. If it
  represents a labeled region, add `aria-labelledby` pointing at its heading
  at the call site.
- Border/background use `--color-border` / `--color-background`, authored
  for WCAG AA contrast in both light and dark mode.

## Usage

```tsx
import { Card } from '@zegui/ui';

<Card className="space-y-4 p-8">
  <h2 className="text-xl font-semibold">Sobre mim</h2>
  <p className="text-muted-foreground">...</p>
</Card>;
```
