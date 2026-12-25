import { baseApi } from '@/store/baseApi';
import type { CartProduct } from '@/types/api';

const cartApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCart: build.query<CartProduct[], string>({
      query: (userSlug) => ({ url: '/cart', params: { userSlug } }),
      providesTags: ['Cart'],
    }),
    addToCart: build.mutation<unknown, { productSlug: string; quantity: number }>({
      query: (body) => ({ url: '/cart', method: 'POST', body }),
      invalidatesTags: ['Cart'],
    }),
    changeCartQuantity: build.mutation<unknown, { cartSlug: string; quantity: number }>({
      query: ({ cartSlug, quantity }) => ({
        url: '/cart',
        method: 'PATCH',
        params: { cartSlug },
        body: { quantity },
      }),
      invalidatesTags: ['Cart'],
    }),
    removeFromCart: build.mutation<unknown, { userSlug: string; productSlug: string }>({
      query: (params) => ({ url: '/cart', method: 'DELETE', params }),
      invalidatesTags: ['Cart'],
    }),
    clearCart: build.mutation<unknown, string>({
      query: (userSlug) => ({ url: `/cart/delete_all/${userSlug}`, method: 'DELETE' }),
      invalidatesTags: ['Cart'],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useChangeCartQuantityMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
} = cartApi;
