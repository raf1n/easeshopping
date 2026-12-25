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
      <div className="bg-white p-5 md:p-10">
        <h1 className="mb-8 text-2xl font-bold print:hidden">Your account</h1>
        <div className="gap-10 max-xl:space-y-8 xl:flex">
          <AccountNav />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
