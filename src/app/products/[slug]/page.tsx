import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/PageHeader';
import { ShareLinks } from '@/components/ui/ShareLinks';
import { Stars } from '@/components/ui/Stars';
import { ProductActions } from '@/features/products/components/ProductActions';
import { ProductGallery } from '@/features/products/components/ProductGallery';
import { ProductPrice } from '@/features/products/components/ProductPrice';
import { RelatedProducts } from '@/features/products/components/RelatedProducts';
import { ReportProduct } from '@/features/products/components/ReportProduct';
import { ProductReviews } from '@/features/reviews/components/ProductReviews';
import { fetchFromApi } from '@/lib/serverApi';
import type { Product, ShopPage, SiteData } from '@/types/api';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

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
    <>
      <div className="bg-white pb-14">
        <div className="shell">
          <Breadcrumbs trail={[{ label: 'Products', href: '/products' }]} current={productName} />
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery images={product.imageURL} name={productName} />
            <div className="space-y-6">
              {brand && (
                <Link href={`/products?brands=${brand.slug}`} className="text-xs tracking-wide text-muted hover:underline">
                  {brand.name}
                </Link>
              )}
              <h1 className="text-2xl font-semibold">{productName}</h1>
              <Stars rating={product.rating} size={20} />
              <p>
                <ProductPrice product={product} size="large" />
              </p>
              <p className="leading-7 whitespace-pre-line text-muted">{product.description}</p>
              {product.stock > 0 && (
                <p className="w-fit rounded-lg bg-cream px-4 py-3 text-sm font-semibold">{product.stock} in stock</p>
              )}
              <ProductActions product={product} />
              <dl className="space-y-1 text-[13px] text-muted">
                {category && <Detail name="Category" href={`/products?categories=${category.catSlug}`} value={category.catName} />}
                {seller?.shop?.shopName && (
                  <Detail name="Sold by" href={`/sellers/${seller.slug}`} value={seller.shop.shopName} />
                )}
              </dl>
              <ReportProduct productSlug={slug} />
              <ShareLinks path={`/products/${slug}`} />
            </div>
          </div>
        </div>
      </div>
      <div className="shell mt-14 space-y-16">
        <ProductReviews productSlug={slug} />
        <RelatedProducts categorySlug={product.catSlug} currentSlug={slug} />
      </div>
    </>
  );
}

function Detail({ name, value, href }: { name: string; value: string; href: string }) {
  return (
    <div className="flex gap-2">
      <dt>{name}:</dt>
      <dd>
        <Link href={href} className="text-ink hover:underline">
          {value}
        </Link>
      </dd>
    </div>
  );
}
