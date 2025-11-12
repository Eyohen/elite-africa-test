import { z } from 'zod';
import { NetworkProvider, Coin, Currency } from '@/types';
import { env } from '@/config/env';

export const AirtimeFormSchema = z.object({
    phone: z
        .string()
        .regex(/^(?:0\d{10}|\+?[1-9]\d{7,14})$/, 'Enter a valid phone number')
        .transform((val) => {
            // If it's Nigerian local (starts with 0 and 11 digits), normalize to +234
            if (/^0\d{10}$/.test(val)) {
                // Don't prepend +234 in dev so we can test with providers codes
                if (env.appEnv === 'production') {
                    return '+234' + val.slice(1);
                }
                return val;
            }
            // If already has +, keep it
            if (val.startsWith('+')) {
                return val;
            }
            // Otherwise, just prefix +
            return '+' + val;
        }),

    network: z
        .enum(NetworkProvider)
        .refine((val) => !!val, { message: 'Network is required' }),

    amount: z.preprocess((a) => {
        if (typeof a === 'string') {
            const num = parseFloat(a);
            return isNaN(num) ? 0 : num;
        }
        return a;
    }, z.number().nonnegative()) as z.ZodPipe<
        z.ZodTransform<number, number>,
        z.ZodNumber
    >,
    coin: z.enum(Coin),
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type AirtimeForm = z.infer<typeof AirtimeFormSchema>;
