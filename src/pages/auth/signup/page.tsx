import { Button } from '@/components/ui/button';
import { Form, FormField } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, KeyRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import AuthFormItem from '../components/AuthFormItem';
import { SignupSchema, type SignupForm } from '../schema/signup.schema';

export default function SignupPage() {
    const form = useForm<SignupForm>({
        resolver: zodResolver(SignupSchema),
        defaultValues: {
            phone: '',
            password: '',
            confirmPassword: '',
            firstName: '',
            lastName: '',
            email: '',
        },
    });

    const onSubmit = (data: SignupForm) => {
        console.log('data', data);
    };

    return (
        <div className='flex py-25 px-8 flex-col items-center gap-15 self-stretch grow-1 shrink-0 basis-0 w-full'>
            <div className='flex flex-col items-center gap-8 w-88.25 md:w-100'>
                <div className='flex flex-col items-start md:items-center gap-2 md:gap-3 self-stretch'>
                    <h1 className='text-3xl font-bold font-gilroy-bold leading-9.3 tracking-[-1.28px] w-40.25 md:w-auto'>
                        Welcome to Elites Africa
                    </h1>
                    <p className='text-sm md:text-md md:w-77 text-[#00000080] leading-[19.2px] md:text-center font-gilroy-medium'>
                        Signup and start enjoying seamless crypto payment
                    </p>
                </div>
                <div className='flex flex-col items-start gap-3 self-stretch'>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='flex flex-col gap-[24px] self-stretch items-start w-full'>
                            {/* First Name */}
                            <FormField
                                control={form.control}
                                name='firstName'
                                render={({ field }) => (
                                    <AuthFormItem
                                        label='First Name'
                                        placeholder="What's your first name?"
                                        type='text'
                                        {...field}
                                    />
                                )}
                            />

                            {/* Last Name */}
                            <FormField
                                control={form.control}
                                name='lastName'
                                render={({ field }) => (
                                    <AuthFormItem
                                        label='Last Name'
                                        placeholder="What's your last name?"
                                        type='text'
                                        {...field}
                                    />
                                )}
                            />

                            {/* Email */}
                            <FormField
                                control={form.control}
                                name='email'
                                render={({ field }) => (
                                    <AuthFormItem
                                        label='Email Address'
                                        placeholder='Email address'
                                        type='email'
                                        {...field}
                                    />
                                )}
                            />

                            {/* Phone Number */}
                            <FormField
                                control={form.control}
                                name='phone'
                                render={({ field }) => (
                                    <AuthFormItem
                                        label='Phone Number'
                                        placeholder='mobile number'
                                        type='number'
                                        {...field}
                                    />
                                )}
                            />

                            {/* Password */}
                            <FormField
                                control={form.control}
                                name='password'
                                render={({ field }) => (
                                    <div className='relative w-full'>
                                        <KeyRound className='absolute top-8 left-3 w-4 h-4 text-grey-500' />
                                        <AuthFormItem
                                            label='Password'
                                            placeholder='Enter password'
                                            type='password'
                                            {...field}
                                            className='pl-9'
                                        />
                                    </div>
                                )}
                            />

                            {/* Confirm Password */}
                            <FormField
                                control={form.control}
                                name='confirmPassword'
                                render={({ field }) => (
                                    <div className='relative w-full'>
                                        <KeyRound className='absolute top-8 left-3 w-4 h-4 text-grey-500' />
                                        <AuthFormItem
                                            label='Confirm Password'
                                            placeholder='Confirm password'
                                            type='password'
                                            {...field}
                                            className='pl-9'
                                        />
                                    </div>
                                )}
                            />

                            <Button
                                type='submit'
                                className='flex bg-[#4648FF] hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-[44px] rounded-md'
                                disabled={!form.formState.isValid}>
                                Sign Up
                            </Button>
                        </form>
                    </Form>
                    <div className='flex p-3 justify-between items-start self-stretch rounded-xl bg-[#0055FF0D]'>
                        <p className='text-[#000000B2] text-md leading-[19.2px] font-gilroy-medium'>
                            Already an account?
                        </p>
                        <p className='inline-flex justify-center text-[#2563EB] items-center'>
                            <a
                                href='/auth/signin'
                                className='underline  text-md leading-[19.2px] tracking-[-0.32px] font-gilroy-medium'>
                                Log in
                            </a>
                            <ArrowRight className='w-4 h-4 ml-1' />
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
