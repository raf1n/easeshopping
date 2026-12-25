'use client';

import { ButtonLink } from '@/components/ui/Button';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { RequireLogin } from '@/features/auth/components/RequireLogin';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { useGetWishlistQuery } from '../wishlistApi';

export function WishlistView() {
  return <RequireLogin>{(user) => <Wishlist userSlug={user.slug} />}</RequireLogin>;
}

function Wishlist({ userSlug }: { userSlug: string }) {
  return (
    <Query of={useGetWishlistQuery(userSlug)}>
      {(products) =>
        products.length === 0 ? (
          <Empty title="Your wishlist is empty">
            <ButtonLink href="/products">Find products</ButtonLink>
          </Empty>
        ) : (
          <ProductGrid products={products} />
        )
      }
    </Query>
  );
}
