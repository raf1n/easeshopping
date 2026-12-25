import Link from 'next/link';
import { Picture } from '@/components/ui/Picture';
import type { PopularCategory } from '@/types/api';

export function CategoryTiles({ categories }: { categories: PopularCategory[] }) {
  if (categories.length === 0) return null;
  return (
    <section>
      <h2 className="mb-5 text-xl font-semibold md:text-3xl">Popular categories</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {categories.map(({ slug, catSlug, catImage, categoriesData }) => (
          <li key={slug}>
            <Link href={`/products?categories=${catSlug}`} className="group block bg-white p-4 text-center font-medium">
              <span className="relative mb-3 block aspect-square overflow-hidden">
                <Picture
                  src={catImage || categoriesData?.catImage}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </span>
              {categoriesData?.catName}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
