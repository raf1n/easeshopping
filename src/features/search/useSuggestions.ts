import { skipToken } from '@reduxjs/toolkit/query';
import { useGetSiteDataQuery } from '@/features/site/siteApi';
import { useDebounced } from '@/lib/useDebounced';
import type { Product } from '@/types/api';
import { useGetProductSuggestionsQuery } from './searchApi';
import { findShopSections } from './shopSections';

const SHORTEST_TEXT = 2;
const TYPING_PAUSE = 250;

export interface Suggestion {
  href: string;
  label: string;
  kind?: string;
  product?: Product;
}

export function searchHref(text: string, category: string): string {
  const params = new URLSearchParams();
  if (category) params.set('categories', category);
  if (text) params.set('search', text);
  return params.size > 0 ? `/products?${params}` : '/products';
}

/** What to offer for the text so far. Earlier products stay visible until the new ones arrive. */
export function useSuggestions(text: string, category: string) {
  const { data: siteData } = useGetSiteDataQuery();
  const search = useDebounced(text, TYPING_PAUSE);
  const { data, isFetching } = useGetProductSuggestionsQuery(
    search.length < SHORTEST_TEXT ? skipToken : { search, category: category || undefined },
  );

  if (text.length < SHORTEST_TEXT) return { suggestions: [], isUpdating: false, hasNoProducts: false };

  const isUpdating = search !== text || isFetching;
  const products = data?.items ?? [];
  const suggestions: Suggestion[] = [
    ...products.map((product) => ({ href: `/products/${product.slug}`, label: product.productName, product })),
    ...findShopSections(text, siteData),
  ];
  if (products.length > 0) suggestions.push({ href: searchHref(text, category), label: `See all results for “${text}”` });

  return { suggestions, isUpdating, hasNoProducts: !isUpdating && data?.total === 0 };
}
