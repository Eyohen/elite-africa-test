import { Currency } from '@/types';
import { z } from 'zod';
import { minimumAmount } from './betting.constant';

export const BettingSchema = z.object({
    userId: z.string(),
    provider: z.string(),
    coin: z.enum(['USDT', 'USDC', 'BUSD', 'DAI']),
    amount: z.preprocess(
        (a) => {
            if (typeof a === 'string') {
                const num = parseFloat(a);
                return isNaN(num) ? 0 : num;
            }
            return a;
        },
        z
            .number()
            .nonnegative()
            .min(minimumAmount, {
                message: `Too small: expected amount to be >= $${minimumAmount}`,
            })
    ) as z.ZodPipe<z.ZodTransform<number, number>, z.ZodNumber>,
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type BettingForm = z.infer<typeof BettingSchema>;
