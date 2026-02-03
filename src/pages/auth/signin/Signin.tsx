import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signInSchema, type SignInValues } from './schema';
import { useAuth } from '@/hooks/use-auth';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import BackToHomeButton from '../components/BackButton';
import { KeyRound, Loader, Mail } from 'lucide-react';
import { GoogleButton } from '../components/GoogleButton';
import { cn } from '@/lib/utils';
import { useNavigate, useSearchParams } from 'react-router';
import { useEffect } from 'react';
import { toast } from 'sonner';

export default function Signin() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { signInWithGoogle, signin, error, loading } = useAuth();

    const form = useForm<SignInValues>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onChange',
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
        <div className='relative h-full bg-white rounded-[24px] p-8 max-w-[650px] mx-auto gap-24 flex flex-col'>
            {/* Back to Home */}
            <BackToHomeButton onClick={() => navigate('/')} />

            <div className='w-[400px] mx-auto gap-24 flex flex-col'>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(signin)}
                        className='flex flex-col gap-6 w-full'
                    >
                        {/* Heading */}
                        <div className='flex flex-col gap-1'>
                            <h1 className='text-[24px] font-bold leading-[28.8px]'>
                                Welcome!
                            </h1>
                            <p className='text-[14px] text-black/50 leading-[19.6px]'>
                                Don't have an account?{' '}
                                <a
                                    href='/signup'
                                    className='text-primary! font-medium underline cursor-pointer'
                                >
                                    Sign up Now
                                </a>
                            </p>
                        </div>

                        {/* Email */}
                        <FormField
                            control={form.control}
                            name='email'
                            render={({ field }) => (
                                <FormItem className='flex flex-col gap-1'>
                                    <FormLabel className='text-[14px] text-[#414651] font-medium leading-5'>
                                        Email Address
                                    </FormLabel>
                                    <FormControl>
                                        <div className='relative'>
                                            {/* Icon */}
                                            <Mail className='absolute left-3 top-3.5 w-4 h-4 text-[#717680]' />
                                            {/* Input with padding-left for icon */}
                                            <Input
                                                {...field}
                                                placeholder='e.g name@company.com'
                                                className='h-11 pl-10! pr-3 border border-[#D6D8DB] rounded-lg text-[14px] text-[#717680]'
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Password */}
                        <FormField
                            control={form.control}
                            name='password'
                            render={({ field }) => (
                                <FormItem className='flex flex-col gap-1'>
                                    <FormLabel className='flex items-center justify-between text-[14px] text-[#414651] font-medium leading-5'>
                                        <div>
                                            Password
                                            <span className='text-[#0055FF] font-medium'>
                                                *
                                            </span>
                                        </div>

                                        <a
                                            href='/forgot-password'
                                            className='text-primary! text-sm opacity-70'
                                        >
                                            Forgot Password?
                                        </a>
                                    </FormLabel>
                                    <FormControl>
                                        <div className='relative'>
                                            <KeyRound className='absolute left-3 top-3.5 w-4 h-4 text-[#717680]' />

                                            <Input
                                                type='password'
                                                {...field}
                                                placeholder='*************'
                                                className='h-11 pl-10! pr-3 border border-[#D6D8DB] rounded-lg text-[14px] text-[#717680]'
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Submit Button */}
                        <div>
                            <Button
                                type='submit'
                                className={cn(
                                    'h-11 w-full bg-primary! text-[14px] font-medium text-white',
                                    loading && 'bg-gray-300!'
                                )}
                                disabled={!form.formState.isValid}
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
                        {/* OR divider */}
                        <div className='flex items-center m-0'>
                            <div className='h-px flex-1 border-t border-dashed! border-neutral-300' />
                            <span className='text-xs'>OR</span>
                            <div className='h-px flex-1 border-t border-dashed border-neutral-300' />
                        </div>

                        {/* Google Signup */}
                        <GoogleButton
                            label='Continue with Google'
                            onSignin={signInWithGoogle}
                        />
                    </form>
                </Form>

                {/* Footer */}
                <div className='text-center text-xs text-black/50 leading-4'>
                    By continuing, you agree to our&nbsp;policy&nbsp;and consent
                    to the collection and processing of your data.
                </div>
            </div>
        </div>
    );
}
