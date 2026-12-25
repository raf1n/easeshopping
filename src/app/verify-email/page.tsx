import type { Metadata } from 'next';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { IncompleteLink } from '@/features/auth/components/IncompleteLink';
import { VerifyEmail } from '@/features/auth/components/VerifyEmail';

export const metadata: Metadata = { title: 'Confirm your email address', robots: { index: false }, referrer: 'no-referrer' };

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Confirm your email address">
      {typeof token === 'string' && token ? <VerifyEmail token={token} /> : <IncompleteLink />}
    </AuthCard>
  );
}
