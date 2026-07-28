import Link from 'next/link';
import { buttonVariants, BrandIcon, MailIcon } from '@zegui/ui';
import { socialLinks } from '../data/social-links';
import { contactInfo } from '../data/contact-info';

const email = contactInfo.find((item) => item.label === 'E-mail');

const linkClassName = buttonVariants({ intent: 'ghost', size: 'lg' }).concat(
  ' border-border gap-2 border',
);

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-4">
      {socialLinks.map((social) => (
        <Link
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer noopener"
          className={linkClassName}
        >
          {social.kind === 'brand' ? (
            <BrandIcon icon={social.icon} className="size-5" brandColor={false} />
          ) : (
            <social.Icon className="size-5" />
          )}
          {social.label}
        </Link>
      ))}
      {email ? (
        <Link href={email.href ?? '#'} className={linkClassName}>
          <MailIcon className="size-5" />
          Enviar e-mail
        </Link>
      ) : null}
    </div>
  );
}
