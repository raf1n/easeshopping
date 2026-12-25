import { expect, it } from 'vitest';
import { endOfShopDay } from '@/lib/shopDay';
import { timeLeft } from './timeLeft';

it('splits the time that is left', () => {
  const end = Date.UTC(2026, 0, 3, 4, 5, 6);
  expect(timeLeft(end, Date.UTC(2026, 0, 1))).toEqual({ days: 2, hours: 4, minutes: 5, seconds: 6 });
});

it('is null after the end', () => {
  expect(timeLeft(1000, 1000)).toBeNull();
});

it('lets a sale run until the end of its last day in Dhaka', () => {
  expect(endOfShopDay('2026-01-01')).toBe(Date.UTC(2026, 0, 1, 18));
});

it('is null when the date cannot be read', () => {
  expect(timeLeft(endOfShopDay('soon'), 0)).toBeNull();
});
