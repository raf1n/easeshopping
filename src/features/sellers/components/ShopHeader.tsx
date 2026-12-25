import { FiClock, FiExternalLink, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Picture } from '@/components/ui/Picture';
import { Rating } from '@/components/ui/Stars';
import type { PublicSeller } from '@/types/api';
import { socialLinks } from '../socialLinks';

export function ShopHeader({ seller }: { seller: PublicSeller }) {
  const { shop, fullName, email, phone } = seller;
  const hours = shop?.opensAt && shop.closeAt ? `${shop.opensAt} – ${shop.closeAt}` : null;
  const details = [
    { Icon: FiMail, text: email },
    { Icon: FiPhone, text: phone },
    { Icon: FiMapPin, text: shop?.shopAddress },
    { Icon: FiClock, text: hours },
  ].filter(({ text }) => text);

  return (
    <header className="mb-12">
      {shop?.shopCover && (
        <div className="relative mb-6 h-44 overflow-hidden rounded-2xl bg-surface md:h-64">
          <Picture src={shop.shopCover} alt="" fill priority sizes="1216px" className="object-cover" />
        </div>
      )}
      <div className="flex flex-wrap items-start gap-x-8 gap-y-6">
        {shop?.shopLogo && (
          <span className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-surface">
            <Picture src={shop.shopLogo} alt="" fill sizes="96px" className="object-cover" />
          </span>
        )}
        <div className="space-y-2">
          <h1 className="display text-4xl md:text-5xl">{shop?.shopName || fullName}</h1>
          <Rating value={shop?.rating ?? 0} />
          {shop?.greetingsMessage && <p className="max-w-lg text-lg text-muted">{shop.greetingsMessage}</p>}
        </div>
        <ul className="space-y-2 md:ml-auto">
          {details.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden className="text-muted" /> {text}
            </li>
          ))}
          {socialLinks(shop?.social).map(({ name, url }) => (
            <li key={url} className="flex items-center gap-3">
              <FiExternalLink aria-hidden className="text-muted" />
              <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="hover:underline">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
