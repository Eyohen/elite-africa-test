import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { GoogleIcon } from '@/components/icons/Google';
import { signInSchema, type SignInValues } from './schema';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/use-auth';

export default function Signin() {
    const [searchParams] = useSearchParams();
    const { signInWithGoogle, signin, error, loading } = useAuth();

    const form = useForm<SignInValues>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    useEffect(() => {
        // Show toast on email verification result if `welcome=true`
        const loginError = searchParams.get('error');
        const isWelcome = searchParams.get('welcome') === 'true';
        if (!isWelcome) return;

        if (loginError) {
            toast.error(`Email verification failed, ${loginError}`);
        } else {
            toast.info(
                'Email verified successfully 🎉 You can now proceed to login.'
            );
        }
    }, []);

    return (
        <Card className='w-full max-w-[464px] rounded-[32px] border border-neutral-200 p-8 flex gap-y-1'>
            {/* Header */}
            <div>
                <h1 className='text-2xl font-semibold'>Sign In</h1>
                <p className='text-sm text-muted-foreground'>
                    Sign in with your account to continue.
                </p>
            </div>

            {/* Form */}
            <form
                onSubmit={form.handleSubmit(signin)}
                className='flex flex-col gap-y-6'
            >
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
                <div>
                    {/* Submit */}
                    <Button
                        className={cn(
                            'w-full bg-indigo-600! hover:bg-indigo-700! text-white px-4 py-2',
                            loading && 'bg-gray-300!'
                        )}
                    >
                        {loading && <Loader className='animate-spin' />}
                        {!loading && 'Continue to sign in'}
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
                    onClick={signInWithGoogle}
                >
                    <GoogleIcon />
                    Continue with Google
                </Button>

                {/* Footer */}
                <p className='mt-4 text-center text-sm text-neutral-600'>
                    Don't have an account?{' '}
                    <a
                        className='cursor-pointer text-indigo-600! underline'
                        href='signup'
                    >
                        Create an account
                    </a>
                </p>
            </div>
        </Card>
    );
}
