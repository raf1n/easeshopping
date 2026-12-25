'use client';

import type { ReactNode } from 'react';
import { AddressList } from '@/features/addresses/components/AddressList';
import { ChangePasswordForm } from '@/features/auth/components/ChangePasswordForm';
import { RequireLogin } from '@/features/auth/components/RequireLogin';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { OrderList } from '@/features/orders/components/OrderList';
import { MyReviews } from '@/features/reviews/components/MyReviews';
import { Dashboard } from './Dashboard';
import { ProfileForm } from './ProfileForm';

interface Section {
  title: string;
  render: (user: SessionUser) => ReactNode;
}

const SECTIONS = {
  dashboard: { title: 'Overview', render: (user) => <Dashboard user={user} /> },
  profile: { title: 'Personal info', render: (user) => <ProfileForm userSlug={user.slug} /> },
  orders: { title: 'Orders', render: (user) => <OrderList userSlug={user.slug} /> },
  addresses: { title: 'Addresses', render: (user) => <AddressList user={user} title="Where we deliver" /> },
  reviews: { title: 'Reviews', render: (user) => <MyReviews userSlug={user.slug} /> },
  password: { title: 'Password', render: () => <ChangePasswordForm /> },
} satisfies Record<string, Section>;

/** One part of the account pages, for the signed-in customer. */
export function AccountSection({ name }: { name: keyof typeof SECTIONS }) {
  const { title, render }: Section = SECTIONS[name];
  return (
    <>
      <h1 className="display mb-6 text-4xl md:text-5xl">{title}</h1>
      <RequireLogin>{render}</RequireLogin>
    </>
  );
}
