/**
 * Shared order maths — used by the cart summary, checkout summary and the
 * order confirmation so every page shows the same numbers.
 */
import { BRAND } from '@/data/products.js';

export const TAX_RATE = 0.08;
export const STANDARD_SHIPPING = 12;
export const EXPRESS_SHIPPING = 24;
export const FREE_SHIPPING_AT = Number(BRAND?.freeShippingThreshold) || 250;

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    label: 'Standard delivery',
    eta: '3–5 business days',
    cost: STANDARD_SHIPPING,
  },
  {
    id: 'express',
    label: 'Express delivery',
    eta: '1–2 business days',
    cost: EXPRESS_SHIPPING,
  },
];

const round = (value) => Math.round(value * 100) / 100;

/**
 * @param {{ subtotal: number, discountRate?: number, shippingCost?: number }} options
 */
export function computeTotals({ subtotal = 0, discountRate = 0, shippingCost = null } = {}) {
  const discount = round(subtotal * discountRate);
  const taxable = Math.max(0, round(subtotal - discount));
  const shipping =
    shippingCost === null
      ? taxable >= FREE_SHIPPING_AT
        ? 0
        : STANDARD_SHIPPING
      : shippingCost;
  const tax = round(taxable * TAX_RATE);
  const total = round(taxable + shipping + tax);
  return { subtotal: round(subtotal), discount, shipping, tax, total };
}

export function shippingCostFor(methodId, taxable) {
  if (methodId === 'express') return EXPRESS_SHIPPING;
  return taxable >= FREE_SHIPPING_AT ? 0 : STANDARD_SHIPPING;
}
