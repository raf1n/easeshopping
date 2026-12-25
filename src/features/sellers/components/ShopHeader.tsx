import { FiClock, FiExternalLink, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Picture } from '@/components/ui/Picture';
import { Stars } from '@/components/ui/Stars';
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
    <header className="relative mb-8 overflow-hidden bg-surface p-8">
      {shop?.shopCover && (
        <>
          <Picture src={shop.shopCover} alt="" fill sizes="1216px" className="object-cover" />
          <span aria-hidden className="absolute inset-0 bg-white/85" />
        </>
      )}
      <div className="relative flex flex-wrap items-center gap-8">
        <span className="relative size-28 shrink-0 overflow-hidden rounded-full bg-white">
          <Picture src={shop?.shopLogo} alt="" fill sizes="112px" className="object-cover" />
        </span>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{shop?.shopName || fullName}</h1>
          <Stars rating={shop?.rating ?? 0} />
          {shop?.greetingsMessage && <p className="max-w-lg text-muted">{shop.greetingsMessage}</p>}
        </div>
        <ul className="space-y-2 text-sm sm:ml-auto">
          {details.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden /> {text}
            </li>
          ))}
          {socialLinks(shop?.social).map(({ name, url }) => (
            <li key={url} className="flex items-center gap-3">
              <FiExternalLink aria-hidden />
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
