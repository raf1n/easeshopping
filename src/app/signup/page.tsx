import type { Metadata } from 'next';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { SignupForm } from '@/features/auth/components/SignupForm';

export const metadata: Metadata = { title: 'Create an account' };

export default function SignupPage() {
  return (
    <AuthCard title="Create an account">
      <SignupForm />
    </AuthCard>
  );
}
