import { env } from '@/config/env';
import { authClient } from '@/helpers/auth';
import type { SignInValues } from '@/pages/auth/signin/schema';
import type { SignUpValues } from '@/pages/auth/signup/schema';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export const useAuth = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const navigate = useNavigate();

    const signInWithGoogle = async (referralCode?: string) => {
        setError('');
        try {
            await authClient.signIn.social(
                {
                    provider: 'google',
                    callbackURL: `${env.appUrl}`,
                    ...(referralCode && { additionalData: { referralCode } }),
                },
                {
                    onRequest: () => {
                        setLoading(true);
                    },
                    onError: (ctx) => {
                        setError(`${ctx.error.message}`);
                        setLoading(false);
                    },
                    onSuccess: () => {
                        setLoading(false);
                    },
                }
            );
        } catch (err: any) {
            console.log('errr', err);
            setLoading(false);
            setError('Something went wrong. Please try again.');
        }
    };

    const signin = async ({ email, password }: SignInValues) => {
        setError('');
        try {
            await authClient.signIn.email(
                {
                    email,
                    password,
                },
                {
                    onRequest: () => {
                        setLoading(true);
                    },
                    onError: (ctx) => {
                        setError(`${ctx.error.message}`);
                        setLoading(false);
                    },
                    onSuccess: () => {
                        setLoading(false);
                        navigate('/');
                    },
                }
            );
        } catch (err: any) {
            console.log('errr', err);
            setLoading(false);
            setError('Something went wrong. Please try again.');
        }
    };

    const signup = async ({
        email,
        password,
        fullName,
        sourceReferralCode,
    }: SignUpValues) => {
        setError('');
        try {
            await authClient.signUp.email(
                {
                    email,
                    password,
                    name: fullName,
                    callbackURL: `${env.appUrl}/data`,
                    sourceReferralCode,
                },
                {
                    onRequest: () => {
                        setLoading(true);
                    },
                    onSuccess: async () => {
                        toast.info(
                            'Thanks for signing up! Check your email to verify your account.'
                        );
                        setLoading(false);
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message);
                        setLoading(false);
                    },
                }
            );
        } catch (err) {
            setLoading(false);
            setError('Something went wrong. Please try again.');
        }
    };

    return {
        loading,
        error,
        signInWithGoogle,
        signin,
        signup,
    };
};
