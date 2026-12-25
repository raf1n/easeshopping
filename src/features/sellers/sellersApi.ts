import { baseApi } from '@/store/baseApi';
import type { Page, PageQuery, PublicSeller, SellerApplication, SellerApplicationInput } from '@/types/api';

const sellersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSellers: build.query<Page<PublicSeller>, PageQuery>({
      query: (params) => ({ url: '/users/sellers', params: { ...params, status: 'active' } }),
    }),
    /** The customer's own application, or null when there is none. The argument keeps accounts apart. */
    getMyApplication: build.query<SellerApplication | null, string>({
      query: () => '/seller-applications/mine',
      providesTags: ['SellerApplication'],
    }),
    applyAsSeller: build.mutation<SellerApplication, SellerApplicationInput>({
      query: (body) => ({ url: '/seller-applications', method: 'POST', body }),
      invalidatesTags: ['SellerApplication'],
    }),
  }),
});

export const { useGetSellersQuery, useGetMyApplicationQuery, useApplyAsSellerMutation } = sellersApi;
