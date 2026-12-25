import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import type { Product } from '@/types/api';
import { ProductPrice } from './ProductPrice';

/** A product as one line of a short list. */
export function ProductRow({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group flex items-center gap-4">
      <span className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-surface">
        <Picture src={product.imageURL[0]} alt="" fill sizes="96px" className="object-contain mix-blend-multiply" />
      </span>
      <span className="min-w-0">
        <span className="line-clamp-2 leading-snug group-hover:underline">{product.productName}</span>
        <ProductPrice product={product} />
      </span>
    </Link>
  );
}
