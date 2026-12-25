import { ButtonLink } from '@/components/ui/Button';
import { FlashSaleTitle } from '@/features/flash-sale/components/FlashSaleTitle';
import { ProductCard } from '@/features/products/components/ProductCard';
import type { FlashSale, Product } from '@/types/api';

export function FlashSaleSection({ sale, products }: { sale: FlashSale; products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section className="grid gap-8 border-y border-line py-10 lg:grid-cols-[260px_1fr] lg:gap-12">
      <FlashSaleTitle sale={sale}>
        <ButtonLink href="/flash-sale" variant="outline" className="mt-4">
          See the offers
        </ButtonLink>
      </FlashSaleTitle>
      <ul className="grid auto-cols-[62%] grid-flow-col gap-4 overflow-x-auto sm:auto-cols-[38%] lg:auto-cols-[minmax(0,1fr)] lg:gap-6">
        {products.slice(0, 4).map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
