import { baseApi } from '@/store/baseApi';
import type { Blog, BlogCategory, BlogComment, Page, PageQuery } from '@/types/api';

const blogsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getBlogs: build.query<Page<Blog>, PageQuery & { categorySlug?: string }>({
      query: (params) => ({ url: '/blogs', params }),
    }),
    getBlogCategories: build.query<BlogCategory[], void>({ query: () => '/blogcategories/for-blog' }),
    getBlogComments: build.query<Page<BlogComment>, PageQuery & { blogSlug: string }>({
      query: ({ blogSlug, ...params }) => ({ url: `/blog-comments/single-blog/${blogSlug}`, params }),
      providesTags: ['BlogComment'],
    }),
    addBlogComment: build.mutation<unknown, { blogSlug: string; name: string; avatar?: string; comment: string }>({
      query: (body) => ({ url: '/blog-comments', method: 'POST', body }),
      invalidatesTags: ['BlogComment'],
    }),
  }),
});

export const {
  useGetBlogsQuery,
  useGetBlogCategoriesQuery,
  useGetBlogCommentsQuery,
  useAddBlogCommentMutation,
} = blogsApi;
