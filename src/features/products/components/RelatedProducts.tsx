'use client';

import { useGetRelatedProductsQuery } from '../productsApi';
import { ProductGrid } from './ProductGrid';

export function RelatedProducts({ categorySlug, currentSlug }: { categorySlug: string; currentSlug: string }) {
  const { data = [] } = useGetRelatedProductsQuery(categorySlug);
  const others = data.filter(({ slug }) => slug !== currentSlug).slice(0, 4);
  if (others.length === 0) return null;

  return (
    <section>
      <h2 className="display mb-6 text-3xl">Related products</h2>
      <ProductGrid products={others} />
    </section>
  );
}
