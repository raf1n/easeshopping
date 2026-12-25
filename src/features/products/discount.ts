import type { Product } from '@/types/api';

/** The part of the price that an offer takes off, as a whole percentage. 0 without a real discount. */
export function discountPercent({ price, offerPrice }: Pick<Product, 'price' | 'offerPrice'>): number {
  if (!(offerPrice > 0) || offerPrice >= price) return 0;
  return Math.floor(((price - offerPrice) / price) * 100);
}
