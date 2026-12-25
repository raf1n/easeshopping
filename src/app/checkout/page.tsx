import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { CheckoutView } from '@/features/checkout/components/CheckoutView';

export const metadata: Metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" trail={[{ label: 'Your cart', href: '/cart' }]} />
      <div className="shell">
        <CheckoutView />
      </div>
    </>
  );
}
