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
    <form role="search" onSubmit={search} className={`flex h-11 border border-line bg-white ${className}`}>
      <input
        type="search"
        name="search"
        aria-label="Search products"
        placeholder="Search products"
        className="min-w-0 flex-1 px-4 text-sm"
      />
      <select name="categories" aria-label="Category" className="hidden w-40 border-l border-line px-3 text-xs text-muted sm:block">
        <option value="">All categories</option>
        {data?.categories.map(({ catSlug, catName }) => (
          <option key={catSlug} value={catSlug}>
            {catName}
          </option>
        ))}
      </select>
      <button type="submit" className="flex items-center gap-2 bg-brand px-5 text-sm font-semibold">
        <FiSearch aria-hidden />
        <span className="max-sm:sr-only">Search</span>
      </button>
    </form>
  );
}
