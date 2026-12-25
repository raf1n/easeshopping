import Link from 'next/link';
import type { ReactNode } from 'react';
import { SHIPPING_COST } from '@/lib/config';
import { formatMoney } from '@/lib/format';
import type { Category, PublicSeller } from '@/types/api';

/** What a buyer wants to know before paying. */
export function BuyingFacts({ category, seller }: { category?: Category; seller?: PublicSeller | null }) {
  const shopName = seller?.shop?.shopName;
  return (
    <dl className="divide-y divide-line border-y border-line">
      <Fact name="Delivery">{formatMoney(SHIPPING_COST)} for the whole order</Fact>
      <Fact name="Returns">Within 30 days</Fact>
      <Fact name="Payment">Card, bKash or cash on delivery</Fact>
      <Fact name="Sold by">{shopName ? <FactLink href={`/sellers/${seller.slug}`}>{shopName}</FactLink> : 'EaseShopping'}</Fact>
      {category && (
        <Fact name="Category">
          <FactLink href={`/products?categories=${category.catSlug}`}>{category.catName}</FactLink>
        </Fact>
      )}
    </dl>
  );
}

function Fact({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[96px_1fr] gap-4 py-3">
      <dt className="text-muted">{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function FactLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">
      {children}
    </Link>
  );
}
