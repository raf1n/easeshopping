import type { Coupon, Product } from '@/types/api';

type Priced = Pick<Product, 'price' | 'offerPrice'>;

export interface OrderTotals {
  subTotal: number;
  discount: number;
  shipping: number;
  total: number;
}

const toCents = (amount: number) => Math.round(amount * 100);

export const unitPrice = ({ price, offerPrice }: Priced) => (offerPrice > 0 ? offerPrice : price);

/** Follows the same rules as the backend, which refuses an order when the totals differ. */
export function orderTotals(
  lines: (Priced & { quantity: number })[],
  discount: Coupon['discount'] | null,
  shipping: number,
): OrderTotals {
  const subTotal = lines.reduce((sum, line) => sum + toCents(unitPrice(line)) * line.quantity, 0);
  const discountCents = discount ? Math.min(discountOn(subTotal, discount), subTotal) : 0;
  return {
    subTotal: subTotal / 100,
    discount: discountCents / 100,
    shipping,
    total: (subTotal - discountCents + toCents(shipping)) / 100,
  };
}

function discountOn(subTotalCents: number, { role, value }: Coupon['discount']): number {
  return role === 'percent' ? Math.round((subTotalCents * value) / 100) : toCents(value);
}
