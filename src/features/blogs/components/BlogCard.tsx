import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import { formatDate } from '@/lib/format';
import type { Blog } from '@/types/api';

export function BlogCard({ blog }: { blog: Blog }) {
  const { slug, title, imageURL, description, blogCategory, createdAt } = blog;
  return (
    <article className="flex h-full flex-col bg-white shadow-card">
      <Link href={`/blogs/${slug}`} tabIndex={-1} aria-hidden className="relative block aspect-3/2">
        <Picture src={imageURL} alt="" fill sizes="(min-width: 1024px) 390px, 100vw" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs text-muted">
          {[blogCategory?.name, formatDate(createdAt)].filter(Boolean).join(', ')}
        </p>
        <h3 className="line-clamp-2 text-xl font-semibold">
          <Link href={`/blogs/${slug}`} className="hover:underline">
            {title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm leading-6 text-muted">{description}</p>
      </div>
    </article>
  );
}
