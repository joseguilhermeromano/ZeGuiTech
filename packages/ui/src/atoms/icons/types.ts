import type * as React from 'react';

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  /** Accessible label. Omit (default) to render the icon as purely decorative (`aria-hidden`). */
  title?: string;
}
