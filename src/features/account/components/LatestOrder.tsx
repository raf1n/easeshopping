import { ButtonLink } from '@/components/ui/Button';
import { OrderPhotos } from '@/features/orders/components/OrderPhotos';
import { OrderProgress } from '@/features/orders/components/OrderProgress';
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge';
import { countProducts, formatDate, formatMoney } from '@/lib/format';
import type { OrderDetails } from '@/types/api';

export function LatestOrder({ order }: { order: OrderDetails }) {
  const { slug, createdAt, productList, orderStatus, total } = order;
  return (
    <section className="space-y-6 rounded-2xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="display text-2xl">Your latest order</h2>
          <p className="mt-1 text-muted">
            {formatDate(createdAt)}, {countProducts(productList.length)}, {formatMoney(total)}
          </p>
        </div>
        <OrderStatusBadge status={orderStatus} />
      </div>
      <OrderPhotos products={productList} className="size-20 sm:size-24" />
      <OrderProgress status={orderStatus} />
      <ButtonLink href={`/account/orders/${slug}`} className="max-sm:w-full">
        See the order
      </ButtonLink>
    </section>
  );
}
