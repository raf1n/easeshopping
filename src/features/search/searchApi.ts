import { baseApi } from '@/store/baseApi';
import type { Page, Product } from '@/types/api';

const MOST_PRODUCTS = 5;

const searchApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProductSuggestions: build.query<Page<Product>, { search: string; category?: string }>({
      query: ({ search, category }) => ({
        url: '/products/filter',
        params: { search, categories: category, limit: MOST_PRODUCTS },
      }),
      providesTags: ['Product'],
    }),
  }),
});

export const { useGetProductSuggestionsQuery } = searchApi;
