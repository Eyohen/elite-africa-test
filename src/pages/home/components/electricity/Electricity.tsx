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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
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
import { ElectricitySchema, type ElectricityForm } from './electricity.schema';
import { useCoinley } from '@/contexts/coinleyContext';
import { Currency } from '@/types';
import { LoaderTree } from '@/components/icons/loader';
import { minimumAmount } from './electricity.constant';

interface ElectricityProps {
    handleBillPayment: (data: PayBillDataV2) => void;
    setBiller: (biller: { provider: string; package: string }) => void;
}
export default function ElectricitySection({
    handleBillPayment,
    setBiller,
}: ElectricityProps) {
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

    const form = useForm<ElectricityForm>({
        resolver: zodResolver(ElectricitySchema),
        defaultValues: {
            meterNo: '',
            provider: '',
            amount: 0.0,
            package: 'Prepaid',
            coin: 'USDT',
            currency: Currency.NGN,
            convertedAmount: 0,
        },
    });

    useEffect(() => {
        if (isPaymentSuccessful) {
            form.reset();
            reset();
        }
    }, [isPaymentSuccessful, form, setBiller]);

    useEffect(() => {
        if (isError) {
            form.setError('meterNo', {
                message: error?.message ?? 'Validation failed',
            });
        }
    }, [isError, error, form]);
    const pkg = form.watch('package');
    useEffect(() => {
        if (billingItems.length === 0) return;
        const items = billingItems.filter((i) => {
            return i.category === Category.ELECTRICITY;
        });
        setItems(items);
        form.clearErrors();
        reset(); // reset mutation
    }, [pkg]);

    const provider = form.watch('provider');
    useEffect(() => {
        if (provider) {
            setBiller({ provider, package: pkg });
        }
        reset();
    }, [provider, pkg, setBiller, reset]);

    const onSubmit = (data: ElectricityForm) => {
        const item = items.find((item) => item.name === data.provider);
        if (!item) {
            console.log('item not found', data.provider);
            toast.error('An error occurred. Please try again later.');
            return;
        }

        if (isIdle || !isSuccess) {
            form.clearErrors('meterNo');
            validateCustomer({
                customerId: data.meterNo,
                paymentCode: item.biller.billerId,
                type: data.package.toLowerCase(),
                provider: item.provider.name,
            });
            return;
        }

        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        handleBillPayment({
            customerId: data.meterNo,
            internalCode: item.internalCode,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            provider: item.provider.name,
            package: data.package.toLowerCase(),
            billingItemId: item.id,
            category: Category.ELECTRICITY,
        });
    };
    return (
        <div className='flex flex-col gap-4 font-gilroy'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className='flex flex-col gap-6 self-stretch items-start w-full'
                >
                    {/* Package Selection */}
                    <FormField
                        control={form.control}
                        name='package'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Select a Package
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <div className='flex items-start gap-1.5 self-stretch w-full'>
                                            <Label
                                                htmlFor='r1'
                                                className={cn(
                                                    'flex p-3 items-center gap-[7.412px] self-stretch border border-[#E5E5E5] rounded-[11.859px] shadow-right-bottom w-1/2 cursor-pointer bg-white',
                                                    field.value === 'Prepaid' &&
                                                        'border-[#2563EB]! bg-blue-50'
                                                )}
                                            >
                                                <RadioGroupItem
                                                    value='Prepaid'
                                                    id='r1'
                                                    className='data-[state=checked]:bg-blue-500! [&_svg]:fill-white [&_svg]:left-[28%] [&_svg]:-top-1'
                                                />
                                                <span>Prepaid</span>
                                            </Label>
                                            <Label
                                                htmlFor='r2'
                                                className={cn(
                                                    'flex p-3 items-center gap-[7.412px] self-stretch border border-[#E5E5E5] rounded-[11.859px] shadow-right-bottom w-1/2 cursor-pointer bg-white',
                                                    field.value ===
                                                        'Postpaid' &&
                                                        'border-[#2563EB]! bg-blue-50'
                                                )}
                                            >
                                                <RadioGroupItem
                                                    value='Postpaid'
                                                    id='r2'
                                                    className='data-[state=checked]:bg-blue-500! [&_svg]:fill-white [&_svg]:left-[28%] [&_svg]:-top-1'
                                                />
                                                <span>Postpaid</span>
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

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
                                            <SelectValue placeholder='Select provider...' />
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
                                                <div className='flex items-center space-x-3 w-full'>
                                                    <span>
                                                        <img
                                                            alt={`${i.name} logo`}
                                                            src={
                                                                i.image ||
                                                                'logos/ibedc.png'
                                                            }
                                                            height={25}
                                                            width={25}
                                                            onError={(e) => {
                                                                e.currentTarget.src =
                                                                    'logos/ibedc.png';
                                                            }}
                                                        />
                                                    </span>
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

                    {/* Meter Number */}
                    <FormField
                        control={form.control}
                        name='meterNo'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Meter Number
                                </FormLabel>
                                <FormControl>
                                    <div className='relative'>
                                        <BillInput
                                            type='number'
                                            placeholder="What's your meter number?"
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e);
                                                reset();
                                            }}
                                        />
                                    </div>
                                </FormControl>
                                {isSuccess && (
                                    <span className='text-blue-700 flex gap-1 text-[13px] items-center'>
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
                        text='token'
                        minAmountNotice={`₦${minimumAmount}`}
                        category={Category.ELECTRICITY}
                    />
                </form>
            </Form>
        </div>
    );
}
