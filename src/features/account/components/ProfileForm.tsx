'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { ImageField } from '@/components/ui/ImageField';
import { Query } from '@/components/ui/Query';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import type { User } from '@/types/api';
import { useGetAccountQuery, useUpdatePersonalInfoMutation } from '../accountApi';

export function ProfileForm({ userSlug }: { userSlug: string }) {
  return <Query of={useGetAccountQuery(userSlug)}>{(account) => <Form account={account} />}</Query>;
}

function Form({ account }: { account: User }) {
  const [avatar, setAvatar] = useState(account.avatar ?? '');
  const [updatePersonalInfo, { isLoading }] = useUpdatePersonalInfoMutation();
  const { address } = account;

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name = '', phone = '', country = '', state = '', city = '', street = '' } = formValues(event.currentTarget);
    const info = { name, phone, country, state, city, address: street, avatar: avatar || undefined };
    await notify(updatePersonalInfo({ email: account.email, info }).unwrap(), 'Your details are saved');
  };

  return (
    <form onSubmit={save} className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <ImageField label="Picture" value={avatar} onChange={setAvatar} />
      </div>
      <TextField label="Name" name="name" defaultValue={account.fullName} autoComplete="name" maxLength={100} required />
      <TextField label="Email" value={account.email} disabled hint="The email of an account cannot be changed" />
      <TextField label="Phone" name="phone" type="tel" defaultValue={account.phone} autoComplete="tel" maxLength={50} />
      <TextField label="Country" name="country" defaultValue={address?.country} autoComplete="country-name" maxLength={100} />
      <TextField label="State or division" name="state" defaultValue={address?.state} maxLength={100} />
      <TextField label="City" name="city" defaultValue={address?.city} maxLength={100} />
      <div className="sm:col-span-2">
        <TextArea label="Address" name="street" defaultValue={address?.address} rows={2} maxLength={300} />
      </div>
      <Button type="submit" disabled={isLoading} className="w-fit">
        Save
      </Button>
    </form>
  );
}
