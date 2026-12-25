import { baseApi } from '@/store/baseApi';
import type { NewReview, Page, PageQuery, PublicReview, ReviewWithProduct } from '@/types/api';

const reviewsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProductReviews: build.query<Page<PublicReview>, PageQuery & { productSlug: string }>({
      query: ({ productSlug, ...params }) => ({ url: `/reviews/reviewProducts/${productSlug}`, params }),
      providesTags: ['Review'],
    }),
    getMyReviews: build.query<Page<ReviewWithProduct>, PageQuery & { userSlug: string }>({
      query: (params) => ({ url: '/reviews', params }),
      providesTags: ['Review'],
    }),
    addReview: build.mutation<unknown, NewReview>({
      query: (body) => ({ url: '/reviews', method: 'POST', body }),
      invalidatesTags: ['Review', 'Product'],
    }),
  }),
});

export const { useGetProductReviewsQuery, useGetMyReviewsQuery, useAddReviewMutation } = reviewsApi;
