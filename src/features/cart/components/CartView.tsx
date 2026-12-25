'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { Button, ButtonLink } from '@/components/ui/Button';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Picture } from '@/components/ui/Picture';
import { QuantityPicker } from '@/components/ui/QuantityPicker';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { formatMoney } from '@/lib/format';
import { notify } from '@/lib/notify';
import type { CartProduct } from '@/types/api';
import { useChangeCartQuantityMutation, useClearCartMutation, useGetCartQuery } from '../cartApi';
import { orderTotals, unitPrice } from '../cartTotals';
import { useCart } from '../useCart';

export function CartView({ userSlug }: { userSlug: string }) {
  const cart = useGetCartQuery(userSlug);
  const [isClearing, setIsClearing] = useState(false);
  const [clearCart, clearing] = useClearCartMutation();

  const clear = async () => {
    if (await notify(clearCart(userSlug).unwrap(), 'Your cart is empty now')) setIsClearing(false);
  };

  return (
    <Query of={cart}>
      {(items) =>
        items.length === 0 ? (
          <Empty title="Your cart is empty">
            <ButtonLink href="/products">Shop now</ButtonLink>
          </Empty>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
            <ul className="divide-y divide-line bg-white">
              {items.map((item) => (
                <CartRow key={item.cartSlug} item={item} />
              ))}
            </ul>
            <aside className="space-y-4 bg-white p-6">
              <p className="flex justify-between font-medium">
                Subtotal
                <span className="text-danger">{formatMoney(orderTotals(items, null, 0).subTotal)}</span>
              </p>
              <p className="text-sm text-muted">Delivery and coupons are added at checkout.</p>
              <ButtonLink href="/checkout" className="w-full">
                Go to checkout
              </ButtonLink>
              <Button variant="outline" className="w-full" onClick={() => setIsClearing(true)}>
                Empty the cart
              </Button>
            </aside>
            {isClearing && (
              <ConfirmModal
                title="Empty your cart?"
                message="All products are removed from your cart."
                confirmLabel="Empty the cart"
                isBusy={clearing.isLoading}
                onConfirm={clear}
                onClose={() => setIsClearing(false)}
              />
            )}
          </div>
        )
      }
    </Query>
  );
}

function CartRow({ item }: { item: CartProduct }) {
  const { remove, isBusy } = useCart();
  const [changeQuantity, { isLoading }] = useChangeCartQuantityMutation();
  const change = (quantity: number) => notify(changeQuantity({ cartSlug: item.cartSlug, quantity }).unwrap());

  return (
    <li className="flex flex-wrap items-center gap-4 p-5">
      <span className="relative size-20 shrink-0">
        <Picture src={item.imageURL[0]} alt="" fill sizes="80px" className="object-contain" />
      </span>
      <div className="min-w-40 flex-1">
        <Link href={`/products/${item.slug}`} className="line-clamp-2 font-medium hover:underline">
          {item.productName}
        </Link>
        <p className="text-sm text-muted">{formatMoney(unitPrice(item))}</p>
        {item.stock < item.quantity && (
          <p className="text-sm font-medium text-danger">{item.stock > 0 ? `Only ${item.stock} left` : 'Sold out'}</p>
        )}
      </div>
      <QuantityPicker value={item.quantity} max={item.stock} disabled={isLoading} onChange={change} />
      <span className="w-24 text-right font-semibold">{formatMoney(orderTotals([item], null, 0).subTotal)}</span>
      <button type="button" aria-label={`Remove ${item.productName}`} disabled={isBusy} onClick={() => remove(item.slug)} className="p-2">
        <FiTrash2 />
      </button>
    </li>
  );
}
