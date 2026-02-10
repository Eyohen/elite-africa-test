import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signUpSchema, type SignUpValues } from './schema';
import { useAuth } from '@/hooks/use-auth';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { KeyRound, Loader, Mail, User } from 'lucide-react';
import { PasswordRule } from '../components/PasswordRule';
import { GoogleButton } from '../components/GoogleButton';
import { cn } from '@/lib/utils';

export default function Signup() {
    const { signup, error, loading, signInWithGoogle } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const referralCodeParam = searchParams.get('referralCode');
    const isValidReferralCode =
        referralCodeParam && /^ELT-\d{6}$/.test(referralCodeParam);
    const referralCode = isValidReferralCode ? referralCodeParam : '';

    const form = useForm<SignUpValues>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            sourceReferralCode: referralCode || '',
        },
        mode: 'onChange',
    });

    useEffect(() => {
        if (referralCodeParam) {
            const newParams = new URLSearchParams(searchParams);
            newParams.delete('referralCode');
            setSearchParams(newParams);
        }
    }, [referralCodeParam, searchParams, setSearchParams]);
    const password = form.watch('password');
    return (
        <div className='relative h-full bg-white rounded-[24px] py-31 max-w-[400px] mx-auto gap-12 flex flex-col'>
            <div className='w-full gap-6 flex flex-col'>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(signup)}
                        className='flex flex-col gap-6 w-full'
                    >
                        {/* Heading */}
                        <div className='flex flex-col gap-1 text-center'>
                            <h1 className='text-[24px] font-bold leading-[28.8px]'>
                                Register an
                                <span className='text-[#4648FF] ml-1'>
                                    Account.
                                </span>
                            </h1>
                            <p className='text-xs text-black/50 leading-[19.6px]'>
                                Already have an account with us?{' '}
                                <a
                                    href='/signin'
                                    className='text-primary! font-medium underline cursor-pointer'
                                >
                                    Login
                                </a>
                            </p>
                        </div>

                        {/* Full Name */}
                        <FormField
                            control={form.control}
                            name='fullName'
                            render={({ field }) => (
                                <FormItem className='flex flex-col gap-1'>
                                    <FormLabel className='text-[14px] text-[#414651] font-medium leading-5'>
                                        Full Name
                                    </FormLabel>
                                    <FormControl>
                                        <div className='relative'>
                                            {/* Icon */}
                                            <User className='absolute left-3 top-3.5 w-4 h-4 text-[#717680]' />
                                            {/* Input with padding-left for icon */}
                                            <Input
                                                {...field}
                                                placeholder='John Doe'
                                                className='h-11 pl-10! pr-3 border border-[#D6D8DB] rounded-lg text-[14px] text-[#717680]'
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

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
                                    <FormLabel className='flex items-center gap-1 text-[14px] text-[#414651] font-medium leading-5'>
                                        Password
                                        <span className='text-[#0055FF] font-medium'>
                                            *
                                        </span>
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
                                    {/* Password hints */}
                                    <div className='flex gap-2 mt-2 w-full'>
                                        {password.length > 0 && (
                                            <>
                                                <PasswordRule
                                                    label='Minimum 8 characters'
                                                    valid={password.length >= 8}
                                                />
                                                <PasswordRule
                                                    label='At least 1 number'
                                                    valid={/\d/.test(password)}
                                                />
                                                <PasswordRule
                                                    label='Uppercase'
                                                    valid={/[A-Z]/.test(
                                                        password
                                                    )}
                                                />
                                            </>
                                        )}
                                    </div>
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name='sourceReferralCode'
                            render={({ field }) => (
                                <FormItem className='flex flex-col gap-1'>
                                    <FormLabel className='flex items-center gap-1 text-[14px] text-[#414651] font-medium leading-5'>
                                        Referral Code
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder='e.g ELT-123456'
                                            className='h-11! pr-3 border border-[#D6D8DB] rounded-lg text-[14px] text-[#717680]'
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Submit Button */}
                        <Button
                            type='submit'
                            className={cn(
                                'h-11 w-full bg-primary! text-[14px] font-medium text-white',
                                loading && 'bg-gray-300!'
                            )}
                            disabled={!form.formState.isValid}
                        >
                            {loading && <Loader className='animate-spin' />}
                            {!loading && 'Create Account'}
                        </Button>
                        {error && (
                            <p className='text-sm text-red-500 mt-1 text-center'>
                                {error}
                            </p>
                        )}
                        {/* OR divider */}
                        <div className='flex items-center m-0'>
                            <div className='h-px flex-1 border-t border-dashed! border-neutral-300' />
                            <span className='text-xs'>OR</span>
                            <div className='h-px flex-1 border-t border-dashed border-neutral-300' />
                        </div>

                        {/* Google Signup */}
                        <GoogleButton
                            label='Sign up with Google'
                            onSignin={() => signInWithGoogle(referralCode)}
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
