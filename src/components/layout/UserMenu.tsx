'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiUser } from 'react-icons/fi';
import { useLogOut } from '@/features/auth/useLogOut';
import { useUser } from '@/features/auth/useUser';
import { Dropdown } from './Dropdown';

const LINKS = [
  { label: 'Dashboard', href: '/account' },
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
      <Link href="/login" className="flex items-center gap-2 text-sm font-semibold hover:underline">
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
      menuClassName="right-0 w-56 border-t-3 border-brand p-5"
    >
      <p className="mb-3 truncate text-sm text-muted">Hi, {user.fullName || user.email}</p>
      <ul className="space-y-3 text-sm">
        {LINKS.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="hover:font-semibold">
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
        className="mt-4 w-full border-t border-line pt-3 text-left text-sm font-semibold"
      >
        Log out
      </button>
    </Dropdown>
  );
}
