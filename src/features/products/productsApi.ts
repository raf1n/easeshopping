import { PAGE_SIZE } from '@/lib/config';
import { baseApi } from '@/store/baseApi';
import type { Page, Product, ShopPage } from '@/types/api';
import { SORTS, type ProductFilters } from './productFilters';

/** The backend takes several slugs as one value, separated by spaces. */
function toQuery({ categories, brands, sort, ...filters }: ProductFilters) {
  return {
    ...filters,
    categories: categories.join(' ') || undefined,
    brands: brands.join(' ') || undefined,
    sortBy: SORTS[sort].sortBy,
    sortType: SORTS[sort].sortType,
    limit: PAGE_SIZE,
  };
}

const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Page<Product>, ProductFilters>({
      query: (filters) => ({ url: '/products/filter', params: toQuery(filters) }),
      providesTags: ['Product'],
    }),
    getShopProducts: build.query<ShopPage, { sellerSlug: string; filters: ProductFilters }>({
      query: ({ sellerSlug, filters }) => ({
        url: `/products/filter-by-shop/${sellerSlug}`,
        params: toQuery(filters),
      }),
      providesTags: ['Product'],
    }),
    getRelatedProducts: build.query<Product[], string>({
      query: (categorySlug) => `/products/admin/related/${categorySlug}`,
      providesTags: ['Product'],
    }),
    reportProduct: build.mutation<unknown, { productSlug: string; title: string; note: string }>({
      query: (body) => ({ url: '/reporteditems', method: 'POST', body }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetShopProductsQuery,
  useGetRelatedProductsQuery,
  useReportProductMutation,
} = productsApi;
