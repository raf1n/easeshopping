'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { Query } from '@/components/ui/Query';
import { ReviewForm } from '@/features/reviews/components/ReviewForm';
import { formatDate, formatMoney } from '@/lib/format';
import type { OrderDetails, OrderedProduct } from '@/types/api';
import { canReview, PAYMENT_METHOD_LABELS } from '../orderLabels';
import { useGetOrderQuery } from '../ordersApi';
import { OrderProgress } from './OrderProgress';
import { OrderStatusBadge } from './OrderStatusBadge';

export function OrderView({ slug }: { slug: string }) {
  return <Query of={useGetOrderQuery(slug)}>{(order) => <Order order={order} />}</Query>;
}

function Order({ order }: { order: OrderDetails }) {
  const [reviewing, setReviewing] = useState<OrderedProduct | null>(null);
  const { address } = order;

  return (
    <article className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/account/orders"
            className="mb-3 inline-flex items-center gap-2 text-muted hover:text-ink print:hidden"
          >
            <FiArrowLeft aria-hidden /> All orders
          </Link>
          <h1 className="display text-3xl md:text-4xl">Order from {formatDate(order.createdAt)}</h1>
          <p className="mt-1 break-all text-muted">Number: {order.slug}</p>
        </div>
        <div className="flex items-center gap-5">
          <OrderStatusBadge status={order.orderStatus} />
          <Button variant="outline" onClick={() => window.print()} className="print:hidden">
            Print
          </Button>
        </div>
      </header>

      <OrderProgress status={order.orderStatus} />

      <div className="grid gap-6 rounded-2xl bg-surface p-6 sm:grid-cols-2">
        <section>
          <h2 className="mb-2 font-semibold">Delivery address</h2>
          <p>{address.address}</p>
          <p>{[address.city, address.state, address.country].filter(Boolean).join(', ')}</p>
        </section>
        <section>
          <h2 className="mb-2 font-semibold">Payment</h2>
          <p>{PAYMENT_METHOD_LABELS[order.paymentMethod]}</p>
          <p>{order.paymentStatus === 'success' ? 'Paid' : 'Not paid yet'}</p>
        </section>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {order.productList.map((product) => (
          <li key={product.slug} className="flex flex-wrap items-center gap-4 py-5">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface">
              <Picture src={product.imageURL?.[0]} alt="" fill sizes="80px" className="object-contain mix-blend-multiply" />
            </span>
            <div className="min-w-40 flex-1">
              <Link href={`/products/${product.slug}`} className="font-medium hover:underline">
                {product.productName}
              </Link>
              <p className="text-muted">
                {product.quantity} × {formatMoney(product.offerPrice > 0 ? product.offerPrice : product.price)}
              </p>
            </div>
            {canReview(order.orderStatus) && (
              <Button variant="outline" onClick={() => setReviewing(product)} className="print:hidden">
                Write a review
              </Button>
            )}
          </li>
        ))}
      </ul>

      <dl className="ml-auto max-w-xs space-y-2 tabular-nums">
        <Row name="Subtotal" value={formatMoney(order.subTotal)} />
        {order.discount > 0 && <Row name="Discount" value={formatMoney(-order.discount)} />}
        <Row name="Delivery" value={formatMoney(order.shippingCost)} />
        <Row name="Total" value={formatMoney(order.total)} />
      </dl>

      {reviewing && <ReviewForm product={reviewing} orderSlug={order.slug} onClose={() => setReviewing(null)} />}
    </article>
  );
}

function Row({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex justify-between last:border-t last:border-line last:pt-3 last:text-xl last:font-semibold">
      <dt>{name}</dt>
      <dd>{value}</dd>
    </div>
  );
}
