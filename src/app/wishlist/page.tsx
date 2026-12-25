import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { WishlistView } from '@/features/wishlist/components/WishlistView';

export const metadata: Metadata = { title: 'Your wishlist' };

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Your wishlist" />
      <div className="shell">
        <WishlistView />
      </div>
    </>
  );
}
