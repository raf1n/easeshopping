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
      className="text-sm font-semibold text-ink underline disabled:opacity-50"
    >
      Send the link again
    </button>
  );
}
