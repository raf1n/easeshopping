import type { Metadata } from 'next';
import { ResultPage } from '@/components/ui/ResultPage';
import { RefreshAfterPayment } from '@/features/checkout/components/RefreshAfterPayment';

export const metadata: Metadata = { title: 'Payment received', robots: { index: false } };

export default function PaymentSuccessPage() {
  return (
    <ResultPage
      tone="good"
      title="Thank you, your payment arrived"
      text="We are preparing your order. You can follow it in your account."
      link={{ href: '/account/orders', label: 'See your orders' }}
    >
      <RefreshAfterPayment />
    </ResultPage>
  );
}
