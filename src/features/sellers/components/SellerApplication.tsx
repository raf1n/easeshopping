'use client';

import { useState, type FormEvent } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { TextArea, TextField } from '@/components/ui/Field';
import { ImageField } from '@/features/uploads/components/ImageField';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { RequireLogin } from '@/features/auth/components/RequireLogin';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import { useApplyAsSellerMutation, useGetMyApplicationQuery } from '../sellersApi';

export function SellerApplication() {
  return <RequireLogin>{(user) => <Application user={user} />}</RequireLogin>;
}

function Application({ user }: { user: SessionUser }) {
  const application = useGetMyApplicationQuery(user.slug);
  return (
    <Query of={application}>
      {(current) => {
        if (current?.status === 'pending') {
          return (
            <Empty title="We are looking at your application">
              <p className="text-muted">
                You applied with the shop “{current.shop.shopName}”. You see the answer on this page.
              </p>
              <ButtonLink href="/">Back to the shop</ButtonLink>
            </Empty>
          );
        }
        if (current?.status === 'approved') return <Empty title="You are a seller already" />;
        return (
          <>
            {current?.status === 'rejected' && (
              <p role="status" className="mb-8 max-w-3xl rounded-xl bg-surface p-5">
                We could not accept your last application. You can change it and apply again.
              </p>
            )}
            <ApplicationForm user={user} />
          </>
        );
      }}
    </Query>
  );
}

function ApplicationForm({ user }: { user: SessionUser }) {
  const [logo, setLogo] = useState('');
  const [cover, setCover] = useState('');
  const [apply, { isLoading }] = useApplyAsSellerMutation();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { fullName = '', email = '', phone = '', shopName = '', shopAddress } = formValues(event.currentTarget);
    const shop = { shopName, shopAddress, shopLogo: logo || undefined, shopCover: cover || undefined };
    await notify(apply({ fullName, email, phone, avatar: user.avatar || undefined, shop }).unwrap(), 'Application sent');
  };

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-12">
      <section>
        <h2 className="mb-5 display text-2xl">About you</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Name" name="fullName" defaultValue={user.fullName} autoComplete="name" maxLength={100} required />
          <TextField label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={50} required />
          <TextField
            label="Email for the shop"
            name="email"
            type="email"
            autoComplete="email"
            hint={`Customers see this address. It becomes your seller login, so it cannot be ${user.email}`}
            required
          />
        </div>
      </section>
      <section>
        <h2 className="mb-5 display text-2xl">About the shop</h2>
        <div className="grid gap-5">
          <TextField label="Shop name" name="shopName" maxLength={100} required />
          <TextArea label="Shop address" name="shopAddress" rows={2} maxLength={300} required />
          <ImageField label="Logo" value={logo} onChange={setLogo} />
          <ImageField label="Cover picture" value={cover} onChange={setCover} />
        </div>
      </section>
      <Button type="submit" variant="brand" disabled={isLoading} className="h-12 w-full sm:w-auto">
        Send application
      </Button>
    </form>
  );
}
