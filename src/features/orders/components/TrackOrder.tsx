'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { useLoginRedirect } from '@/features/auth/useLoginRedirect';
import { useUser } from '@/features/auth/useUser';
import { errorMessage } from '@/lib/errorMessage';
import { formValues } from '@/lib/formValues';
import { useLazyGetOrderQuery } from '../ordersApi';

export function TrackOrder() {
  const router = useRouter();
  const user = useUser();
  const askToLogIn = useLoginRedirect();
  const [findOrder, { isFetching }] = useLazyGetOrderQuery();
  const [problem, setProblem] = useState<string | null>(null);

  const track = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return askToLogIn('Log in to track your orders');
    const { orderNumber = '' } = formValues(event.currentTarget);
    try {
      const order = await findOrder(orderNumber).unwrap();
      router.push(`/account/orders/${order.slug}`);
    } catch (error) {
      const { status } = error as { status?: unknown };
      setProblem(status === 404 || status === 403 ? 'You have no order with this number' : errorMessage(error));
    }
  };

  return (
    <form onSubmit={track} className="mx-auto max-w-xl space-y-5 bg-white p-8">
      <TextField
        label="Order number"
        name="orderNumber"
        hint="You find it in your account, under orders"
        required
      />
      {problem && (
        <p role="alert" className="text-sm font-medium text-danger">
          {problem}
        </p>
      )}
      <Button type="submit" disabled={isFetching} className="w-full">
        Track order
      </Button>
    </form>
  );
}
