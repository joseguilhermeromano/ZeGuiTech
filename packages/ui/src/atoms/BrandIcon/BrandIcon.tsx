import type { SimpleIcon } from 'simple-icons';

export interface BrandIconProps {
  /** A `SimpleIcon` data object, e.g. `siReact` imported from `simple-icons/icons`. */
  icon: SimpleIcon;
  className?: string;
  /**
   * Render the icon in the brand's official color (`icon.hex`) instead of
   * inheriting `currentColor`. Defaults to `true`, matching how brand marks
   * are conventionally displayed (a monochrome brand logo reads as muted or
   * "disabled" rather than neutral).
   */
  brandColor?: boolean;
}

/**
 * `BrandIcon` — renders a third-party brand mark from the `simple-icons`
 * dataset (GitHub, LinkedIn, React, PHP, Docker, ...) as an inline SVG.
 *
 * `simple-icons` ships vector path data only (no components), so this atom
 * is the design system's single integration point for it — every brand mark
 * in the product should render through here rather than each feature
 * inlining its own `<svg>`.
 *
 * A Server Component: plain `<svg>`, no client-only APIs.
 * See `README.md` in this directory for usage.
 */
export function BrandIcon({ icon, className, brandColor = true }: BrandIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill={brandColor ? `#${icon.hex}` : 'currentColor'}
    >
      <title>{icon.title}</title>
      <path d={icon.path} />
    </svg>
  );
}
