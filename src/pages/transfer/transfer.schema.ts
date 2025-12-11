import { z } from 'zod';
import { Coin, Currency } from '@/types';
import { env } from '@/config/env';

const minimumAmount =
    env.appEnv === 'test' || env.appEnv === 'staging' ? 0.007 : 2;
export const TransferFormSchema = z.object({
    bank: z.string().min(5, { message: 'Bank name is required' }),
    accountNumber: z
        .string()
        .length(10, { message: 'Account number must be 10 digits' })
        .regex(/^\d+$/, 'Must contain only digits'),
    amount: z.preprocess((a) => {
        if (typeof a === 'string') {
            const num = parseFloat(a);
            return isNaN(num) ? 0 : num;
        }
        return a;
    }, z.number().nonnegative().min(minimumAmount)) as z.ZodPipe<
        z.ZodTransform<number, number>,
        z.ZodNumber
    >,
    coin: z.enum(Coin),
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type TransferForm = z.infer<typeof TransferFormSchema>;
