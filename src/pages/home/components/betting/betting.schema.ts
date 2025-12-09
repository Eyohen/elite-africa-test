import { env } from '@/config/env';
import { Currency } from '@/types';
import { z } from 'zod';

const minimumAmount = env.appEnv === 'test' ? 0 : 1;
export const BettingSchema = z.object({
    userId: z.string(),
    provider: z.string(),
    coin: z.enum(['USDT', 'USDC', 'BUSD', 'DAI']),
    amount: z.preprocess((a) => {
        if (typeof a === 'string') {
            const num = parseFloat(a);
            return isNaN(num) ? 0 : num;
        }
        return a;
    }, z.number().nonnegative().min(minimumAmount, { message: 'Too small: expected amount to be >= $1' })) as z.ZodPipe<
        z.ZodTransform<number, number>,
        z.ZodNumber
    >,
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type BettingForm = z.infer<typeof BettingSchema>;
