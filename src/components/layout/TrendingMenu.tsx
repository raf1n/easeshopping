'use client';

import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import { useGetMegaMenuQuery } from '@/features/site/siteApi';
import { Dropdown } from './Dropdown';

/** The columns that an admin chooses under "mega menu". */
export function TrendingMenu() {
  const { data } = useGetMegaMenuQuery();
  if (!data?.length) return null;

  return (
    <Dropdown
      label="Trending"
      trigger={
        <>
          Trending <FiChevronDown aria-hidden />
        </>
      }
      triggerClassName="flex h-[60px] items-center gap-1 text-sm font-semibold"
      menuClassName="left-0 flex gap-10 p-8"
    >
      {data.map(({ categoriesData, subCatList }) => (
        <div key={categoriesData.catSlug} className="min-w-36">
          <p className="mb-3 text-[13px] font-bold">{categoriesData.catName}</p>
          <ul className="space-y-2 text-sm text-muted">
            {subCatList.map(({ slug, subcatName }) => (
              <li key={slug}>
                <Link href={`/products?subCategory=${slug}`} className="hover:text-ink hover:underline">
                  {subcatName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Dropdown>
  );
}
