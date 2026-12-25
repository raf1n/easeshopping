import type { Product } from '@/types/api';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, columns = 4 }: { products: Product[]; columns?: 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 md:gap-6 md:grid-cols-3 ${columns === 4 ? 'lg:grid-cols-4' : ''}`}>
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
