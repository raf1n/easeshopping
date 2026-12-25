import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { TrackOrder } from '@/features/orders/components/TrackOrder';

export const metadata: Metadata = { title: 'Track your order' };

export default function TrackOrderPage() {
  return (
    <>
      <PageHeader title="Track your order" />
      <div className="shell">
        <TrackOrder />
      </div>
    </>
  );
}
