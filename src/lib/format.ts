const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Formats a number of rupees, e.g. 48500 → "₹48,500". */
export function formatPrice(amount: number) {
  return inr.format(amount);
}

/** Orders at or above this value ship free within India. */
export const FREE_SHIPPING_THRESHOLD = 5000;
export const SHIPPING_FEE = 250;
