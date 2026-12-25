'use client';

import Link from 'next/link';
import { FiChevronDown, FiMenu } from 'react-icons/fi';
import { useGetSiteDataQuery } from '@/features/site/siteApi';
import { Dropdown } from './Dropdown';

export function CategoryMenu() {
  const { data } = useGetSiteDataQuery();

  return (
    <Dropdown
      label="All categories"
      trigger={
        <>
          <FiMenu aria-hidden /> All categories <FiChevronDown aria-hidden className="ml-auto" />
        </>
      }
      triggerClassName="mt-1.5 flex h-[53px] w-64 items-center gap-3 rounded-t-md bg-white px-5 text-sm font-semibold"
      menuClassName="left-0 max-h-[70vh] w-64 overflow-y-auto py-3"
    >
      <ul className="text-sm">
        {data?.categories.map(({ catSlug, catName }) => (
          <li key={catSlug} className="px-5 py-1.5">
            <Link href={`/products?categories=${catSlug}`} className="font-medium hover:underline">
              {catName}
            </Link>
            <ul className="mt-1 space-y-1 border-l border-line pl-3 text-xs text-muted">
              {data.subCategories
                .filter((subCategory) => subCategory.catSlug === catSlug)
                .map(({ slug, subcatName }) => (
                  <li key={slug}>
                    <Link href={`/products?subCategory=${slug}`} className="hover:text-ink hover:underline">
                      {subcatName}
                    </Link>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </Dropdown>
  );
}
