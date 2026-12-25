import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SITE_URL } from '@/lib/config';

export function ShareLinks({ path }: { path: string }) {
  const url = encodeURIComponent(SITE_URL + path);
  const links = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, Icon: FaFacebookF },
    { name: 'X', href: `https://x.com/intent/post?url=${url}`, Icon: FaXTwitter },
    { name: 'WhatsApp', href: `https://wa.me/?text=${url}`, Icon: FaWhatsapp },
  ];

  return (
    <p className="flex items-center gap-4 text-[13px]">
      Share
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} className="p-1 hover:text-muted">
          <Icon size={16} />
        </a>
      ))}
    </p>
  );
}
