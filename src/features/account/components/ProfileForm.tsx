'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { ImageField } from '@/features/uploads/components/ImageField';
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
    <form onSubmit={save} className="max-w-3xl">
      <Part title="About you">
        <div className="empty:hidden sm:col-span-2">
          <ImageField label="Picture" value={avatar} onChange={setAvatar} />
        </div>
        <TextField label="Name" name="name" defaultValue={account.fullName} autoComplete="name" maxLength={100} required />
        <TextField label="Phone" name="phone" type="tel" defaultValue={account.phone} autoComplete="tel" maxLength={50} />
        <div className="sm:col-span-2">
          <TextField label="Email" value={account.email} disabled hint="The email of an account cannot be changed" />
        </div>
      </Part>
      <Part title="Home address">
        <div className="sm:col-span-2">
          <TextArea label="House, road and area" name="street" defaultValue={address?.address} rows={2} maxLength={300} />
        </div>
        <TextField label="City" name="city" defaultValue={address?.city} maxLength={100} />
        <TextField label="State or division" name="state" defaultValue={address?.state} maxLength={100} />
        <TextField label="Country" name="country" defaultValue={address?.country} autoComplete="country-name" maxLength={100} />
      </Part>
      <Button type="submit" variant="brand" disabled={isLoading} className="max-sm:w-full">
        Save changes
      </Button>
    </form>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8 border-b border-line pb-8">
      <h2 className="display mb-5 text-2xl">{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}
