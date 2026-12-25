'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useChangePasswordMutation } from '../authApi';
import { NewPasswordField } from './NewPasswordField';

export function ChangePasswordForm() {
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { currentPassword = '', newPassword = '' } = formValues(form);
    const request = changePassword({ currentPassword, newPassword }).unwrap();
    if (await notify(request, 'Your password is changed. Other devices are logged out')) form.reset();
  };

  return (
    <form onSubmit={save} className="max-w-md space-y-5">
      <TextField label="Current password" name="currentPassword" type="password" autoComplete="current-password" required />
      <NewPasswordField name="newPassword" label="New password" />
      <Button type="submit" variant="brand" disabled={isLoading}>
        Change password
      </Button>
    </form>
  );
}
