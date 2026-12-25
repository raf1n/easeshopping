'use client';

import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import { useGetMegaMenuQuery, useGetSiteDataQuery } from '@/features/site/siteApi';
import { Dropdown } from './Dropdown';
import { MAIN_LINKS } from './navigation';

export function BrowseMenu() {
  const { data: site } = useGetSiteDataQuery();
  const { data: trending = [] } = useGetMegaMenuQuery();
  const trendingLinks = trending.flatMap(({ subCatList }) => subCatList);

  return (
    <Dropdown
      label="Browse the shop"
      trigger={
        <>
          Browse <FiChevronDown aria-hidden />
        </>
      }
      triggerClassName="flex h-11 items-center gap-1.5 rounded-lg px-3 font-medium hover:bg-surface aria-expanded:bg-surface"
      menuClassName="left-0 mt-3 max-h-[75vh] w-[880px] overflow-y-auto rounded-2xl"
    >
      <div className="grid grid-cols-[1fr_200px]">
        <ul className="grid grid-cols-4 gap-x-5 gap-y-8 p-7">
          {site?.categories.map(({ catSlug, catName }) => (
            <li key={catSlug}>
              <Link href={`/products?categories=${catSlug}`} className="font-semibold hover:underline">
                {catName}
              </Link>
              <ul className="mt-2 space-y-1.5 text-muted">
                {site.subCategories
                  .filter((subCategory) => subCategory.catSlug === catSlug)
                  .map(({ slug, subcatName }) => (
                    <li key={slug}>
                      <SubCategoryLink slug={slug} name={subcatName} />
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
        <ul className="space-y-3 bg-surface p-7 font-medium">
          {MAIN_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {trendingLinks.length > 0 && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-line px-7 py-4 text-muted">
          <li className="font-semibold text-ink">Trending</li>
          {trendingLinks.map(({ slug, subcatName }) => (
            <li key={slug}>
              <SubCategoryLink slug={slug} name={subcatName} />
            </li>
          ))}
        </ul>
      )}
    </Dropdown>
  );
}

function SubCategoryLink({ slug, name }: { slug: string; name: string }) {
  return (
    <Link href={`/products?subCategory=${slug}`} className="hover:text-ink hover:underline">
      {name}
    </Link>
  );
}
