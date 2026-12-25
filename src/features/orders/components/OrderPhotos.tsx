import { Picture } from '@/components/ui/Picture';
import type { OrderedProduct } from '@/types/api';

const SHOWN = 3;

/** The first products of an order, and how many more there are. */
export function OrderPhotos({ products, className = 'size-16' }: { products: OrderedProduct[]; className?: string }) {
  const hidden = products.length - SHOWN;
  return (
    <span aria-hidden className="flex shrink-0 gap-2">
      {products.slice(0, SHOWN).map(({ slug, imageURL }) => (
        <span key={slug} className={`relative overflow-hidden rounded-lg bg-surface ${className}`}>
          <Picture src={imageURL?.[0]} alt="" fill sizes="96px" className="object-cover" />
        </span>
      ))}
      {hidden > 0 && <span className="self-center px-1 text-muted">+{hidden}</span>}
    </span>
  );
}
