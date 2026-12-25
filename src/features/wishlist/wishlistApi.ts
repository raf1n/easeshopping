import { baseApi } from '@/store/baseApi';
import type { WishlistProduct } from '@/types/api';

const wishlistApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWishlist: build.query<WishlistProduct[], string>({
      query: (userSlug) => ({ url: '/wishlist', params: { userSlug } }),
      providesTags: ['Wishlist'],
    }),
    addToWishlist: build.mutation<unknown, string>({
      query: (productSlug) => ({ url: '/wishlist', method: 'POST', body: { slug: productSlug } }),
      invalidatesTags: ['Wishlist'],
    }),
    removeFromWishlist: build.mutation<unknown, { userSlug: string; productSlug: string }>({
      query: (params) => ({ url: '/wishlist', method: 'DELETE', params }),
      invalidatesTags: ['Wishlist'],
    }),
  }),
});

export const { useGetWishlistQuery, useAddToWishlistMutation, useRemoveFromWishlistMutation } = wishlistApi;
