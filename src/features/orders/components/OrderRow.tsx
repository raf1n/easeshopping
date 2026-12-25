import Link from 'next/link';
import { formatDate, formatMoney } from '@/lib/format';
import type { OrderDetails } from '@/types/api';
import { OrderPhotos } from './OrderPhotos';
import { OrderStatusBadge } from './OrderStatusBadge';

/** One order in a list. All of it opens the order. */
export function OrderRow({ order }: { order: OrderDetails }) {
  const { slug, createdAt, productList, orderStatus, total } = order;
  return (
    <li className="group relative grid gap-x-6 gap-y-3 py-5 sm:grid-cols-[216px_1fr_auto] sm:items-center">
      <OrderPhotos products={productList} />
      <div className="min-w-0">
        <Link
          href={`/account/orders/${slug}`}
          className="line-clamp-2 font-semibold group-hover:underline after:absolute after:inset-0"
        >
          {productList.map(({ productName }) => productName).join(', ')}
        </Link>
        <p className="mt-0.5 text-muted">{formatDate(createdAt)}</p>
        <p className="truncate text-sm text-muted">Number: {slug}</p>
      </div>
      <div className="flex items-center justify-between gap-1 sm:flex-col sm:items-end">
        <span className="display text-xl tabular-nums">{formatMoney(total)}</span>
        <OrderStatusBadge status={orderStatus} />
      </div>
    </li>
  );
}
