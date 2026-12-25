import { baseApi } from '@/store/baseApi';
import type { Coupon, NewOrder, PlacedOrder } from '@/types/api';

const checkoutApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Null when there is no coupon with this code. */
    findCoupon: build.query<Coupon | null, string>({
      query: (code) => ({ url: '/coupon/apply/couponCode', params: { code } }),
      keepUnusedDataFor: 0,
    }),
    placeOrder: build.mutation<PlacedOrder, NewOrder>({
      query: (body) => ({ url: '/orders', method: 'POST', body }),
      // A refused order often means that a price or the stock changed, so the cart is loaded again.
      invalidatesTags: ['Order', 'Product', 'Cart'],
    }),
  }),
});

export const { useLazyFindCouponQuery, usePlaceOrderMutation } = checkoutApi;
