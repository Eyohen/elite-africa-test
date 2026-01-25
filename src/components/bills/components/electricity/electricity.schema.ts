import { Currency } from '@/types';
import { z } from 'zod';
import { minimumAmount } from './electricity.constant';

export const ElectricitySchema = z
    .object({
        meterNo: z.string().min(8, 'Invalid Meter Number'),
        provider: z.string().min(1, 'Please select a provider'),
        package: z.enum(['Prepaid', 'Postpaid']),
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
        coin: z.enum(['USDT', 'USDC', 'BUSD', 'DAI']),
        currency: z.enum(Currency),
        convertedAmount: z.number(),
    })
    .refine(
        (data) => {
            if (data.currency === Currency.USDT) {
                return data.convertedAmount >= minimumAmount;
            }
            if (data.currency === Currency.NGN) {
                return data.amount >= minimumAmount;
            }
            return true;
        },
        {
            message: `Minimum amount is ${minimumAmount} Naira`,
            path: ['amount'],
        }
    );

export type ElectricityForm = z.infer<typeof ElectricitySchema>;
