import { formatMoney } from '@/lib/format';
import type { Product } from '@/types/api';

type Size = 'small' | 'large';

export function ProductPrice({ product, size = 'small' }: { product: Pick<Product, 'price' | 'offerPrice'>; size?: Size }) {
  const { price, offerPrice } = product;
  const main = size === 'large' ? 'text-2xl' : 'text-base';
  const old = size === 'large' ? 'text-base' : 'text-sm';

  if (offerPrice <= 0) return <span className={`${main} font-semibold text-danger`}>{formatMoney(price)}</span>;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 font-semibold">
      <span className={`${main} text-danger`}>
        <span className="sr-only">Offer price </span>
        {formatMoney(offerPrice)}
      </span>
      <s className={`${old} font-normal text-muted`}>{formatMoney(price)}</s>
    </span>
  );
}
