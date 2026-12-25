import { baseApi } from '@/store/baseApi';
import type { OrderDetails, OrderStatus, Page, PageQuery } from '@/types/api';

interface OrdersQuery extends PageQuery {
  userSlug: string;
  orderStatus?: OrderStatus;
}

const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<Page<OrderDetails>, OrdersQuery>({
      query: (params) => ({ url: '/orders', params }),
      providesTags: ['Order'],
    }),
    getOrder: build.query<OrderDetails, string>({
      query: (slug) => `/orders/${encodeURIComponent(slug)}`,
      providesTags: ['Order'],
    }),
  }),
});

export const { useGetOrdersQuery, useGetOrderQuery, useLazyGetOrderQuery } = ordersApi;
