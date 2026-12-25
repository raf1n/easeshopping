'use client';

import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';
import { SearchForm } from '@/features/search/components/SearchForm';
import { useWishlist } from '@/features/wishlist/useWishlist';
import { countProducts } from '@/lib/format';
import { BrowseMenu } from './BrowseMenu';
import { CartMenu } from './CartMenu';
import { CountBadge } from './CountBadge';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { UserMenu } from './UserMenu';

export function Header() {
  const wishlist = useWishlist();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white print:hidden">
      <div className="shell flex h-16 items-center gap-3 lg:h-[72px] lg:gap-5">
        <MobileMenu />
        <Logo />
        <div className="hidden lg:block">
          <BrowseMenu />
        </div>
        <SearchForm className="hidden flex-1 lg:flex" />
        <nav aria-label="Main" className="hidden gap-5 font-medium xl:flex">
          <Link href="/flash-sale" className="hover:underline">
            Flash sale
          </Link>
          <Link href="/become-seller" className="hover:underline">
            Become a seller
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${countProducts(wishlist.items.length)}`}
            className="relative hidden py-2 sm:block"
          >
            <FiHeart size={22} aria-hidden />
            <CountBadge count={wishlist.items.length} />
          </Link>
          <CartMenu />
          <UserMenu />
        </div>
      </div>
      <SearchForm className="mx-4 mb-3 lg:hidden" />
    </header>
  );
}
