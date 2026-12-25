import { ProductRow } from '@/features/products/components/ProductRow';
import type { Highlight } from '@/features/products/productFilters';
import type { Product } from '@/types/api';
import { SectionTitle } from './SectionTitle';

interface ProductListsProps {
  lists: { highlight: Highlight; products: Product[] }[];
}

/** Several short lists side by side. */
export function ProductLists({ lists }: ProductListsProps) {
  const filled = lists.filter(({ products }) => products.length > 0);
  if (filled.length === 0) return null;

  return (
    <div className="grid gap-x-10 gap-y-14 md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
      {filled.map(({ highlight, products }) => (
        <section key={highlight}>
          <SectionTitle highlight={highlight} />
          <ul className="space-y-5">
            {products.slice(0, 4).map((product) => (
              <li key={product.slug}>
                <ProductRow product={product} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
