'use client';

import { FiCheckSquare, FiClock, FiShoppingBag } from 'react-icons/fi';
import { Query } from '@/components/ui/Query';
import { useGetOrdersQuery } from '@/features/orders/ordersApi';
import type { SessionUser } from '@/features/auth/sessionSlice';
import type { OrderStatus } from '@/types/api';
import { useGetAccountQuery } from '../accountApi';

export function Dashboard({ user }: { user: SessionUser }) {
  const account = useGetAccountQuery(user.slug);

  return (
    <div className="space-y-8">
      <p className="text-xl font-semibold">Hello, {user.fullName || user.email}</p>
      <ul className="grid gap-4 sm:grid-cols-3">
        <OrderCount userSlug={user.slug} label="All orders" Icon={FiShoppingBag} />
        <OrderCount userSlug={user.slug} label="Pending" orderStatus="pending" Icon={FiClock} />
        <OrderCount userSlug={user.slug} label="Completed" orderStatus="completed" Icon={FiCheckSquare} />
      </ul>
      <section className="bg-surface p-6">
        <h2 className="mb-4 text-lg font-semibold">Personal information</h2>
        <Query of={account}>
          {({ fullName, email, phone, address }) => (
            <dl className="grid grid-cols-[90px_1fr] gap-y-3 text-sm">
              {Object.entries({ Name: fullName, Email: email, Phone: phone, Address: address?.address }).map(
                ([name, value]) => (
                  <div key={name} className="contents">
                    <dt className="text-muted">{name}</dt>
                    <dd className="font-medium break-words">{value || 'Not set'}</dd>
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
  Icon: typeof FiClock;
}

/** Asks for one order only, because the answer also holds how many there are. */
function OrderCount({ userSlug, label, orderStatus, Icon }: OrderCountProps) {
  const { data } = useGetOrdersQuery({ userSlug, orderStatus, limit: 1 });
  return (
    <li className="bg-ink p-6 text-white">
      <span className="mb-4 grid size-12 place-items-center rounded bg-brand text-ink">
        <Icon size={22} aria-hidden />
      </span>
      <p>{label}</p>
      <p className="text-4xl font-bold">{data?.total ?? '…'}</p>
    </li>
  );
}
