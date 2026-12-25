import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { CartPage } from '@/features/cart/components/CartPage';

export const metadata: Metadata = { title: 'Your cart' };

export default function Page() {
  return (
    <>
      <PageHeader title="Your cart" />
      <div className="shell">
        <CartPage />
      </div>
    </>
  );
}
