import { expect, it } from 'vitest';
import { countProducts, formatMoney } from './format';

it.each([
  [2300, '৳2,300'],
  [99.5, '৳99.50'],
  [-230, '-৳230'],
])('writes %d as %s', (amount, text) => {
  expect(formatMoney(amount)).toBe(text);
});

it.each([
  [0, '0 products'],
  [1, '1 product'],
  [2, '2 products'],
])('counts %d as %s', (count, text) => {
  expect(countProducts(count)).toBe(text);
});
