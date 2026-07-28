import type { IconProps } from './types';

/**
 * Generic "in" monogram used to represent a LinkedIn link. Not a
 * reproduction of LinkedIn's trademarked logomark — `simple-icons` (the
 * project's brand-icon source, see `BrandIcon`) has dropped LinkedIn from
 * its dataset, so this deliberately-generic glyph fills that gap without
 * recreating the official mark.
 */
export function LinkedinIcon({ title, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="8" cy="8.5" r="0.75" fill="currentColor" stroke="none" />
      <path d="M8 11v6" />
      <path d="M12 17v-3.5a2.5 2.5 0 0 1 5 0V17" />
      <path d="M12 11v1" />
    </svg>
  );
}
