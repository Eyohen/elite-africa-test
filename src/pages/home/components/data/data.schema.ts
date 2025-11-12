import { env } from '@/config/env';
import { Currency } from '@/types';
import { z } from 'zod';

export const DataFormSchema = z.object({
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
        .enum(['mtn', 'glo', 'airtel', '9mobile'])
        .refine((val) => !!val, { message: 'Network is required' }),

    coin: z.enum(['USDT', 'USDC', 'BUSD']),

    planId: z.string(),
    ...(env.environment === 'production'
        ? { amount: z.number().min(1) }
        : { amount: z.number() }),
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type DataForm = z.infer<typeof DataFormSchema>;
