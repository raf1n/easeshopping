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
      <ul className="shell grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {brands.map(({ slug, name, logo }) => (
          <li key={slug}>
            <Link href={`/products?brands=${slug}`} className="block bg-white p-5 text-center text-sm font-medium hover:underline">
              <span className="relative mb-3 block aspect-3/2">
                <Picture src={logo} alt="" fill sizes="180px" className="object-contain" />
              </span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
