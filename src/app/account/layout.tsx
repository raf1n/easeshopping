import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/ui/PageHeader';
import { AccountNav } from '@/features/account/components/AccountNav';

export const metadata: Metadata = { title: 'Your account', robots: { index: false } };

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <div className="print:hidden">
        <Breadcrumbs current="Your account" />
      </div>
      <div className="gap-16 pt-2 max-lg:space-y-8 lg:flex">
        <AccountNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
