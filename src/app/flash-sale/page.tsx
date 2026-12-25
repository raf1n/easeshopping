import { connection } from 'next/server';
import { PageHeader } from '@/components/ui/PageHeader';
import { Picture } from '@/components/ui/Picture';
import { Empty } from '@/components/ui/Status';
import { FlashSaleTitle } from '@/features/flash-sale/components/FlashSaleTitle';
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
            <div className="grid overflow-hidden rounded-2xl bg-surface md:grid-cols-2">
              <div className="self-center p-7 md:p-12">
                <FlashSaleTitle sale={sale} />
              </div>
              <div className="relative min-h-[240px] md:min-h-[320px]">
                <Picture src={sale.imageFlash} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
            <ProductGrid products={products} />
          </>
        ) : (
          <Empty title="There is no flash sale at the moment" />
        )}
      </div>
    </>
  );
}
