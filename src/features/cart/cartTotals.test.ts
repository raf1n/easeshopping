import { describe, expect, it } from 'vitest';
import { orderTotals, unitPrice } from './cartTotals';

const line = (price: number, offerPrice: number, quantity = 1) => ({ price, offerPrice, quantity });

describe('unitPrice', () => {
  it('is the offer price when there is an offer', () => {
    expect(unitPrice(line(100, 80))).toBe(80);
    expect(unitPrice(line(100, 0))).toBe(100);
  });
});

describe('orderTotals', () => {
  it('adds up decimals exactly', () => {
    expect(orderTotals([line(0.1, 0), line(0.2, 0)], null, 50)).toEqual({
      subTotal: 0.3,
      discount: 0,
      shipping: 50,
      total: 50.3,
    });
  });

  it('takes a percent coupon off the subtotal', () => {
    const totals = orderTotals([line(19.99, 0, 3)], { role: 'percent', value: 10 }, 50);
    expect(totals).toMatchObject({ subTotal: 59.97, discount: 6, total: 103.97 });
  });

  it('never takes off more than the subtotal', () => {
    const totals = orderTotals([line(20, 0)], { role: 'amount', value: 100 }, 50);
    expect(totals).toMatchObject({ discount: 20, total: 50 });
  });
});
