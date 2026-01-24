import { env } from '@/config/env';
import { Currency } from '@/types';
import { z } from 'zod';

export const CableTVSchema = z.object({
    coin: z.enum(['USDT', 'USDC', 'BUSD', 'DAI']),
    smartCardNumber: z.string().min(5, 'Invalid Card Number'),
    provider: z.string().min(1, 'Please select a provider'),
    package: z.string().min(1, 'Please select a package'),
    ...(env.environment === 'production'
        ? { amount: z.number().min(1) }
        : { amount: z.number() }),
    currency: z.enum(Currency),
    convertedAmount: z.number(),
});

export type CableTVForm = z.infer<typeof CableTVSchema>;
