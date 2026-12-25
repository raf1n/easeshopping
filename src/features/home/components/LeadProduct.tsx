import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { DiscountTag, ProductPrice } from '@/features/products/components/ProductPrice';
import { ProductRow } from '@/features/products/components/ProductRow';
import type { Highlight } from '@/features/products/productFilters';
import type { Product } from '@/types/api';
import { SectionTitle } from './SectionTitle';

/** One product shown large, with the next ones as a list beside it. */
export function LeadProduct({ highlight, products }: { highlight: Highlight; products: Product[] }) {
  const [lead, ...others] = products;
  if (!lead) return null;

  return (
    <section>
      <SectionTitle highlight={highlight} />
      <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-14">
        <Link href={`/products/${lead.slug}`} className="group">
          <span className="relative block aspect-4/3 overflow-hidden rounded-2xl bg-surface">
            <Picture src={lead.imageURL[0]} alt="" fill sizes="(min-width: 1024px) 680px, 100vw" className="object-cover mix-blend-multiply" />
            <DiscountTag product={lead} className="absolute top-4 left-4" />
          </span>
          <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
            <span className="display text-2xl group-hover:underline">{lead.productName}</span>
            <ProductPrice product={lead} />
          </span>
        </Link>
        <ul className="space-y-6 self-center">
          {others.slice(0, 4).map((product) => (
            <li key={product.slug}>
              <ProductRow product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
