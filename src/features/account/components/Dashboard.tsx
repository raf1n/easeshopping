'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import { useGetAddressesQuery } from '@/features/addresses/addressesApi';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { OrderRow } from '@/features/orders/components/OrderRow';
import { useGetOrdersQuery } from '@/features/orders/ordersApi';
import { useGetAccountQuery } from '../accountApi';
import { LatestOrder } from './LatestOrder';

const RECENT_ORDERS = 4;

export function Dashboard({ user }: { user: SessionUser }) {
  return (
    <div className="space-y-12">
      <RecentOrders userSlug={user.slug} />
      <div className="grid gap-x-12 gap-y-10 border-t border-line pt-8 sm:grid-cols-2">
        <Details userSlug={user.slug} />
        <DeliveryAddress email={user.email} />
      </div>
    </div>
  );
}

function RecentOrders({ userSlug }: { userSlug: string }) {
  const orders = useGetOrdersQuery({ userSlug, limit: RECENT_ORDERS, sortBy: 'createdAt', sortType: 'desc' });
  return (
    <Query of={orders}>
      {({ items: [latest, ...earlier] }) =>
        latest ? (
          <div className="space-y-10">
            <LatestOrder order={latest} />
            {earlier.length > 0 && (
              <section>
                <Heading title="Earlier orders" link={{ label: 'All orders', href: '/account/orders' }} />
                <ul className="divide-y divide-line">
                  {earlier.map((order) => (
                    <OrderRow key={order.slug} order={order} />
                  ))}
                </ul>
              </section>
            )}
          </div>
        ) : (
          <Empty title="You have no orders yet">
            <ButtonLink href="/products">Shop now</ButtonLink>
          </Empty>
        )
      }
    </Query>
  );
}

function Details({ userSlug }: { userSlug: string }) {
  return (
    <section>
      <Heading title="Your details" link={{ label: 'Change', href: '/account/profile' }} />
      <Query of={useGetAccountQuery(userSlug)}>
        {({ fullName, email, phone }) => (
          <div className="space-y-1 break-words">
            <p className="font-semibold">{fullName}</p>
            <p>{email}</p>
            <p className={phone ? '' : 'text-muted'}>{phone || 'No phone number yet'}</p>
          </div>
        )}
      </Query>
    </section>
  );
}

function DeliveryAddress({ email }: { email: string }) {
  return (
    <section>
      <Heading title="Delivery address" link={{ label: 'All addresses', href: '/account/addresses' }} />
      <Query of={useGetAddressesQuery(email)}>
        {([address]) =>
          address ? (
            <address className="space-y-1 not-italic">
              <p className="font-semibold">{address.name}</p>
              <p>{address.address}</p>
              <p>{[address.thana, address.district, address.division].filter(Boolean).join(', ')}</p>
            </address>
          ) : (
            <p className="text-muted">No address yet. Add one, and checkout goes faster.</p>
          )
        }
      </Query>
    </section>
  );
}

function Heading({ title, link }: { title: ReactNode; link: { label: string; href: string } }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="display text-2xl">{title}</h2>
      <Link href={link.href} className="shrink-0 underline decoration-line underline-offset-4 hover:decoration-ink">
        {link.label}
      </Link>
    </div>
  );
}
