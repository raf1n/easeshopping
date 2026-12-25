'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { formatDate, formatMoney } from '@/lib/format';
import { useGetOrdersQuery } from '../ordersApi';
import { OrderStatusBadge } from './OrderStatusBadge';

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
            <ul className="divide-y divide-line border border-line">
              {items.map((order) => (
                <li key={order.slug} className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4 text-sm">
                  <div className="min-w-44 flex-1">
                    <Link href={`/account/orders/${order.slug}`} className="font-semibold break-all hover:underline">
                      {order.slug}
                    </Link>
                    <p className="text-muted">
                      {formatDate(order.createdAt)}, {order.productList.length} products
                    </p>
                  </div>
                  <OrderStatusBadge status={order.orderStatus} />
                  <span className="w-24 text-right font-semibold">{formatMoney(order.total)}</span>
                </li>
              ))}
            </ul>
            <Pagination page={page} pageSize={ORDERS_PER_PAGE} total={total} onChange={setPage} />
          </>
        )
      }
    </Query>
  );
}
