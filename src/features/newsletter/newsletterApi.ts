import { baseApi } from '@/store/baseApi';
import type { Message } from '@/types/api';

const newsletterApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    subscribe: build.mutation<{ email: string }, { email: string }>({
      query: (body) => ({ url: '/subscriber', method: 'POST', body }),
    }),
    unsubscribe: build.mutation<Message, { token: string }>({
      query: (body) => ({ url: '/subscriber/unsubscribe', method: 'POST', body }),
    }),
  }),
});

export const { useSubscribeMutation, useUnsubscribeMutation } = newsletterApi;
