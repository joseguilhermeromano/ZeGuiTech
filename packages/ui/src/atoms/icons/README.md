# icons

Generic interface icons (`MailIcon`, `PhoneIcon`, `MapPinIcon`, `ClockIcon`,
`DatabaseIcon`, `LinkedinIcon`) — original line-icon SVGs authored for this
design system, distinct from
`BrandIcon` (which renders third-party brand marks via `simple-icons`). Use
this set for UI affordances (contact methods, timestamps, location) that
have no associated brand.

**Rendering:** all Server Components — plain `<svg>`, no client-only APIs.

## Props

Every icon shares `IconProps` (`React.SVGAttributes<SVGSVGElement> & { title?: string }`).

| Prop        | Type     | Description                                                                                                                        |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `title`     | `string` | Accessible name. When provided, the icon renders `role="img"` + `<title>`. Omitted by default → `aria-hidden="true"` (decorative). |
| `className` | `string` | Size/color the icon (`size-5 text-muted-foreground`, etc.) — stroke uses `currentColor`.                                           |

## Accessibility

- Default to decorative (`aria-hidden`) because these icons are almost
  always paired with visible text (e.g. an email address next to `MailIcon`)
  — pass `title` only when the icon is the _sole_ label for something (e.g.
  an icon-only button).
- Stroke-based (`fill="none"`, `stroke="currentColor"`), so they inherit
  the surrounding text color and respect WCAG AA contrast automatically.
- `LinkedinIcon` is a deliberately generic "in" monogram, not a
  reproduction of LinkedIn's trademarked logomark — `simple-icons` (see
  `BrandIcon`) has dropped LinkedIn from its dataset, so this fills that gap
  without recreating the official mark.

## Usage

```tsx
import { MailIcon, PhoneIcon, MapPinIcon, ClockIcon } from '@zegui/ui';

// Decorative, paired with visible text:
<div className="flex items-center gap-2">
  <MailIcon className="text-muted-foreground size-4" />
  <span>contato@zegui.tech</span>
</div>;

// Icon is the only label:
<button aria-label="Enviar e-mail">
  <MailIcon title="Enviar e-mail" className="size-5" />
</button>;
```
