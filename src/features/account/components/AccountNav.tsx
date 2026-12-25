'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { FiGrid, FiLock, FiLogOut, FiMapPin, FiPackage, FiStar, FiUser } from 'react-icons/fi';
import { useLogOut } from '@/features/auth/useLogOut';

const LINKS = [
  { href: '/account', label: 'Dashboard', Icon: FiGrid },
  { href: '/account/profile', label: 'Personal info', Icon: FiUser },
  { href: '/account/orders', label: 'Orders', Icon: FiPackage },
  { href: '/account/addresses', label: 'Addresses', Icon: FiMapPin },
  { href: '/account/reviews', label: 'Reviews', Icon: FiStar },
  { href: '/account/password', label: 'Password', Icon: FiLock },
];

export function AccountNav() {
  const pathname = usePathname();
  const router = useRouter();
  const logOut = useLogOut();
  const isCurrent = (href: string) => (href === '/account' ? pathname === href : pathname.startsWith(href));
  const nav = useRef<HTMLElement>(null);

  // On small screens the menu is a strip that scrolls sideways, so bring the current page into view.
  useEffect(() => {
    const current = nav.current?.querySelector<HTMLElement>('[aria-current]');
    if (nav.current && current) {
      nav.current.scrollLeft = current.offsetLeft - (nav.current.clientWidth - current.offsetWidth) / 2;
    }
  }, [pathname]);

  return (
    <nav ref={nav} aria-label="Account" className="relative print:hidden max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4 lg:w-52 lg:shrink-0">
      <ul className="flex gap-1 lg:sticky lg:top-24 lg:flex-col">
        {LINKS.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(href) ? 'page' : undefined}
              className="flex items-center gap-3 rounded-lg px-3 py-2 whitespace-nowrap text-muted hover:text-ink aria-[current]:bg-surface aria-[current]:font-semibold aria-[current]:text-ink"
            >
              <Icon aria-hidden /> {label}
            </Link>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={async () => {
              await logOut();
              router.push('/');
            }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 whitespace-nowrap text-muted hover:text-ink"
          >
            <FiLogOut aria-hidden /> Log out
          </button>
        </li>
      </ul>
    </nav>
  );
}
