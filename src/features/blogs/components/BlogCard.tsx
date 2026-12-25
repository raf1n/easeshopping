import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { formatDate } from '@/lib/format';
import type { Blog } from '@/types/api';

export function BlogCard({ blog }: { blog: Blog }) {
  const { slug, title, imageURL, description, blogCategory, createdAt } = blog;
  return (
    <article className="group">
      <Link
        href={`/blogs/${slug}`}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-3/2 overflow-hidden rounded-2xl bg-surface"
      >
        <Picture src={imageURL} alt="" fill sizes="(min-width: 640px) 580px, 100vw" className="object-cover" />
      </Link>
      <h3 className="display mt-4 text-2xl md:text-3xl">
        <Link href={`/blogs/${slug}`} className="hover:underline">
          {title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-lg text-muted">{description}</p>
      <p className="mt-2 text-sm text-muted">{[blogCategory?.name, formatDate(createdAt)].filter(Boolean).join(', ')}</p>
    </article>
  );
}
