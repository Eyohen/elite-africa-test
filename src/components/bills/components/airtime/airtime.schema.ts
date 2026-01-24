import { z } from 'zod';
import { NetworkProvider, Coin, Currency } from '@/types';
import { minimumAmount } from './airtime.constant';

export const AirtimeFormSchema = z.object({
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
        .enum(NetworkProvider)
        .refine((val) => !!val, { message: 'Network is required' }),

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
    coin: z.enum(Coin),
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type AirtimeForm = z.infer<typeof AirtimeFormSchema>;
