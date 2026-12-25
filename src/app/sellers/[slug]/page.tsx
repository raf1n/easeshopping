import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Breadcrumbs } from '@/components/ui/PageHeader';
import { Loading } from '@/components/ui/Status';
import { ShopHeader } from '@/features/sellers/components/ShopHeader';
import { ShopProducts } from '@/features/sellers/components/ShopProducts';
import { fetchFromApi } from '@/lib/serverApi';
import type { PublicSeller, ShopPage } from '@/types/api';

interface SellerPageProps {
  params: Promise<{ slug: string }>;
}

/** Makes each page on its first visit, then keeps it. Without this, every visit makes it again. */
export const generateStaticParams = () => [];

async function loadSeller({ params }: SellerPageProps): Promise<PublicSeller> {
  const page = await fetchFromApi<ShopPage>(`/products/filter-by-shop/${(await params).slug}?limit=1`);
  return page?.sellerData ?? notFound();
}

export async function generateMetadata(props: SellerPageProps): Promise<Metadata> {
  const { shop, fullName } = await loadSeller(props);
  return { title: shop?.seoTitle || shop?.shopName || fullName, description: shop?.seoDes || shop?.greetingsMessage };
}

export default async function SellerPage(props: SellerPageProps) {
  const seller = await loadSeller(props);
  return (
    <div className="shell">
      <Breadcrumbs trail={[{ label: 'Sellers', href: '/sellers' }]} current={seller.shop?.shopName || seller.fullName} />
      <ShopHeader seller={seller} />
      <Suspense fallback={<Loading />}>
        <ShopProducts sellerSlug={seller.slug} />
      </Suspense>
    </div>
  );
}
