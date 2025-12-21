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
import { useGetExchangeRate } from '@/queries/get-exchange-rate';
import { useValidateCustomer } from '@/queries/validate-customer';
import {
    Category,
    Providers,
    type BillingItemV2,
    type PayBillDataV2,
} from '@/types/billingitem';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { CableTVSchema, type CableTVForm } from './tv.schema';
import { Currency } from '@/types';
import { convertNairaToUsdt } from '@/helpers/convertNairaToUsdt';
import { addPlatformFee } from '@/helpers/plaftorm-fee';
import { LoaderTree } from '@/components/icons/loader';

interface cableTVProps {
    handleBillPayment: (data: PayBillDataV2) => void;
    setBiller: (biller: { provider: string; package: string }) => void;
}

export default function CableTVSection({
    handleBillPayment,
    setBiller,
}: cableTVProps) {
    const [packages, setPackages] = useState<BillingItemV2[]>([]);
    const [providers, setProviders] = useState<string[]>([]);
    const { data: exchangeRate } = useGetExchangeRate();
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

    const form = useForm<CableTVForm>({
        resolver: zodResolver(CableTVSchema),
        defaultValues: {
            provider: '',
            amount: 0.0,
            package: '',
            coin: 'USDT',
            smartCardNumber: '',
            currency: Currency.USDT,
            convertedAmount: 0,
        },
    });

    useEffect(() => {
        if (isPaymentSuccessful) {
            form.reset();
            reset(); //query reset
        }
    }, [isPaymentSuccessful, form]);

    useEffect(() => {
        if (isError) {
            form.setError('smartCardNumber', {
                message: error?.message ?? 'Validation failed',
            });
        }
    }, [isError, error, form]);

    // set cable tv packages
    useEffect(() => {
        if (billingItems.length === 0) return;
        const items = [
            ...new Set(
                billingItems
                    .filter((i) => i.category === Category.TV)
                    .map((i) => i.biller.name)
            ),
        ];
        setProviders([...items]);
    }, []);

    // set packages
    const provider = form.watch('provider');
    useEffect(() => {
        if (provider) {
            const packages = billingItems.filter(
                (i) =>
                    i.category === Category.TV &&
                    i.biller.name.includes(provider)
            );
            setPackages([...packages]);
        }
    }, [provider]);

    // set amount
    const pkg = form.watch('package');
    useEffect(() => {
        if (pkg) {
            const selectedPackage = packages.find((p) => p.name === pkg);
            const amount = selectedPackage?.amount || 0;
            if (amount) {
                const amountInNaira =
                    selectedPackage?.provider.name === Providers.INTERSWITCH
                        ? Math.round(amount / 100) // convert amount to naira from kobo
                        : amount;
                let amountInUsdt = convertNairaToUsdt(
                    amountInNaira,
                    exchangeRate?.price || 0
                );
                amountInUsdt = addPlatformFee(amountInUsdt, Category.TV);
                form.setValue('amount', amountInUsdt); // convert amount to naira
            }
            setBiller({ provider, package: pkg });
            reset();
        }
    }, [pkg, exchangeRate?.price]);

    const onSubmit = (data: CableTVForm) => {
        const item = packages.find((p) => p.name === data.package);
        if (!item) {
            toast.error('An error occurred. Please try again later.');
            return;
        }
        if (isIdle || !isSuccess) {
            form.clearErrors('smartCardNumber');
            validateCustomer({
                customerId: data.smartCardNumber,
                paymentCode:
                    item.provider.name === Providers.INTERSWITCH
                        ? item.paymentCode
                        : item.biller.billerId,
                provider: item.provider.name,
            });
            return;
        }

        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        handleBillPayment({
            customerId: data.smartCardNumber,
            internalCode: item.internalCode,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            provider: item.provider.name,
            billingItemId: item.id,
            category: Category.TV,
        });
    };

    return (
        <div className='flex flex-col gap-4'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className='flex flex-col gap-4 self-stretch items-start w-full'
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
                                        {providers.map((p) => (
                                            <SelectItem
                                                key={p}
                                                value={p}
                                                className={cn(
                                                    field.value === p &&
                                                        'bg-blue-100! opacity-50'
                                                )}
                                            >
                                                <div className='flex items-center space-x-3 w-full'>
                                                    {/* <span>
                            <Image
                              alt={`${p.providerName} logo`}
                              src={""}
                              height={25}
                              width={25}
                            />
                          </span> */}
                                                    <span>{p}</span>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Package Selection */}
                    <FormField
                        control={form.control}
                        name='package'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Package
                                </FormLabel>
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value}
                                >
                                    <FormControl>
                                        <SelectTrigger className='border-gray-200 focus:border-blue-500 focus:ring-blue-500 w-full h-12! cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 rounded-lg!'>
                                            <SelectValue placeholder='Select a package...' />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className='border-0'>
                                        {packages.map((p) => (
                                            <SelectItem
                                                key={p.name}
                                                value={p.name}
                                                className={cn(
                                                    field.value === p.name &&
                                                        'bg-blue-100! opacity-50'
                                                )}
                                            >
                                                <div className='flex items-center space-x-3 w-full'>
                                                    {/* <span>
                            <Image
                              alt={`${p.providerName} logo`}
                              src={""}
                              height={25}
                              width={25}
                            />
                          </span> */}
                                                    <span>{`${
                                                        p.name
                                                    } (₦${Math.round(
                                                        p.amount / 100
                                                    )})`}</span>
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
                        name='smartCardNumber'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Smart Card Number
                                </FormLabel>
                                <FormControl>
                                    <div className='relative'>
                                        <BillInput
                                            type='number'
                                            placeholder="What's your smart card number?"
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
                        disableInput={true}
                        text='tv subscription'
                        swap={false}
                        category={Category.TV}
                    />
                </form>
            </Form>
        </div>
    );
}
