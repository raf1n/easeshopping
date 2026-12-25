import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/PageHeader';
import { ShareLinks } from '@/components/ui/ShareLinks';
import { Rating } from '@/components/ui/Stars';
import { BuyingFacts } from '@/features/products/components/BuyingFacts';
import { ProductActions } from '@/features/products/components/ProductActions';
import { ProductGallery } from '@/features/products/components/ProductGallery';
import { DiscountTag, ProductPrice } from '@/features/products/components/ProductPrice';
import { RelatedProducts } from '@/features/products/components/RelatedProducts';
import { ReportProduct } from '@/features/products/components/ReportProduct';
import { ProductReviews } from '@/features/reviews/components/ProductReviews';
import { fetchFromApi } from '@/lib/serverApi';
import type { Product, ShopPage, SiteData } from '@/types/api';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

/** Makes each page on its first visit, then keeps it. Without this, every visit makes it again. */
export const generateStaticParams = () => [];

async function loadProduct({ params }: ProductPageProps): Promise<Product> {
  const product = await fetchFromApi<Product>(`/products/${(await params).slug}`, 30);
  return product ?? notFound();
}

/** The product itself only holds slugs. The names come from the same cached lists that the menus use. */
async function loadDetails({ brandSlug, catSlug, sellerSlug }: Product) {
  const [site, shopPage] = await Promise.all([
    fetchFromApi<SiteData>('/wo-user', 300),
    sellerSlug ? fetchFromApi<ShopPage>(`/products/filter-by-shop/${sellerSlug}?limit=1`, 300) : null,
  ]);
  return {
    brand: site?.brands.find(({ slug }) => slug === brandSlug),
    category: site?.categories.find((category) => category.catSlug === catSlug),
    seller: shopPage?.sellerData,
  };
}

export async function generateMetadata(props: ProductPageProps): Promise<Metadata> {
  const product = await loadProduct(props);
  return {
    title: product.seoTitle || product.productName,
    description: product.seoDescription || product.description.slice(0, 160),
    openGraph: { images: product.imageURL.slice(0, 1) },
  };
}

export default async function ProductPage(props: ProductPageProps) {
  const product = await loadProduct(props);
  const { brand, category, seller } = await loadDetails(product);
  const { slug, productName } = product;

  return (
    <div className="shell">
      <Breadcrumbs trail={[{ label: 'Products', href: '/products' }]} current={productName} />
      <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ProductGallery images={product.imageURL} name={productName} />

        <section aria-label="Buy" className="space-y-6 lg:sticky lg:top-24 lg:row-span-2">
          <div>
            {brand && (
              <Link href={`/products?brands=${brand.slug}`} className="text-muted hover:text-ink hover:underline">
                {brand.name}
              </Link>
            )}
            <h1 className="display mt-1 text-4xl">{productName}</h1>
            {product.rating > 0 && (
              <a href="#reviews" className="mt-2 inline-block hover:underline">
                <Rating value={product.rating} />
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ProductPrice product={product} size="large" />
            <DiscountTag product={product} />
          </div>
          <ProductActions product={product} />
          <BuyingFacts category={category} seller={seller} />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ShareLinks path={`/products/${slug}`} />
            <ReportProduct productSlug={slug} />
          </div>
        </section>

        <div className="space-y-14">
          <section>
            <h2 className="display mb-3 text-3xl">About this product</h2>
            <p className="max-w-[65ch] text-lg leading-relaxed whitespace-pre-line">{product.description}</p>
          </section>
          <div id="reviews" className="scroll-mt-24">
            <ProductReviews productSlug={slug} />
          </div>
        </div>
      </div>
      <div className="mt-20">
        <RelatedProducts categorySlug={product.catSlug} currentSlug={slug} />
      </div>
    </div>
  );
}
