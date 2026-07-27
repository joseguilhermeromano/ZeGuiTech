# ThemeToggle

The site-wide light/dark mode control. An icon-only button, built on top of
the `Button` atom, that flips between the `light` and `dark` themes managed
by [`next-themes`](https://github.com/pacocoursey/next-themes).

**Rendering:** Client Component (`'use client'`) — required, and the only
reason for the client boundary, because `ThemeToggle` calls `next-themes`'
`useTheme()` hook, which reads/writes `document`/`localStorage` state.

**Requires a provider:** `ThemeToggle` only renders the _control_. It must
be rendered somewhere inside `next-themes`' `<ThemeProvider>`, which this
package does not export — wire that up once at the `apps/website` root
layout (e.g. `app/layout.tsx`) and mount `ThemeToggle` anywhere beneath it
(typically the site header).

## Hydration safety

`useTheme()`'s `resolvedTheme` is intentionally `undefined` during the very
first client render, before `next-themes` has had a chance to read the
persisted preference — this avoids a server/client markup mismatch. To
respect that, `ThemeToggle` tracks its own `mounted` boolean
(`useState(false)` + `useEffect(() => setMounted(true), [])`) and renders a
disabled, same-sized placeholder button until `mounted` is `true`, rather
than guessing the theme. This avoids both a hydration mismatch and layout
shift.

## Props

| Prop        | Type     | Description                                                  |
| ----------- | -------- | ------------------------------------------------------------ |
| `className` | `string` | Additional classes merged onto the underlying icon `Button`. |

## Accessibility

- The button is icon-only, so it always carries a dynamic `aria-label`
  describing the action it performs (`"Switch to light theme"` /
  `"Switch to dark theme"`), never just the current state.
- The pre-mount placeholder is also labeled (`"Toggle theme"`) and
  `disabled`, so assistive technology never encounters an unlabeled or
  falsely-interactive control.
- Inherits `Button`'s visible focus ring and disabled handling.

## Usage

```tsx
// app/layout.tsx (apps/website)
import { ThemeProvider } from 'next-themes';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

```tsx
// components/SiteHeader.tsx
import { ThemeToggle } from '@zegui/ui';

export function SiteHeader() {
  return (
    <header className="border-border flex items-center justify-between border-b px-4 py-3">
      <span className="font-sans font-semibold">ZeGuiTech</span>
      <ThemeToggle />
    </header>
  );
}
```
