import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { SellerApplication } from '@/features/sellers/components/SellerApplication';

export const metadata: Metadata = { title: 'Become a seller' };

export default function BecomeSellerPage() {
  return (
    <>
      <PageHeader title="Become a seller" />
      <div className="shell">
        <SellerApplication />
      </div>
    </>
  );
}
