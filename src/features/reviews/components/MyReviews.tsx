'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Pagination } from '@/components/ui/Pagination';
import { Picture } from '@/components/ui/Picture';
import { Query } from '@/components/ui/Query';
import { Stars } from '@/components/ui/Stars';
import { Empty } from '@/components/ui/Status';
import { formatDate } from '@/lib/format';
import { useGetMyReviewsQuery } from '../reviewsApi';

const REVIEWS_PER_PAGE = 10;

export function MyReviews({ userSlug }: { userSlug: string }) {
  const [page, setPage] = useState(0);
  const reviews = useGetMyReviewsQuery({ userSlug, page, limit: REVIEWS_PER_PAGE });

  return (
    <Query of={reviews}>
      {({ items, total }) =>
        items.length === 0 ? (
          <Empty title="You have not written a review yet">
            <p className="text-muted">You can review a product after it is delivered, from the order’s page.</p>
          </Empty>
        ) : (
          <>
            <ul className="divide-y divide-line border-y border-line">
              {items.map(({ slug, reviewProducts, rating, message, createdAt, status }) => (
                <li key={slug} className="flex gap-5 py-5">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-surface">
                    <Picture src={reviewProducts.imageURL?.[0]} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <Link href={`/products/${reviewProducts.slug}`} className="font-semibold hover:underline">
                        {reviewProducts.productName}
                      </Link>
                      <Stars rating={rating} />
                    </div>
                    <p className="max-w-[65ch] break-words">{message}</p>
                    <p className="text-sm text-muted">
                      {formatDate(createdAt)}
                      {status === 'inactive' && ', not shown in the shop'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <Pagination page={page} pageSize={REVIEWS_PER_PAGE} total={total} onChange={setPage} />
          </>
        )
      }
    </Query>
  );
}
