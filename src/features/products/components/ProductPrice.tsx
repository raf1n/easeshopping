import { formatMoney } from '@/lib/format';
import type { Product } from '@/types/api';
import { discountPercent } from '../discount';

type Priced = Pick<Product, 'price' | 'offerPrice'>;

export function ProductPrice({ product, size = 'small' }: { product: Priced; size?: 'small' | 'large' }) {
  const { price, offerPrice } = product;
  const main = `display tabular-nums ${size === 'large' ? 'text-5xl' : 'text-xl'}`;

  if (offerPrice <= 0) return <span className={main}>{formatMoney(price)}</span>;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      <span className={main}>
        <span className="sr-only">Offer price </span>
        {formatMoney(offerPrice)}
      </span>
      <s className={`tabular-nums text-muted ${size === 'large' ? 'text-xl' : 'text-sm'}`}>{formatMoney(price)}</s>
    </span>
  );
}

export function DiscountTag({ product, className = '' }: { product: Priced; className?: string }) {
  const percent = discountPercent(product);
  if (percent === 0) return null;
  return <span className={`price-tag ${className}`}>{percent}% off</span>;
}
