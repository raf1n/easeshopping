'use client';

import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useGetSiteDataQuery } from '@/features/site/siteApi';

export function SearchForm({ className = '' }: { className?: string }) {
  const router = useRouter();
  const { data } = useGetSiteDataQuery();

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const name of ['categories', 'search']) {
      const value = String(form.get(name) ?? '').trim();
      if (value) params.set(name, value);
    }
    router.push(`/products?${params}`);
  };

  return (
    <form role="search" onSubmit={search} className={`flex h-11 rounded-lg bg-surface focus-within:outline-2 focus-within:outline-ink ${className}`}>
      <input
        type="search"
        name="search"
        aria-label="Search products"
        placeholder="Search products"
        className="min-w-0 flex-1 bg-transparent px-4 outline-none"
      />
      <select name="categories" aria-label="Category" className="hidden w-40 bg-transparent px-2 text-sm text-muted sm:block">
        <option value="">All categories</option>
        {data?.categories.map(({ catSlug, catName }) => (
          <option key={catSlug} value={catSlug}>
            {catName}
          </option>
        ))}
      </select>
      <button type="submit" aria-label="Search" className="grid w-12 shrink-0 place-items-center">
        <FiSearch size={18} aria-hidden />
      </button>
    </form>
  );
}
