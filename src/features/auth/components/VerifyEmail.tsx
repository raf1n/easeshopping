'use client';

import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ConfirmWithToken } from '@/components/ui/ConfirmWithToken';
import { useVerifyEmailMutation } from '../authApi';

/** Confirms the address and signs the customer in, who chose a password a moment ago. */
export function VerifyEmail({ token }: { token: string }) {
  const router = useRouter();
  const [verify, request] = useVerifyEmailMutation();

  const confirm = async () => {
    const { data } = await verify({ token });
    if (!data?.session) return;
    toast.success('Your email address is confirmed. You are logged in');
    router.replace('/');
  };

  return (
    <ConfirmWithToken
      label="Confirm my email"
      doneText="Your email address is confirmed."
      next={request.data?.session ? { href: '/', label: 'Start shopping' } : { href: '/login', label: 'Log in' }}
      request={request}
      onConfirm={confirm}
    />
  );
}
