import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

/** Has no endpoints of its own. Each feature adds its own with `baseApi.injectEndpoints`. */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: [
    'Account',
    'Address',
    'BlogComment',
    'Cart',
    'Order',
    'Product',
    'Review',
    'SellerApplication',
    'Wishlist',
  ],
  endpoints: () => ({}),
});
