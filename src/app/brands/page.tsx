import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { Picture } from '@/components/ui/Picture';
import { fetchFromApi } from '@/lib/serverApi';
import type { Brand } from '@/types/api';

export const metadata: Metadata = { title: 'Brands' };

export default async function BrandsPage() {
  await connection();
  const brands = (await fetchFromApi<Brand[]>('/brands/allbrands')) ?? [];

  return (
    <>
      <PageHeader title="Brands" />
      <ul className="shell grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {brands.map(({ slug, name, logo }) => (
          <li key={slug}>
            <Link
              href={`/products?brands=${slug}`}
              className="relative grid aspect-3/2 place-items-center rounded-xl bg-surface p-6 transition-colors hover:bg-line"
            >
              {logo ? (
                <Picture src={logo} alt={name} fill sizes="280px" className="object-contain p-8 mix-blend-multiply" />
              ) : (
                <span className="display text-3xl">{name}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
