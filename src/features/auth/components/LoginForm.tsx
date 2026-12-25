'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { errorMessage } from '@/lib/errorMessage';
import { formValues } from '@/lib/formValues';
import { safePath } from '@/lib/safePath';
import { useLoginMutation } from '../authApi';
import { useUser } from '../useUser';
import { ResendVerification } from './ResendVerification';

export function LoginForm() {
  const router = useRouter();
  const nextPath = safePath(useSearchParams().get('next'));
  const user = useUser();
  const [login, { isLoading, error }] = useLoginMutation();
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) router.replace(nextPath);
  }, [user, router, nextPath]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { email = '', password = '' } = formValues(event.currentTarget);
    setEmail(email);
    login({ email, password });
  };

  const problem = error ? errorMessage(error) : null;

  return (
    <form onSubmit={submit} className="space-y-5">
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
      {problem && (
        <div role="alert" className="space-y-2 text-danger">
          <p>{problem}</p>
          {problem.startsWith('Confirm your email') && <ResendVerification email={email} />}
        </div>
      )}
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        Log in
      </Button>
      <div className="flex justify-between">
        <Link href="/forgot-password" className="text-muted hover:text-ink hover:underline">
          Forgot your password?
        </Link>
        <Link href="/signup" className="font-semibold hover:underline">
          Create an account
        </Link>
      </div>
    </form>
  );
}
