import Link from 'next/link';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { HIGHLIGHTS, type Highlight } from '@/features/products/productFilters';
import type { Product } from '@/types/api';

export function ProductSection({ highlight, products }: { highlight: Highlight; products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold md:text-3xl">{HIGHLIGHTS[highlight]}</h2>
        <Link href={`/products?highlight=${highlight}`} className="text-sm font-semibold hover:underline">
          View all
        </Link>
      </div>
      <ProductGrid products={products.slice(0, 8)} />
    </section>
  );
}
