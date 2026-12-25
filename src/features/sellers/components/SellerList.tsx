'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { ButtonLink } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Picture } from '@/components/ui/Picture';
import { Query } from '@/components/ui/Query';
import { Rating } from '@/components/ui/Stars';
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
                <li key={slug} className="overflow-hidden rounded-2xl border border-line">
                  <div className="relative h-32 bg-surface">
                    {shop?.shopCover && <Picture src={shop.shopCover} alt="" fill sizes="400px" className="object-cover" />}
                  </div>
                  <div className="p-6">
                    <Avatar
                      src={shop?.shopLogo}
                      name={shop?.shopName || fullName}
                      className="-mt-16 mb-4 size-20 rounded-xl border-4 border-white"
                    />
                    <h2 className="display text-2xl">
                      <Link href={`/sellers/${slug}`} className="hover:underline">
                        {shop?.shopName || fullName}
                      </Link>
                    </h2>
                    <Rating value={shop?.rating ?? 0} />
                    <p className="mt-1 mb-5 line-clamp-1 text-muted">{shop?.shopAddress}</p>
                    <ButtonLink href={`/sellers/${slug}`} variant="outline">Visit shop</ButtonLink>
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
