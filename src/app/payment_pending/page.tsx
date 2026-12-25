import type { Metadata } from 'next';
import { ResultPage } from '@/components/ui/ResultPage';

export const metadata: Metadata = { title: 'Checking your payment', robots: { index: false } };

export default function PaymentPendingPage() {
  return (
    <ResultPage
      tone="wait"
      title="We are checking your payment"
      text="The payment service has not confirmed it yet. Please do not pay again. Your order shows the result as soon as we have it."
      link={{ href: '/account/orders', label: 'See your orders' }}
    />
  );
}
