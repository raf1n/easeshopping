'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Query } from '@/components/ui/Query';
import { Empty, Loading } from '@/components/ui/Status';
import { AddressList } from '@/features/addresses/components/AddressList';
import { useGetAddressesQuery } from '@/features/addresses/addressesApi';
import { RequireLogin } from '@/features/auth/components/RequireLogin';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { useClearCartMutation, useGetCartQuery } from '@/features/cart/cartApi';
import { orderTotals, unitPrice } from '@/features/cart/cartTotals';
import { SHIPPING_COST } from '@/lib/config';
import { errorMessage } from '@/lib/errorMessage';
import { formatMoney } from '@/lib/format';
import { formValues } from '@/lib/formValues';
import type { CartProduct, Coupon } from '@/types/api';
import { usePlaceOrderMutation } from '../checkoutApi';
import { CouponForm } from './CouponForm';
import { PaymentChoice, type PaymentMethod } from './PaymentChoice';

export function CheckoutView() {
  return <RequireLogin>{(user) => <Checkout user={user} />}</RequireLogin>;
}

function Checkout({ user }: { user: SessionUser }) {
  const [isDone, setIsDone] = useState(false);
  const cart = useGetCartQuery(user.slug);

  // The cart is empty after an order, just before the next page opens.
  if (isDone) return <Loading label="Opening your order" />;
  return (
    <Query of={cart}>
      {(items) =>
        items.length === 0 ? (
          <Empty title="Your cart is empty">
            <ButtonLink href="/products">Shop now</ButtonLink>
          </Empty>
        ) : (
          <CheckoutForm user={user} items={items} onDone={() => setIsDone(true)} />
        )
      }
    </Query>
  );
}

interface CheckoutFormProps {
  user: SessionUser;
  items: CartProduct[];
  onDone: () => void;
}

function CheckoutForm({ user, items, onDone }: CheckoutFormProps) {
  const router = useRouter();
  const { data: addresses = [] } = useGetAddressesQuery(user.email);
  const [addressSlug, setAddressSlug] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [placeOrder, { isLoading }] = usePlaceOrderMutation();
  const [clearCart] = useClearCartMutation();

  const address = addresses.find(({ slug }) => slug === addressSlug) ?? addresses[0];
  const totals = orderTotals(items, coupon?.discount ?? null, SHIPPING_COST);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!address) return toast.error('Add a delivery address first');

    try {
      const { order, paymentUrl } = await placeOrder({
        paymentMethod,
        transactionId: formValues(event.currentTarget).transactionId,
        address: {
          country: address.country,
          state: address.division,
          city: address.district,
          address: [address.address, address.thana].filter(Boolean).join(', '),
        },
        productList: items.map(({ slug, quantity }) => ({ slug, quantity })),
        couponCode: coupon?.code,
        userPhone: address.phone,
        subTotal: totals.subTotal,
        total: totals.total,
      }).unwrap();

      onDone();
      if (paymentUrl) {
        // The cart is kept until the payment succeeds, so that a cancelled payment loses nothing.
        window.location.assign(paymentUrl);
        return;
      }
      await clearCart(user.slug);
      toast.success('Thank you. Your order is placed');
      router.replace(`/account/orders/${order.slug}`);
    } catch (error) {
      setCoupon(null);
      toast.error(errorMessage(error));
    }
  };

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1fr_440px] lg:gap-14">
      <AddressList
        user={user}
        title="Delivery address"
        renderChoice={({ slug, name }) => (
          <input
            type="radio"
            name="address"
            aria-label={`Deliver to ${name}`}
            checked={slug === address?.slug}
            onChange={() => setAddressSlug(slug)}
            className="absolute inset-0 size-full cursor-pointer appearance-none"
          />
        )}
      />
      <form onSubmit={submit} className="space-y-6 rounded-2xl bg-surface p-6 md:p-8">
        <h2 className="display text-2xl">Your order</h2>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.cartSlug} className="flex justify-between gap-4">
              <span>
                {item.quantity} × {item.productName}
              </span>
              <span className="tabular-nums">{formatMoney(unitPrice(item) * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <CouponForm coupon={coupon} subTotal={totals.subTotal} onChange={setCoupon} />
        <dl className="space-y-2 border-t border-line pt-4 tabular-nums">
          <Row name="Subtotal" amount={totals.subTotal} />
          {totals.discount > 0 && <Row name="Discount" amount={-totals.discount} />}
          <Row name="Delivery" amount={totals.shipping} />
          <div className="flex items-baseline justify-between pt-2 text-lg">
            <dt>Total</dt>
            <dd className="display text-3xl">{formatMoney(totals.total)}</dd>
          </div>
        </dl>
        <PaymentChoice value={paymentMethod} onChange={setPaymentMethod} />
        <Button type="submit" variant="brand" disabled={isLoading} className="h-12 w-full">
          {isLoading ? 'Placing your order…' : paymentMethod === 'ssl' ? 'Continue to payment' : 'Place order'}
        </Button>
      </form>
    </div>
  );
}

function Row({ name, amount }: { name: string; amount: number }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{name}</dt>
      <dd>{formatMoney(amount)}</dd>
    </div>
  );
}
