import { z } from 'zod';

export const signUpSchema = z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.email('Invalid email address'),
    password: z
        .string()
        .min(8, 'Minimum 8 characters')
        .regex(/[0-9]/, 'Password must contain at least 1 number')
        .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter'),
    sourceReferralCode: z.string().optional(),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
