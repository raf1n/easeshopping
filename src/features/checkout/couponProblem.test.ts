import { describe, expect, it } from 'vitest';
import type { Coupon } from '@/types/api';
import { couponProblem } from './couponProblem';

const now = Date.UTC(2026, 0, 10);
const coupon = {
  status: 'active',
  itemsNumber: 10,
  applyQty: 3,
  minimumPurchase: 100,
  expiredDate: '2026-01-31',
} as Coupon;

describe('couponProblem', () => {
  it('is null for a coupon that can be used', () => {
    expect(couponProblem(coupon, 100, now)).toBeNull();
  });

  it('works until the end of the last day in Dhaka', () => {
    const lastDay = { ...coupon, expiredDate: '2026-01-10' };
    expect(couponProblem(lastDay, 100, Date.UTC(2026, 0, 10, 17, 59))).toBeNull();
    expect(couponProblem(lastDay, 100, Date.UTC(2026, 0, 10, 18))).toBe('This coupon has expired');
  });

  it('names the smallest order', () => {
    expect(couponProblem(coupon, 99.99, now)).toBe('This coupon is for orders of ৳100 or more');
  });

  it('refuses used-up and stopped coupons', () => {
    expect(couponProblem({ ...coupon, applyQty: 10 }, 100, now)).toBe('This coupon has been used up');
    expect(couponProblem({ ...coupon, status: 'inactive' }, 100, now)).toBe('This coupon cannot be used');
  });
});
