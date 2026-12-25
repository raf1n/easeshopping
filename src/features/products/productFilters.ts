import { pageFromUrl } from '@/lib/pageFromUrl';
import type { PageQuery } from '@/types/api';

export const HIGHLIGHTS = {
  isFeatured: 'Featured',
  isTopProduct: 'Top rated',
  isPopular: 'Popular',
  isBestProduct: 'Best products',
  isNewArrival: 'New arrivals',
} as const;
export type Highlight = keyof typeof HIGHLIGHTS;

export const SORTS = {
  newest: { label: 'Newest first', sortBy: 'createdAt', sortType: 'desc' },
  priceLow: { label: 'Price: low to high', sortBy: 'price', sortType: 'asc' },
  priceHigh: { label: 'Price: high to low', sortBy: 'price', sortType: 'desc' },
  rating: { label: 'Best rated', sortBy: 'rating', sortType: 'desc' },
} as const satisfies Record<string, { label: string } & Pick<PageQuery, 'sortBy' | 'sortType'>>;
export type Sort = keyof typeof SORTS;

export interface ProductFilters {
  categories: string[];
  brands: string[];
  subCategory?: string;
  highlight?: Highlight;
  search?: string;
  min?: number;
  max?: number;
  /** Counts from 0. The address bar counts from 1. */
  page: number;
  sort: Sort;
}

export function filtersFromUrl(params: Pick<URLSearchParams, 'get'>): ProductFilters {
  return {
    categories: words(params.get('categories')),
    brands: words(params.get('brands')),
    subCategory: params.get('subCategory') || undefined,
    highlight: keyIn(HIGHLIGHTS, params.get('highlight')),
    search: params.get('search')?.trim() || undefined,
    min: positiveNumber(params.get('min')),
    max: positiveNumber(params.get('max')),
    page: pageFromUrl(params),
    sort: keyIn(SORTS, params.get('sort')) ?? 'newest',
  };
}

export function filtersToUrl({ categories, brands, page, sort, ...rest }: ProductFilters): string {
  const values = {
    categories: categories.join(' '),
    brands: brands.join(' '),
    subCategory: rest.subCategory,
    highlight: rest.highlight,
    search: rest.search,
    min: rest.min,
    max: rest.max,
    sort: sort === 'newest' ? undefined : sort,
    page: page > 0 ? page + 1 : undefined,
  };
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(values)) if (value) params.set(name, String(value));
  return params.toString();
}

export const toggle = (values: string[], value: string) =>
  values.includes(value) ? values.filter((other) => other !== value) : [...values, value];

const words = (text: string | null) => text?.split(/\s+/).filter(Boolean) ?? [];

function positiveNumber(text: string | null): number | undefined {
  const value = Number(text);
  return value > 0 && Number.isFinite(value) ? value : undefined;
}

function keyIn<Options extends object>(options: Options, key: string | null): keyof Options | undefined {
  return key && Object.hasOwn(options, key) ? (key as keyof Options) : undefined;
}
