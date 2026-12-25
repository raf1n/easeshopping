import type { Metadata } from 'next';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { IncompleteLink } from '@/features/auth/components/IncompleteLink';
import { Unsubscribe } from '@/features/newsletter/components/Unsubscribe';

export const metadata: Metadata = { title: 'Unsubscribe from our newsletter', robots: { index: false }, referrer: 'no-referrer' };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Unsubscribe from our newsletter">
      {typeof token === 'string' && token ? <Unsubscribe token={token} /> : <IncompleteLink />}
    </AuthCard>
  );
}
