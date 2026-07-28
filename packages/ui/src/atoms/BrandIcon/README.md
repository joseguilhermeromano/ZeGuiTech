# BrandIcon

Renders a third-party brand mark (GitHub, LinkedIn, React, PHP, Docker, ...)
from the [`simple-icons`](https://simpleicons.org) dataset as an inline SVG.
This is the design system's single integration point for brand logos — it
wraps a third-party _data_ package (vector paths + official hex colors), not
a UI component library, which keeps it compatible with the "no third-party
UI library" rule for this project.

**Rendering:** Server Component — plain `<svg>`, no client-only APIs.

## Props

| Prop         | Type         | Default | Description                                                                     |
| ------------ | ------------ | ------- | ------------------------------------------------------------------------------- |
| `icon`       | `SimpleIcon` | —       | Icon data object, e.g. `siReact` imported from `simple-icons`.                  |
| `className`  | `string`     | —       | Applied directly to the `<svg>` (size it with `size-*` / `h-*`/`w-*`).          |
| `brandColor` | `boolean`    | `true`  | When `true`, fills with the brand's official hex. When `false`, `currentColor`. |

## Accessibility

- `role="img"` plus a `<title>` (the brand's official name) gives the icon an
  accessible name without extra props at the call site.
- Purely decorative renders (icon sits next to visible text that already
  says "GitHub") should still keep the `<title>` — it's redundant but
  harmless, and avoids every call site needing `aria-hidden` bookkeeping.

## Usage

```tsx
import { BrandIcon } from '@zegui/ui';
import { siGithub, siReact } from 'simple-icons';

<BrandIcon icon={siGithub} className="size-5" />;

// Neutral (inherits text color) instead of the brand's official color:
<BrandIcon icon={siReact} className="size-6" brandColor={false} />;
```
