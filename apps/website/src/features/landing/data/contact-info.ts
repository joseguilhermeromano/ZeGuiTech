import type { ComponentType } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, type IconProps } from '@zegui/ui';

export interface ContactInfoItem {
  label: string;
  value: string;
  href?: string;
  Icon: ComponentType<IconProps>;
}

// TODO(José): confirmar telefone/localização reais antes de publicar — os
// valores abaixo replicam o placeholder da referência visual.
export const contactInfo: ContactInfoItem[] = [
  {
    label: 'E-mail',
    value: 'contato@zegui.tech',
    href: 'mailto:contato@zegui.tech',
    Icon: MailIcon,
  },
  {
    label: 'Telefone',
    value: '(11) 99999-9999',
    href: 'tel:+5511999999999',
    Icon: PhoneIcon,
  },
  {
    label: 'Localização',
    value: 'Guarulhos - SP, Brasil',
    Icon: MapPinIcon,
  },
];
