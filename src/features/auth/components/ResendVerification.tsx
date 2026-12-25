'use client';

import { notify } from '@/lib/notify';
import { useResendVerificationMutation } from '../authApi';

export function ResendVerification({ email }: { email: string }) {
  const [resend, { isLoading }] = useResendVerificationMutation();
  return (
    <button
      type="button"
      disabled={isLoading}
      onClick={() => notify(resend({ email }).unwrap(), 'We sent you a new link')}
      className="font-semibold text-ink underline underline-offset-4 disabled:opacity-50"
    >
      Send the link again
    </button>
  );
}
