'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiUser } from 'react-icons/fi';
import { useLogOut } from '@/features/auth/useLogOut';
import { useUser } from '@/features/auth/useUser';
import { Dropdown } from './Dropdown';

const LINKS = [
  { label: 'Your account', href: '/account' },
  { label: 'Orders', href: '/account/orders' },
  { label: 'Addresses', href: '/account/addresses' },
  { label: 'Questions and answers', href: '/faq' },
];

export function UserMenu() {
  const user = useUser();
  const router = useRouter();
  const logOut = useLogOut();

  if (!user) {
    return (
      <Link href="/login" className="flex items-center gap-2 font-medium hover:underline">
        <FiUser size={21} aria-hidden />
        <span className="max-sm:sr-only">Log in</span>
      </Link>
    );
  }

  return (
    <Dropdown
      label="Your account"
      trigger={<FiUser size={22} aria-hidden />}
      triggerClassName="block py-2"
      menuClassName="right-0 mt-3 w-60 rounded-2xl p-5"
    >
      <p className="mb-3 truncate text-sm text-muted">{user.fullName || user.email}</p>
      <ul className="space-y-3">
        {LINKS.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={async () => {
          await logOut();
          router.push('/');
        }}
        className="mt-4 w-full border-t border-line pt-3 text-left font-medium"
      >
        Log out
      </button>
    </Dropdown>
  );
}
