'use client';

import Link from 'next/link';
import { FiShoppingCart, FiX } from 'react-icons/fi';
import { ButtonLink } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { orderTotals, unitPrice } from '@/features/cart/cartTotals';
import { useCart } from '@/features/cart/useCart';
import { countProducts, formatMoney } from '@/lib/format';
import { CountBadge } from './CountBadge';
import { Dropdown } from './Dropdown';

export function CartMenu() {
  const { items, isBusy, remove } = useCart();

  return (
    <Dropdown
      label={`Cart, ${countProducts(items.length)}`}
      trigger={
        <>
          <FiShoppingCart size={22} aria-hidden />
          <CountBadge count={items.length} />
        </>
      }
      triggerClassName="relative block py-2"
      menuClassName="right-0 mt-3 w-84 rounded-2xl p-5"
    >
      {items.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">Your cart is empty</p>
      ) : (
        <>
          <ul className="max-h-72 divide-y divide-line overflow-y-auto">
            {items.map((item) => (
              <li key={item.cartSlug} className="flex items-center gap-3 py-3">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-surface">
                  <Picture src={item.imageURL[0]} alt="" fill sizes="64px" className="object-contain mix-blend-multiply" />
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <Link href={`/products/${item.slug}`} className="line-clamp-2 font-semibold hover:underline">
                    {item.productName}
                  </Link>
                  {item.quantity} × <span className="font-semibold">{formatMoney(unitPrice(item))}</span>
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item.productName}`}
                  disabled={isBusy}
                  onClick={() => remove(item.slug)}
                  className="p-2 disabled:opacity-40"
                >
                  <FiX />
                </button>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-line py-4 font-medium">
            Subtotal
            <span className="font-semibold tabular-nums">{formatMoney(orderTotals(items, null, 0).subTotal)}</span>
          </p>
          <div className="grid gap-2">
            <ButtonLink href="/cart" variant="outline">
              View cart
            </ButtonLink>
            <ButtonLink href="/checkout">Checkout</ButtonLink>
          </div>
        </>
      )}
    </Dropdown>
  );
}
