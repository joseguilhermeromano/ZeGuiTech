# Badge

Small pill atom for status labels (e.g. "🚧 Site em construção") or tags.
Built with `class-variance-authority`, same pattern as `Button`.

**Rendering:** Server Component — plain `<span>`, no client-only APIs.

## Props

`BadgeProps` extends `React.HTMLAttributes<HTMLSpanElement>`.

| Prop        | Type                     | Default     | Description                                |
| ----------- | ------------------------ | ----------- | ------------------------------------------ |
| `intent`    | `'outline' \| 'primary'` | `'outline'` | Visual treatment.                          |
| `size`      | `'sm' \| 'md'`           | `'md'`      | Height, horizontal padding, and font size. |
| `className` | `string`                 | —           | Merged with variant classes via `cn`.      |

## Accessibility

- Purely presentational; if the badge conveys state that isn't otherwise
  visible in text (rare, since the label itself is text), add `role="status"`
  at the call site.
- Color pairs use the design system's `--color-*` tokens, authored for WCAG
  AA contrast in both light and dark mode.

## Usage

```tsx
import { Badge } from '@zegui/ui';

<Badge>🚧 Site em construção</Badge>;

<Badge intent="primary" size="sm">
  Novo
</Badge>;
```
