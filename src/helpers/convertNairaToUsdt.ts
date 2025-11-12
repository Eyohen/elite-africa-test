/**
 * Converts a given amount in Naira (₦) to its equivalent value in USDT,
 * using the provided exchange rate.
 *
 * @param {number} amount - The amount in Naira (₦) to convert.
 * @param {number} exchangeRate - The current rate of 1 USDT in Naira.
 * @returns {number} The equivalent amount in USDT (rounded to 6 decimals).
 *
 * @example
 * // Given 1 USDT = ₦1500
 * convertNairaToUsdt(1500, 1500); // 1
 *
 * convertNairaToUsdt(3000, 1500); // 2
 */
export const convertNairaToUsdt = (
  amount: number,
  exchangeRate: number
): number => {
  if (exchangeRate <= 0)
    throw new Error("Exchange rate must be greater than 0");
  return Number((amount / exchangeRate).toFixed(6));
};
