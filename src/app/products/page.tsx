import { Suspense } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Loading } from '@/components/ui/Status';
import { AllProducts } from '@/features/products/components/AllProducts';
import { pageMetadata } from '@/lib/pageMetadata';

export const generateMetadata = () => pageMetadata('Shop', { title: 'Products' });

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products" />
      <div className="shell">
        <Suspense fallback={<Loading />}>
          <AllProducts />
        </Suspense>
      </div>
    </>
  );
}
