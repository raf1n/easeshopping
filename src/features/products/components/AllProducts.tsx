'use client';

import { useGetProductsQuery } from '../productsApi';
import { useProductFilters } from '../useProductFilters';
import { ProductBrowser } from './ProductBrowser';

export function AllProducts() {
  const { filters, change, clear } = useProductFilters();
  return (
    <ProductBrowser request={useGetProductsQuery(filters)} filters={filters} onChange={change} onClear={clear} />
  );
}
