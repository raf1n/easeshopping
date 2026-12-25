import { formatMoney } from '@/lib/format';
import { endOfShopDay } from '@/lib/shopDay';
import type { Coupon } from '@/types/api';

/** Why a coupon cannot be used for this order, or null. The backend checks it again when the order is placed. */
export function couponProblem(coupon: Coupon, subTotal: number, now = Date.now()): string | null {
  if (coupon.status !== 'active') return 'This coupon cannot be used';
  if (endOfShopDay(coupon.expiredDate) <= now) return 'This coupon has expired';
  if (coupon.applyQty >= coupon.itemsNumber) return 'This coupon has been used up';
  if (subTotal < coupon.minimumPurchase) {
    return `This coupon is for orders of ${formatMoney(coupon.minimumPurchase)} or more`;
  }
  return null;
}
