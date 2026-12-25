import type { Metadata } from 'next';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { IncompleteLink } from '@/features/auth/components/IncompleteLink';
import { ResetPasswordForm } from '@/features/auth/components/ResetPasswordForm';

export const metadata: Metadata = { title: 'Choose a new password', robots: { index: false }, referrer: 'no-referrer' };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return (
    <AuthCard title="Choose a new password">
      {typeof token === 'string' && token ? <ResetPasswordForm token={token} /> : <IncompleteLink />}
    </AuthCard>
  );
}
