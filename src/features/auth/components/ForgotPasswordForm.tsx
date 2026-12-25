'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useForgotPasswordMutation } from '../authApi';

export function ForgotPasswordForm() {
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const [isSent, setIsSent] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { email = '' } = formValues(event.currentTarget);
    if (await notify(forgotPassword({ email }).unwrap())) setIsSent(true);
  };

  if (isSent) {
    return (
      <p role="status" className="text-center leading-7">
        If there is an account with this email address, we sent it a link. The link works for one hour.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        Send the link
      </Button>
    </form>
  );
}
