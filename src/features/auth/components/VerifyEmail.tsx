'use client';

import { ConfirmWithToken } from '@/components/ui/ConfirmWithToken';
import { useVerifyEmailMutation } from '../authApi';

export function VerifyEmail({ token }: { token: string }) {
  const [verify, request] = useVerifyEmailMutation();
  return (
    <ConfirmWithToken
      label="Confirm my email address"
      doneText="Your email address is confirmed."
      next={{ href: '/login', label: 'Log in' }}
      request={request}
      onConfirm={() => verify({ token })}
    />
  );
}
