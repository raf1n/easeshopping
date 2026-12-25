'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Pagination } from '@/components/ui/Pagination';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { PAGE_SIZE } from '@/lib/config';
import { pageFromUrl } from '@/lib/pageFromUrl';
import { useGetBlogCategoriesQuery, useGetBlogsQuery } from '../blogsApi';
import { BlogCard } from './BlogCard';

export function BlogList() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const page = pageFromUrl(params);
  const categorySlug = params.get('category') || undefined;
  const { data: categories = [] } = useGetBlogCategoriesQuery();
  const blogs = useGetBlogsQuery({ page, limit: PAGE_SIZE, categorySlug, sortBy: 'createdAt', sortType: 'desc' });

  const open = (category: string | undefined, nextPage: number) => {
    const next = new URLSearchParams();
    if (category) next.set('category', category);
    if (nextPage > 0) next.set('page', String(nextPage + 1));
    router.push(`${pathname}?${next}`);
  };

  return (
    <>
      <ul className="mb-8 flex flex-wrap gap-1">
        {[{ slug: undefined, name: 'All' }, ...categories].map(({ slug, name }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={slug === categorySlug}
              onClick={() => open(slug, 0)}
              className="rounded-lg px-4 py-2 font-medium text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <Query of={blogs}>
        {({ items, total }) =>
          items.length === 0 ? (
            <Empty title="There are no posts here yet" />
          ) : (
            <>
              <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
                {items.map((blog) => (
                  <li key={blog.slug}>
                    <BlogCard blog={blog} />
                  </li>
                ))}
              </ul>
              <Pagination page={page} pageSize={PAGE_SIZE} total={total} onChange={(next) => open(categorySlug, next)} />
            </>
          )
        }
      </Query>
    </>
  );
}
