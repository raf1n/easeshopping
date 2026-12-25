'use client';

import { useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Pagination } from '@/components/ui/Pagination';
import { Query } from '@/components/ui/Query';
import { Stars } from '@/components/ui/Stars';
import { formatDate } from '@/lib/format';
import { useGetProductReviewsQuery } from '../reviewsApi';

const REVIEWS_PER_PAGE = 5;

export function ProductReviews({ productSlug }: { productSlug: string }) {
  const [page, setPage] = useState(0);
  const reviews = useGetProductReviewsQuery({ productSlug, page, limit: REVIEWS_PER_PAGE });

  return (
    <section>
      <h2 className="display mb-6 text-3xl">Reviews{reviews.data?.total ? ` (${reviews.data.total})` : ''}</h2>
      <Query of={reviews}>
        {({ items, total }) => (
          <>
            {items.length === 0 && <p className="text-lg text-muted">No reviews yet</p>}
            <ul className="divide-y divide-line">
              {items.map(({ slug, user, name, rating, message, createdAt }) => (
                <li key={slug} className="py-6 first:pt-0">
                  <div className="mb-3 flex items-center gap-3">
                    <Avatar src={user.avatar} name={user.fullName || name} />
                    <div>
                      <p className="font-medium">{user.fullName || name}</p>
                      <p className="text-sm text-muted">{formatDate(createdAt)}</p>
                    </div>
                    <span className="ml-auto">
                      <Stars rating={rating} />
                    </span>
                  </div>
                  <p className="max-w-[65ch] leading-relaxed break-words">{message}</p>
                </li>
              ))}
            </ul>
            <Pagination page={page} pageSize={REVIEWS_PER_PAGE} total={total} onChange={setPage} />
          </>
        )}
      </Query>
    </section>
  );
}
