import { ProductGrid } from '@/features/products/components/ProductGrid';
import type { Highlight } from '@/features/products/productFilters';
import type { Product } from '@/types/api';
import { SectionTitle } from './SectionTitle';

export function ProductSection({ highlight, products }: { highlight: Highlight; products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section>
      <SectionTitle highlight={highlight} />
      <ProductGrid products={products.slice(0, 8)} />
    </section>
  );
}
