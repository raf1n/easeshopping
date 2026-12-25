import { connection } from 'next/server';
import { AdBanner } from '@/features/home/components/AdBanner';
import { CategoryTiles } from '@/features/home/components/CategoryTiles';
import { FlashSaleSection } from '@/features/home/components/FlashSaleSection';
import { HeroSlider } from '@/features/home/components/HeroSlider';
import { LeadProduct } from '@/features/home/components/LeadProduct';
import { ProductLists } from '@/features/home/components/ProductLists';
import { ProductSection } from '@/features/home/components/ProductSection';
import { ServicePromises } from '@/features/home/components/ServicePromises';
import { pageMetadata } from '@/lib/pageMetadata';
import { fetchFromApi } from '@/lib/serverApi';
import type { FlashSale, HomePage, ShopProducts } from '@/types/api';

const NO_PRODUCTS: ShopProducts = {
  featuredProducts: [],
  topProducts: [],
  popularProducts: [],
  bestProducts: [],
  newProducts: [],
};

export const generateMetadata = () => pageMetadata('Home', {});

export default async function Home() {
  // The page is made on request, so that a build does not need a running API.
  await connection();
  const [home, products, flashSales] = await Promise.all([
    fetchFromApi<HomePage>('/home'),
    fetchFromApi<ShopProducts>('/products'),
    fetchFromApi<FlashSale[]>('/flash-sale/user'),
  ]);
  const { featuredProducts, topProducts, popularProducts, bestProducts, newProducts } = products ?? NO_PRODUCTS;
  const banners = [home?.sliderOne, home?.sliderTwo].filter((ad) => ad != null);
  const flashSaleProducts = flashSales?.flatMap(({ productsData }) => productsData ?? []) ?? [];
  const slides = home?.sliders ?? [];

  return (
    <div className="shell space-y-16 pt-4 md:space-y-24 md:pt-6">
      <h1 className="sr-only">EaseShopping</h1>
      <div className="space-y-8">
        {slides.length > 0 && <HeroSlider slides={slides} />}
        <ServicePromises />
      </div>
      <CategoryTiles categories={home?.popularCategories ?? []} />
      {home?.flashSale?.status === 'active' && <FlashSaleSection sale={home.flashSale} products={flashSaleProducts} />}
      <ProductSection highlight="isPopular" products={popularProducts} />
      {banners.length > 0 && (
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {banners.map((ad) => (
            <AdBanner key={ad.slug} ad={ad} shape="half" />
          ))}
        </div>
      )}
      <LeadProduct highlight="isFeatured" products={featuredProducts} />
      {home?.adOne && <AdBanner ad={home.adOne} />}
      <ProductLists
        lists={[
          { highlight: 'isNewArrival', products: newProducts },
          { highlight: 'isTopProduct', products: topProducts },
          { highlight: 'isBestProduct', products: bestProducts },
        ]}
      />
      {home?.adTwo && <AdBanner ad={home.adTwo} />}
    </div>
  );
}
