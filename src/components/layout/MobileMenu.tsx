'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useGetSiteDataQuery } from '@/features/site/siteApi';
import { MAIN_LINKS } from './navigation';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useGetSiteDataQuery();

  return (
    <div className="lg:hidden">
      <button type="button" aria-label="Menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="py-2">
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
      {isOpen && (
        <nav
          aria-label="Menu"
          onClick={(event) => (event.target as Element).closest('a') && setIsOpen(false)}
          className="absolute inset-x-0 top-full z-50 max-h-[75vh] overflow-y-auto bg-white px-4 pb-6 shadow-menu"
        >
          <ul className="divide-y divide-line">
            {[...MAIN_LINKS, { label: 'Wishlist', href: '/wishlist' }, { label: 'Become a seller', href: '/become-seller' }].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="block py-3 text-sm font-semibold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-2 text-xs text-muted">Categories</p>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {data?.categories.map(({ catSlug, catName }) => (
              <li key={catSlug}>
                <Link href={`/products?categories=${catSlug}`}>{catName}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
