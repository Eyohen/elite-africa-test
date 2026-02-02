import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, User, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { signUpSchema, type SignUpValues } from './schema';
import { GoogleIcon } from '@/components/icons/Google';
import { authClient } from '@/helpers/auth';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Signup() {
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const form = useForm<SignUpValues>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
        },
    });
    const onSubmit = async ({ email, password, fullName }: SignUpValues) => {
        setError('');

        try {
            await authClient.signUp.email(
                {
                    email,
                    password,
                    name: fullName,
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

    return (
        <Card className='w-full max-w-[464px] rounded-[32px] border border-neutral-200 p-8 flex gap-y-1'>
            {/* Header */}
            <div>
                <h1 className='text-2xl font-semibold'>Create an Account</h1>
                <p className='text-sm text-muted-foreground'>
                    Sign up today and enjoy seamless crypto payments.
                </p>
            </div>

            {/* Form */}
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='flex flex-col gap-y-6'
            >
                {/* Full name */}
                <div className='space-y-1'>
                    <label className='text-sm font-medium text-neutral-700'>
                        Full Name
                    </label>
                    <div className='relative'>
                        <User className='absolute top-2 left-2 text-neutral-500 w-4 h-5' />
                        <Input
                            {...form.register('fullName')}
                            placeholder='John Doe'
                            className='pl-8!'
                        />
                    </div>
                    {form.formState.errors.fullName && (
                        <p className='text-xs text-red-500'>
                            {form.formState.errors.fullName.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div className='space-y-1'>
                    <label className='text-sm font-medium text-neutral-700'>
                        Email Address
                    </label>
                    <div className='relative'>
                        <Mail className='absolute top-2.5 left-2 text-neutral-500 w-4 h-5' />
                        <Input
                            {...form.register('email')}
                            placeholder='name@company.com'
                            className='pl-8!'
                        />
                    </div>
                    {form.formState.errors.email && (
                        <p className='text-xs text-red-500'>
                            {form.formState.errors.email.message}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div className='space-y-1'>
                    <label className='text-sm font-medium text-neutral-700'>
                        Password <span className='text-blue-600'>*</span>
                    </label>
                    <div className='relative'>
                        <Lock className='absolute top-2 left-2 text-neutral-500 w-4 h-5' />
                        <Input
                            type='password'
                            {...form.register('password')}
                            placeholder='Enter password'
                            className='pl-8!'
                        />
                    </div>
                    {form.formState.errors.password && (
                        <p className='text-xs text-red-500'>
                            {form.formState.errors.password.message}
                        </p>
                    )}
                </div>

                {/* Policy */}
                <p className='text-sm text-muted-foreground'>
                    By continuing, you agree to our{' '}
                    <span className='underline'>policy</span> and consent to the
                    collection and processing of your data.
                </p>

                <div>
                    {/* Submit */}
                    <Button
                        className={cn(
                            'w-full bg-indigo-600! hover:bg-indigo-700! text-white px-4 py-2',
                            loading && 'bg-gray-300!'
                        )}
                    >
                        {loading && <Loader className='animate-spin' />}
                        {!loading && 'Create Account'}
                    </Button>
                    {error && (
                        <p className='text-sm text-red-500 mt-1 text-center'>
                            {error}
                        </p>
                    )}
                </div>
            </form>

            <div className='space-y-6'>
                {/* Divider */}
                <div className='flex items-center m-0'>
                    <div className='h-px flex-1 border-t border-dashed! border-neutral-300' />
                    <span className='text-xs text-muted-foreground'>OR</span>
                    <div className='h-px flex-1 border-t border-dashed border-neutral-300' />
                </div>

                {/* Google signup */}
                <Button
                    variant='secondary'
                    className='w-full rounded-lg bg-neutral-50!'
                >
                    <GoogleIcon />
                    Sign up with Google
                </Button>

                {/* Footer */}
                <p className='mt-4 text-center text-sm text-neutral-600'>
                    Already have an account?{' '}
                    <a
                        className='cursor-pointer text-indigo-600! underline'
                        href='signin'
                    >
                        Login
                    </a>
                </p>
            </div>
        </Card>
    );
}
