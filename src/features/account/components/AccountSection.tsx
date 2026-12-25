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

const SECTIONS = {
  dashboard: (user) => <Dashboard user={user} />,
  profile: (user) => <ProfileForm userSlug={user.slug} />,
  orders: (user) => <OrderList userSlug={user.slug} />,
  addresses: (user) => <AddressList user={user} title="Your addresses" />,
  reviews: (user) => <MyReviews userSlug={user.slug} />,
  password: () => <ChangePasswordForm />,
} satisfies Record<string, (user: SessionUser) => ReactNode>;

/** One part of the account pages, for the signed-in customer. */
export function AccountSection({ name }: { name: keyof typeof SECTIONS }) {
  return <RequireLogin>{SECTIONS[name]}</RequireLogin>;
}
