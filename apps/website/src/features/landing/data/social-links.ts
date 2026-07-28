import type { ComponentType } from 'react';
import type { SimpleIcon } from 'simple-icons';
import { siGithub } from 'simple-icons';
import { LinkedinIcon, type IconProps } from '@zegui/ui';

export type SocialLink = { label: string; href: string } & (
  { kind: 'brand'; icon: SimpleIcon } | { kind: 'generic'; Icon: ComponentType<IconProps> }
);

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/joseguilhermeromano',
    kind: 'brand',
    icon: siGithub,
  },
  // TODO(José): substituir pelo slug real do seu perfil do LinkedIn.
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/SEU-USUARIO',
    kind: 'generic',
    Icon: LinkedinIcon,
  },
];
