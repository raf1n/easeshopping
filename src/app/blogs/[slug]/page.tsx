import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/PageHeader';
import { Picture } from '@/components/ui/Picture';
import { ShareLinks } from '@/components/ui/ShareLinks';
import { BlogComments } from '@/features/blogs/components/BlogComments';
import { formatDate } from '@/lib/format';
import { cleanHtml } from '@/lib/cleanHtml';
import { fetchFromApi } from '@/lib/serverApi';
import type { Blog } from '@/types/api';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

async function loadBlog({ params }: BlogPageProps): Promise<Blog> {
  return (await fetchFromApi<Blog>(`/blogs/${(await params).slug}`)) ?? notFound();
}

export async function generateMetadata(props: BlogPageProps): Promise<Metadata> {
  const { title, description, seoTitle, seoDescription, imageURL } = await loadBlog(props);
  return {
    title: seoTitle || title,
    description: seoDescription || description,
    openGraph: { type: 'article', images: imageURL ? [imageURL] : [] },
  };
}

export default async function BlogPage(props: BlogPageProps) {
  const { slug, title, imageURL, longDescription, postBy, createdAt } = await loadBlog(props);

  return (
    <div className="shell">
      <Breadcrumbs trail={[{ label: 'Blog', href: '/blogs' }]} current={title} />
      <div className="mx-auto max-w-3xl space-y-12">
        <article className="bg-white">
          <div className="relative aspect-2/1">
            <Picture src={imageURL} alt="" fill priority sizes="(min-width: 800px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="space-y-5 p-6 md:p-10">
            <p className="text-sm text-muted">{[postBy, formatDate(createdAt)].filter(Boolean).join(', ')}</p>
            <h1 className="text-3xl font-semibold">{title}</h1>
            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: cleanHtml(longDescription) }} />
            <ShareLinks path={`/blogs/${slug}`} />
          </div>
        </article>
        <BlogComments blogSlug={slug} />
      </div>
    </div>
  );
}
