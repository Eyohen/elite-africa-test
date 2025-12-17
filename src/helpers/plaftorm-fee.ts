/**
 * Applies the platform fee to a given exchange rate and returns
 * the converted amount in local currency (after fee deduction).
 *
 * @function applyPlatformFee
 * @param {string} amount - The amount in base currency (e.g. USDT) to convert.
 * @param {number} rate - The current exchange rate (e.g. 1 USDT = ₦1,500).
 * @returns {number} The equivalent amount in local currency (rounded),
 *                   after deducting the platform fee.
 *
 * @example
 * Given:
 *  PLATFORM_FEE_RATE = 0.02 (2%)
 *  amount = "1"
 *  rate = 1500
 *
 *  Calculation:
 *  rateAfterFee = 1500 - (1500 * 0.02) = 1470
 *  result = 1 * 1470 = 1470
 *
 *  Returns: 1470
 *
 * const result = applyPlatformFee("1", 1500);
 * console.log(result); // 1470
 */

import { BETTING_TRANSFER_PLATFORM_RATE, TOTAL_FEE_RATE } from '@/constants';
import { Category } from '@/types/billingitem';

export const applyPlatformFee = (
    amountInUsdt: number,
    rate: number,
    category: Category,
    decimals = 6
) => {
    const rateAfterFee = rate - rate * getPlatformFeeRate(category);
    return Number((amountInUsdt * rateAfterFee).toFixed(decimals));
};

export const addPlatformFee = (amountInUsdt: number, category: Category) => {
    const amountWithFee = amountInUsdt * (1 + getPlatformFeeRate(category));

    // ✅ Round to 6 decimals (USDT precision)
    return Number(amountWithFee.toFixed(6));
};

export const getPlatformFeeRate = (category: Category) => {
    return category === Category.GAMING || category === Category.TRANSFER
        ? BETTING_TRANSFER_PLATFORM_RATE
        : TOTAL_FEE_RATE;
};
