'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { FiGrid, FiLock, FiLogOut, FiMapPin, FiPackage, FiStar, FiUser } from 'react-icons/fi';
import { Avatar } from '@/components/ui/Avatar';
import { useLogOut } from '@/features/auth/useLogOut';
import { useUser } from '@/features/auth/useUser';

const LINKS = [
  { href: '/account', label: 'Overview', Icon: FiGrid },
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
  const user = useUser();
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
    <div className="space-y-5 self-start print:hidden lg:sticky lg:top-24 lg:w-60 lg:shrink-0">
      {user && (
        <div className="flex items-center gap-3 lg:px-3">
          <Avatar src={user.avatar} name={user.fullName || user.email} className="size-12 rounded-full" />
          <p className="min-w-0 leading-snug">
            <span className="block truncate font-semibold">{user.fullName}</span>
            <span className="block truncate text-sm text-muted">{user.email}</span>
          </p>
        </div>
      )}
      <nav ref={nav} aria-label="Account" className="relative max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4">
        <ul className="flex gap-1 lg:flex-col">
          {LINKS.map(({ href, label, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrent(href) ? 'page' : undefined}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 whitespace-nowrap text-muted hover:bg-surface hover:text-ink aria-[current]:bg-surface aria-[current]:font-semibold aria-[current]:text-ink"
              >
                <Icon aria-hidden /> {label}
              </Link>
            </li>
          ))}
          <li className="lg:mt-3 lg:border-t lg:border-line lg:pt-3">
            <button
              type="button"
              onClick={async () => {
                await logOut();
                router.push('/');
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 whitespace-nowrap text-muted hover:text-ink"
            >
              <FiLogOut aria-hidden /> Log out
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
