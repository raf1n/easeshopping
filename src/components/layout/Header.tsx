'use client';

import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';
import { useWishlist } from '@/features/wishlist/useWishlist';
import { CartMenu } from './CartMenu';
import { CategoryMenu } from './CategoryMenu';
import { CountBadge } from './CountBadge';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { MAIN_LINKS } from './navigation';
import { SearchForm } from './SearchForm';
import { TrendingMenu } from './TrendingMenu';
import { UserMenu } from './UserMenu';

export function Header() {
  const wishlist = useWishlist();

  return (
    <header className="relative z-40 bg-white print:hidden">
      <div className="shell flex items-center justify-between gap-4 py-4 lg:gap-6">
        <MobileMenu />
        <Logo />
        <SearchForm className="hidden w-full max-w-[520px] lg:flex" />
        <div className="flex items-center gap-5">
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlist.items.length} products`}
            className="relative hidden py-2 sm:block"
          >
            <FiHeart size={22} aria-hidden />
            <CountBadge count={wishlist.items.length} />
          </Link>
          <CartMenu />
          <UserMenu />
        </div>
      </div>
      <SearchForm className="mx-4 mb-4 lg:hidden" />

      <div className="hidden h-[60px] bg-brand lg:block">
        <div className="shell flex items-center gap-8">
          <CategoryMenu />
          <TrendingMenu />
          <nav aria-label="Main" className="flex-1">
            <ul className="flex gap-7 text-sm font-semibold">
              {MAIN_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/become-seller" className="bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-ink">
            Become a seller
          </Link>
        </div>
      </div>
    </header>
  );
}
