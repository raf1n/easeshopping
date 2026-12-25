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

/** Makes each page on its first visit, then keeps it. Without this, every visit makes it again. */
export const generateStaticParams = () => [];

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
      <article>
        <header className="mb-8 max-w-4xl space-y-4">
          <h1 className="display text-4xl md:text-6xl">{title}</h1>
          <p className="text-muted">{[postBy, formatDate(createdAt)].filter(Boolean).join(', ')}</p>
        </header>
        <div className="relative aspect-3/2 overflow-hidden rounded-2xl bg-surface md:aspect-21/9">
          <Picture src={imageURL} alt="" fill priority sizes="(min-width: 1216px) 1168px, 100vw" className="object-cover" />
        </div>
        <div className="mt-10 max-w-[68ch] space-y-8">
          <div className="prose prose-lg max-w-none text-ink" dangerouslySetInnerHTML={{ __html: cleanHtml(longDescription) }} />
          <ShareLinks path={`/blogs/${slug}`} />
        </div>
      </article>
      <div className="mt-16 max-w-[68ch]">
        <BlogComments blogSlug={slug} />
      </div>
    </div>
  );
}
