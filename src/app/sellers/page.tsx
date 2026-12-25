import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { SellerList } from '@/features/sellers/components/SellerList';

export const metadata: Metadata = { title: 'Sellers' };

export default function SellersPage() {
  return (
    <>
      <PageHeader title="Our sellers" />
      <div className="shell">
        <SellerList />
      </div>
    </>
  );
}
