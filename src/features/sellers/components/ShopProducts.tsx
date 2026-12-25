'use client';

import { ProductBrowser } from '@/features/products/components/ProductBrowser';
import { useGetShopProductsQuery } from '@/features/products/productsApi';
import { useProductFilters } from '@/features/products/useProductFilters';

export function ShopProducts({ sellerSlug }: { sellerSlug: string }) {
  const { filters, change, clear } = useProductFilters();
  const request = useGetShopProductsQuery({ sellerSlug, filters });
  return <ProductBrowser request={request} filters={filters} onChange={change} onClear={clear} />;
}
