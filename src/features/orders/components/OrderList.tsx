'use client';

import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { useGetOrdersQuery } from '../ordersApi';
import { OrderRow } from './OrderRow';

const ORDERS_PER_PAGE = 10;

export function OrderList({ userSlug }: { userSlug: string }) {
  const [page, setPage] = useState(0);
  const orders = useGetOrdersQuery({ userSlug, page, limit: ORDERS_PER_PAGE, sortBy: 'createdAt', sortType: 'desc' });

  return (
    <Query of={orders}>
      {({ items, total }) =>
        items.length === 0 ? (
          <Empty title="You have no orders yet">
            <ButtonLink href="/products">Shop now</ButtonLink>
          </Empty>
        ) : (
          <>
            <ul className="divide-y divide-line border-y border-line">
              {items.map((order) => (
                <OrderRow key={order.slug} order={order} />
              ))}
            </ul>
            <Pagination page={page} pageSize={ORDERS_PER_PAGE} total={total} onChange={setPage} />
          </>
        )
      }
    </Query>
  );
}
