'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Picture } from '@/components/ui/Picture';
import { Query } from '@/components/ui/Query';
import { Stars } from '@/components/ui/Stars';
import { Empty } from '@/components/ui/Status';
import { PAGE_SIZE } from '@/lib/config';
import { useGetSellersQuery } from '../sellersApi';

export function SellerList() {
  const [page, setPage] = useState(0);
  const sellers = useGetSellersQuery({ page, limit: PAGE_SIZE });

  return (
    <Query of={sellers}>
      {({ items, total }) =>
        items.length === 0 ? (
          <Empty title="There are no sellers yet" />
        ) : (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(({ slug, shop, fullName }) => (
                <li key={slug} className="overflow-hidden bg-white shadow-card">
                  <div className="relative h-28 bg-brand">
                    {shop?.shopCover && <Picture src={shop.shopCover} alt="" fill sizes="400px" className="object-cover" />}
                  </div>
                  <div className="p-6">
                    <span className="relative -mt-16 mb-4 block size-20 overflow-hidden rounded-full border-4 border-white bg-white">
                      <Picture src={shop?.shopLogo} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <h2 className="text-xl font-semibold">
                      <Link href={`/sellers/${slug}`} className="hover:underline">
                        {shop?.shopName || fullName}
                      </Link>
                    </h2>
                    <p className="my-2">
                      <Stars rating={shop?.rating ?? 0} />
                    </p>
                    <p className="mb-5 line-clamp-1 text-sm text-muted">{shop?.shopAddress}</p>
                    <ButtonLink href={`/sellers/${slug}`}>Visit shop</ButtonLink>
                  </div>
                </li>
              ))}
            </ul>
            <Pagination page={page} pageSize={PAGE_SIZE} total={total} onChange={setPage} />
          </>
        )
      }
    </Query>
  );
}
