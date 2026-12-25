import { connection } from 'next/server';
import { ButtonLink } from '@/components/ui/Button';
import { FlashSaleBanner } from '@/features/flash-sale/components/FlashSaleBanner';
import { AdBanner } from '@/features/home/components/AdBanner';
import { CategoryTiles } from '@/features/home/components/CategoryTiles';
import { HeroSlider } from '@/features/home/components/HeroSlider';
import { ProductSection } from '@/features/home/components/ProductSection';
import { ServicePromises } from '@/features/home/components/ServicePromises';
import { pageMetadata } from '@/lib/pageMetadata';
import { fetchFromApi } from '@/lib/serverApi';
import type { HomePage, ShopProducts } from '@/types/api';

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
  const [home, products] = await Promise.all([
    fetchFromApi<HomePage>('/home'),
    fetchFromApi<ShopProducts>('/products'),
  ]);
  const { featuredProducts, topProducts, popularProducts, bestProducts, newProducts } = products ?? NO_PRODUCTS;
  const sideBanners = [home?.sliderOne, home?.sliderTwo].filter((ad) => ad != null);
  const slides = home?.sliders ?? [];

  return (
    <div className="shell space-y-12 pt-6 md:space-y-16">
      <h1 className="sr-only">EaseShopping</h1>
      <div className="space-y-6">
        <div className={`grid gap-6 ${slides.length && sideBanners.length ? 'xl:grid-cols-[740px_1fr]' : ''}`}>
          {slides.length > 0 && <HeroSlider slides={slides} />}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
            {sideBanners.map((ad) => (
              <AdBanner key={ad.slug} ad={ad} className="min-h-[218px]" />
            ))}
          </div>
        </div>
        <ServicePromises />
      </div>
      <CategoryTiles categories={home?.popularCategories ?? []} />
      <ProductSection highlight="isPopular" products={popularProducts} />
      {home?.flashSale?.status === 'active' && (
        <FlashSaleBanner sale={home.flashSale} image={home.flashSale.imageHome}>
          <ButtonLink href="/flash-sale" variant="dark">
            See the offers
          </ButtonLink>
        </FlashSaleBanner>
      )}
      <ProductSection highlight="isTopProduct" products={topProducts} />
      <ProductSection highlight="isFeatured" products={featuredProducts} />
      {home?.adOne && <AdBanner ad={home.adOne} className="min-h-[260px]" />}
      <ProductSection highlight="isNewArrival" products={newProducts} />
      {home?.adTwo && <AdBanner ad={home.adTwo} className="min-h-[260px]" />}
      <ProductSection highlight="isBestProduct" products={bestProducts} />
    </div>
  );
}
