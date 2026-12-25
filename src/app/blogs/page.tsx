import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Loading } from '@/components/ui/Status';
import { BlogList } from '@/features/blogs/components/BlogList';

export const metadata: Metadata = { title: 'Blog' };

export default function BlogsPage() {
  return (
    <>
      <PageHeader title="Blog" />
      <div className="shell">
        <Suspense fallback={<Loading />}>
          <BlogList />
        </Suspense>
      </div>
    </>
  );
}
