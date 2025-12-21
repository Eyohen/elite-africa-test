import BillInput from '@/components/Input';
import PaySection from '@/components/pay';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useCoinley } from '@/contexts/coinleyContext';
import { useBillingItems } from '@/contexts/itemContext';
import { cn } from '@/lib/utils';
import { useValidateCustomer } from '@/queries/validate-customer';
import {
    Category,
    type BillingItemV2,
    type PayBillDataV2,
} from '@/types/billingitem';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { BettingSchema, type BettingForm } from './betting.schema';
import { Currency } from '@/types';
import { LoaderTree } from '@/components/icons/loader';
import { minimumAmount } from './betting.constant';

interface BettingProps {
    handleBillPayment: (data: PayBillDataV2) => void;
    setBiller: (biller: { provider: string; package: string }) => void;
}
export default function BettingSection({
    handleBillPayment,
    setBiller,
}: BettingProps) {
    const [items, setItems] = useState<BillingItemV2[]>([]);
    const billingItems = useBillingItems();
    const { isSuccess: isPaymentSuccessful } = useCoinley();

    const {
        mutate: validateCustomer,
        isPending,
        isError,
        isSuccess,
        data,
        error,
        isIdle,
        reset,
    } = useValidateCustomer();

    const form = useForm<BettingForm>({
        resolver: zodResolver(BettingSchema),
        defaultValues: {
            userId: '',
            provider: '',
            amount: 0.0,
            coin: 'USDT',
            currency: Currency.NGN,
            convertedAmount: 0,
        },
    });

    useEffect(() => {
        if (isPaymentSuccessful) {
            form.reset();
            reset(); //query reset
        }
    }, [isPaymentSuccessful, form, setBiller]);

    useEffect(() => {
        if (isError) {
            form.setError('userId', {
                message: error?.message ?? 'Validation failed',
            });
        }
    }, [isError, error, form]);

    // set betting items
    useEffect(() => {
        if (billingItems.length === 0) return;
        const items = billingItems.filter(
            (i) => i.category === Category.GAMING && i.amountType === 0
        );
        setItems(items);
    }, []);

    const provider = form.watch('provider');
    useEffect(() => {
        if (provider) {
            setBiller({ provider, package: '' });
        }
    }, [provider, setBiller]);

    const onSubmit = (data: BettingForm) => {
        const item = items.find((item) => item.name === data.provider);
        if (!item) {
            console.log('item not found');
            toast.error('An error occurred. Please try again later.');
            return;
        }

        if (isIdle || !isSuccess) {
            form.clearErrors('userId');
            validateCustomer({
                customerId: data.userId,
                paymentCode: item.paymentCode,
                provider: item.provider.name,
            });
            return;
        }

        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        handleBillPayment({
            customerId: data.userId,
            internalCode: item.internalCode,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            provider: item.provider.name,
            billingItemId: item.id,
            category: Category.GAMING,
        });
    };

    return (
        <div className='flex flex-col gap-4'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className='flex flex-col gap-6 self-stretch billingItems-start w-full'
                >
                    {/* Provider Selection */}
                    <FormField
                        control={form.control}
                        name='provider'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Select service provider
                                </FormLabel>
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <FormControl>
                                        <SelectTrigger className='border-gray-200 focus:border-blue-500 focus:ring-blue-500 w-full h-12! cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 rounded-lg!'>
                                            <SelectValue placeholder='Select service provider...' />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className='border-0'>
                                        {items.map((i) => (
                                            <SelectItem
                                                key={i.name}
                                                value={i.name}
                                                className={cn(
                                                    field.value === i.name &&
                                                        'bg-blue-100! opacity-50'
                                                )}
                                            >
                                                <div className='flex billingItems-center space-x-3 w-full'>
                                                    {/* <span>
                            <Image
                              alt={`${p.providerName} logo`}
                              src={""}
                              height={25}
                              width={25}
                            />
                          </span> */}
                                                    <span>{i.name}</span>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* User ID */}
                    <FormField
                        control={form.control}
                        name='userId'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    User ID
                                </FormLabel>
                                <FormControl>
                                    <div className='relative'>
                                        <BillInput
                                            type='number'
                                            placeholder="What's your user ID?"
                                            {...field}
                                            disabled={!form.watch('provider')}
                                            onChange={(e) => {
                                                field.onChange(e);
                                                reset();
                                            }}
                                        />
                                    </div>
                                </FormControl>
                                {isSuccess && (
                                    <span className='text-blue-700 flex gap-1 text-[13px] billingItems-center'>
                                        <Check className='w-4 h-4' />
                                        {data.FullName}
                                    </span>
                                )}
                                {isPending && (
                                    <span className='text-red-500 flex gap-2 text-xs'>
                                        <LoaderTree className='animate-spin' />{' '}
                                        Validating...
                                    </span>
                                )}
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <PaySection
                        disable={isPending || isError}
                        text='payment'
                        minAmountNotice={`$${minimumAmount}`}
                        category={Category.GAMING}
                    />
                </form>
            </Form>
        </div>
    );
}
