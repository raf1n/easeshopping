import { connection } from 'next/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { Empty } from '@/components/ui/Status';
import { FlashSaleBanner } from '@/features/flash-sale/components/FlashSaleBanner';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { fetchFromApi } from '@/lib/serverApi';
import type { FlashSale, HomePage } from '@/types/api';
import { pageMetadata } from '@/lib/pageMetadata';

export const generateMetadata = () => pageMetadata('Flash Sale', { title: 'Flash sale' });

export default async function FlashSalePage() {
  await connection();
  const [home, sales] = await Promise.all([
    fetchFromApi<HomePage>('/home'),
    fetchFromApi<FlashSale[]>('/flash-sale/user'),
  ]);
  const sale = home?.flashSale?.status === 'active' ? home.flashSale : null;
  const products = sales?.flatMap(({ productsData }) => productsData ?? []) ?? [];

  return (
    <>
      <PageHeader title="Flash sale" />
      <div className="shell space-y-10">
        {sale && products.length > 0 ? (
          <>
            <FlashSaleBanner sale={sale} image={sale.imageFlash} />
            <ProductGrid products={products} />
          </>
        ) : (
          <Empty title="There is no flash sale at the moment" />
        )}
      </div>
    </>
  );
}
