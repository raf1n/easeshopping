import { baseApi } from '@/store/baseApi';
import type { Address, AddressInput } from '@/types/api';

const addressesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAddresses: build.query<Address[], string>({
      query: (email) => `/addresses/${encodeURIComponent(email)}`,
      providesTags: ['Address'],
    }),
    addAddress: build.mutation<Address, AddressInput>({
      query: (body) => ({ url: '/addresses', method: 'POST', body }),
      invalidatesTags: ['Address'],
    }),
    updateAddress: build.mutation<Address, { slug: string; address: AddressInput }>({
      query: ({ slug, address }) => ({ url: `/addresses/${slug}`, method: 'PUT', body: address }),
      invalidatesTags: ['Address'],
    }),
    deleteAddress: build.mutation<Address, string>({
      query: (slug) => ({ url: `/addresses/${slug}`, method: 'DELETE' }),
      invalidatesTags: ['Address'],
    }),
  }),
});

export const {
  useGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
} = addressesApi;
