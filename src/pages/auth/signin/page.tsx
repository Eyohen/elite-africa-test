import { Button } from '@/components/ui/button';
import { Form, FormField } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, KeyRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import AuthFormItem from '../components/AuthFormItem';
import { SigninSchema, type SigninForm } from '../schema/signin.schema';

export default function SigninPage() {
    const form = useForm<SigninForm>({
        resolver: zodResolver(SigninSchema),
        defaultValues: {
            password: '',
            email: '',
        },
    });

    const onSubmit = (data: SigninForm) => {
        console.log('data', data);
    };

    return (
        <div className='flex py-25 px-8 flex-col items-center gap-15 self-stretch grow-1 shrink-0 basis-0 w-full'>
            <div className='flex flex-col items-center gap-8 w-88.25 md:w-100'>
                <div className='flex flex-col items-start md:items-center gap-2 md:gap-3 self-stretch'>
                    <h1 className='text-3xl font-bold font-gilroy-bold leading-9.3 tracking-[-1.28px] w-40.25 md:w-auto'>
                        Sign into Elites Africa
                    </h1>
                    <p className='text-sm md:text-md md:w-77 text-[#00000080] leading-[19.2px] md:text-center font-gilroy-medium'>
                        Sign in to access your Dashboard and continue enjoying
                        our seamless crypto payments.
                    </p>
                </div>
                <div className='flex flex-col items-start gap-3 self-stretch'>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='flex flex-col gap-[24px] self-stretch items-start w-full'>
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

                            <Button
                                type='submit'
                                className='flex bg-[#4648FF] hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-[44px] rounded-md'
                                disabled={!form.formState.isValid}>
                                Continue to sign in
                            </Button>
                        </form>
                    </Form>
                    <div className='flex p-3 justify-between items-start self-stretch rounded-xl bg-[#0055FF0D]'>
                        <p className='text-[#000000B2] text-xs leading-[19.2px] font-gilroy-medium'>
                            Need to keep track of your transactions?
                        </p>
                        <p className='inline-flex justify-center text-[#2563EB] items-center'>
                            <a
                                href='/auth/signup'
                                className='underline  text-sm leading-[19.2px] tracking-[-0.32px] font-gilroy-medium'>
                                Sign up now
                            </a>
                            <ArrowRight className='w-4 h-4 ml-1' />
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
