'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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

  return (
    <nav aria-label="Account" className="print:hidden xl:w-56 xl:border-r xl:border-line">
      <ul className="flex flex-wrap gap-x-6 gap-y-4 xl:flex-col xl:gap-8">
        {LINKS.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(href) ? 'page' : undefined}
              className="flex items-center gap-3 text-muted hover:text-ink aria-[current]:font-semibold aria-[current]:text-ink"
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
            className="flex items-center gap-3 text-muted hover:text-ink"
          >
            <FiLogOut aria-hidden /> Log out
          </button>
        </li>
      </ul>
    </nav>
  );
}
