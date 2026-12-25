'use client';

import { Query } from '@/components/ui/Query';
import { useGetOrdersQuery } from '@/features/orders/ordersApi';
import type { SessionUser } from '@/features/auth/sessionSlice';
import type { OrderStatus } from '@/types/api';
import { useGetAccountQuery } from '../accountApi';

export function Dashboard({ user }: { user: SessionUser }) {
  const account = useGetAccountQuery(user.slug);

  return (
    <div className="space-y-12">
      <ul className="grid grid-cols-3 divide-x divide-line rounded-2xl bg-surface py-6">
        <OrderCount userSlug={user.slug} label="All orders" />
        <OrderCount userSlug={user.slug} label="Pending" orderStatus="pending" />
        <OrderCount userSlug={user.slug} label="Completed" orderStatus="completed" />
      </ul>
      <section>
        <h2 className="display mb-4 text-2xl">Personal information</h2>
        <Query of={account}>
          {({ fullName, email, phone, address }) => (
            <dl className="grid grid-cols-[100px_1fr] gap-y-3 text-lg">
              {Object.entries({ Name: fullName, Email: email, Phone: phone, Address: address?.address }).map(
                ([name, value]) => (
                  <div key={name} className="contents">
                    <dt className="text-muted">{name}</dt>
                    <dd className="break-words">{value || 'Not set'}</dd>
                  </div>
                ),
              )}
            </dl>
          )}
        </Query>
      </section>
    </div>
  );
}

interface OrderCountProps {
  userSlug: string;
  label: string;
  orderStatus?: OrderStatus;
}

/** Asks for one order only, because the answer also holds how many there are. */
function OrderCount({ userSlug, label, orderStatus }: OrderCountProps) {
  const { data } = useGetOrdersQuery({ userSlug, orderStatus, limit: 1 });
  return (
    <li className="px-5 md:px-8">
      <p className="text-muted">{label}</p>
      <p className="display text-4xl tabular-nums">{data?.total ?? '…'}</p>
    </li>
  );
}
