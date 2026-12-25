import { expect, it } from 'vitest';
import { discountPercent } from './discount';

it.each([
  { price: 2000, offerPrice: 1500, percent: 25 },
  { price: 4200, offerPrice: 3600, percent: 14 },
  { price: 1000, offerPrice: 0, percent: 0 },
  { price: 1000, offerPrice: 1000, percent: 0 },
  { price: 1000, offerPrice: 1200, percent: 0 },
  { price: 0, offerPrice: 0, percent: 0 },
])('never promises more than the offer of $offerPrice on $price takes off', ({ price, offerPrice, percent }) => {
  expect(discountPercent({ price, offerPrice })).toBe(percent);
});
