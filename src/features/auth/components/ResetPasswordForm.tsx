'use client';

import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useResetPasswordMutation } from '../authApi';
import { NewPasswordField } from './NewPasswordField';

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { password = '' } = formValues(event.currentTarget);
    const request = resetPassword({ token, password }).unwrap();
    if (await notify(request, 'Your password is changed. Log in with the new one')) router.replace('/login');
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <NewPasswordField label="New password" />
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        Save password
      </Button>
    </form>
  );
}
