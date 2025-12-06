import { Currency } from '@/types';
import { z } from 'zod';

export const ElectricitySchema = z
    .object({
        meterNo: z.string().min(5, 'Invalid Meter Number'),
        provider: z.string().min(1, 'Please select a provider'),
        package: z.enum(['Prepaid', 'Postpaid']),
        amount: z.preprocess((a) => {
            if (typeof a === 'string') {
                const num = parseFloat(a);
                return isNaN(num) ? 0 : num;
            }
            return a;
        }, z.number().nonnegative().min(1)) as z.ZodPipe<
            z.ZodTransform<number, number>,
            z.ZodNumber
        >,
        coin: z.enum(['USDT', 'USDC', 'BUSD', 'DAI']),
        currency: z.enum(Currency),
        convertedAmount: z.number(),
    })
    .refine(
        (data) => {
            if (data.currency === Currency.USDT) {
                return data.convertedAmount >= 2000;
            }
            if (data.currency === Currency.NGN) {
                return data.amount >= 2000;
            }
            return true;
        },
        {
            message: 'Minimum amount is 2000 Naira',
            path: ['amount'],
        }
    );

export type ElectricityForm = z.infer<typeof ElectricitySchema>;
