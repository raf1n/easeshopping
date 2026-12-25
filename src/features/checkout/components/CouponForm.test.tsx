import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '@/store/store';
import { CouponForm } from './CouponForm';

const coupon = {
  code: 'WELCOME10',
  status: 'active',
  itemsNumber: 10,
  applyQty: 0,
  minimumPurchase: 100,
  expiredDate: '2099-12-31',
  discount: { role: 'percent', value: 10 },
};

async function applyCode(answer: string, subTotal = 500) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(answer, { headers: { 'content-type': 'application/json' } })),
  );
  const onChange = vi.fn();
  render(
    <Provider store={makeStore()}>
      <CouponForm coupon={null} subTotal={subTotal} onChange={onChange} />
    </Provider>,
  );
  await userEvent.type(screen.getByLabelText('Coupon code'), 'WELCOME10{Enter}');
  return onChange;
}

describe('CouponForm', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('uses a valid coupon', async () => {
    const onChange = await applyCode(JSON.stringify(coupon));
    await vi.waitFor(() => expect(onChange).toHaveBeenCalledWith(coupon));
  });

  it('says so when the code is unknown, which the API answers with an empty body', async () => {
    const onChange = await applyCode('');
    expect((await screen.findByRole('alert')).textContent).toBe('This coupon does not exist');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('says why a coupon does not fit the order', async () => {
    const onChange = await applyCode(JSON.stringify(coupon), 50);
    expect((await screen.findByRole('alert')).textContent).toContain('orders of');
    expect(onChange).not.toHaveBeenCalled();
  });
});
