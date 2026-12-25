'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useRegisterMutation } from '../authApi';
import { NewPasswordField } from './NewPasswordField';
import { ResendVerification } from './ResendVerification';

export function SignupForm() {
  const [register, { isLoading }] = useRegisterMutation();
  const [sentTo, setSentTo] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { fullName = '', email = '', password = '' } = formValues(event.currentTarget);
    if (await notify(register({ fullName, email, password }).unwrap())) setSentTo(email);
  };

  if (sentTo) {
    return (
      <div role="status" className="space-y-4 text-lg">
        <p>
          We sent a link to <strong>{sentTo}</strong>. Open it to confirm your email address and start shopping.
        </p>
        <ResendVerification email={sentTo} />
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <TextField label="Name" name="fullName" autoComplete="name" maxLength={100} required />
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <NewPasswordField />
      <label className="flex items-start gap-3">
        <input type="checkbox" required className="checkbox mt-0.5" />
        <span>
          I agree to the{' '}
          <Link href="/terms" className="underline">
            terms
          </Link>
        </span>
      </label>
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        Create account
      </Button>
      <p className="text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-ink hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
