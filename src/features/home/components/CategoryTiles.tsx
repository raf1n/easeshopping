import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import type { PopularCategory } from '@/types/api';

export function CategoryTiles({ categories }: { categories: PopularCategory[] }) {
  if (categories.length === 0) return null;
  return (
    <section>
      <h2 className="sr-only">Popular categories</h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] md:gap-6">
        {categories.map(({ slug, catSlug, catImage, categoriesData }) => (
          <li key={slug}>
            <Link href={`/products?categories=${catSlug}`} className="group block">
              <span className="relative block aspect-4/5 overflow-hidden rounded-xl bg-surface">
                <Picture src={catImage || categoriesData?.catImage} alt="" fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
              </span>
              <span className="display mt-3 block text-2xl group-hover:underline">{categoriesData?.catName}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
