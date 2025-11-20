import { env } from '@/config/env';
import { Currency } from '@/types';
import { z } from 'zod';

export const DataFormSchema = z.object({
    phone: z
        .string()
        .regex(/^(0\d{10}|\+234\d{10})$/, 'Enter a valid phone number')
        .transform((val) => {
            let v = val.replace(/\s+/g, ''); // Remove spaces

            // --- Case 1: Local format: 0XXXXXXXXXX ---
            if (/^0\d{10}$/.test(v)) {
                return v; // Keep as 0XXXXXXXXXX in dev
            }

            // --- Case 2: Already +234 format ---
            if (/^\+234\d{10}$/.test(v)) {
                return v;
            }

            // --- Case 3: Starts with 234 but missing the + ---
            if (/^234\d{10}$/.test(v)) {
                return '+234' + v.slice(3);
            }

            // --- Case 4: Starts with 8,7,9 (provider codes), treat as local ---
            if (/^[789]\d{9}$/.test(v)) {
                return '0' + v;
            }

            // Otherwise fail — regex above also ensures error message
            return v;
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
