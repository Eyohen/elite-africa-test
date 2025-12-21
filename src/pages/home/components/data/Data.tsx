import NetworkPhoneNumber from '@/components/NetworkPhoneNumber';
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
import { useGetExchangeRate } from '@/queries/get-exchange-rate';
import { Currency, NetworkProvider } from '@/types';
import {
    Category,
    Providers,
    type BillingItemV2,
    type PayBillDataV2,
} from '@/types/billingitem';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { DataFormSchema, type DataForm } from './data.schema';
import { convertNairaToUsdt } from '@/helpers/convertNairaToUsdt';
import { addPlatformFee } from '@/helpers/plaftorm-fee';

interface DataTabProps {
    setBiller: (biller: { provider: string; package: string }) => void;
    handleBillPayment: (data: PayBillDataV2) => void;
}

export default function DataTab({
    setBiller,
    handleBillPayment,
}: DataTabProps) {
    const { data: exchangeRate } = useGetExchangeRate();
    const { isSuccess } = useCoinley();

    const form = useForm<DataForm>({
        resolver: zodResolver(DataFormSchema),
        defaultValues: {
            phone: '',
            network: NetworkProvider.MTN,
            coin: 'USDT',
            amount: 0,
            currency: Currency.USDT,
            convertedAmount: 0,
        },
    });
    const { watch, handleSubmit } = form;
    const billingItems = useBillingItems();
    const [items, setItems] = useState<BillingItemV2[]>([]);
    const network = watch('network');
    const planId = watch('planId');

    useEffect(() => {
        if (planId && items?.length > 0) {
            const plan = items.find((p) => p.id === planId);
            if (!plan) return;
            const amount = plan.amount;
            if (amount) {
                const amountInNaira =
                    plan.provider.name === Providers.INTERSWITCH
                        ? Math.round(amount / 100)
                        : amount; // convert amount to naira from kobo
                let amountInUsdt = convertNairaToUsdt(
                    amountInNaira,
                    exchangeRate?.price || 0
                );
                amountInUsdt = addPlatformFee(amountInUsdt, Category.DATA);
                form.setValue('amount', amountInUsdt); // convert amount to naira
            }

            setBiller({ provider: network.toUpperCase(), package: plan.name });
        }
    }, [planId, items, form, exchangeRate?.price, network, setBiller]);

    useEffect(() => {
        const dataItems = billingItems.filter(
            (i) =>
                i.category === Category.DATA &&
                i.biller.name.toLowerCase().includes(network)
        );
        setItems(dataItems);
    }, [network]);

    useEffect(() => {
        if (isSuccess) {
            form.reset();
        }
    }, [isSuccess, form, setBiller]);

    const onSubmit = (data: DataForm) => {
        const plan = items.find((p) => p.id === data.planId);
        if (!plan) {
            console.log('plan not found', data);
            toast.error('An error occurred. Please try again later.');
            return;
        }

        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        handleBillPayment({
            customerId: data.phone,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            internalCode: plan.internalCode,
            provider: plan.provider.name,
            billingItemId: plan.id,
            category: Category.DATA,
        });
    };

    return (
        <div className='flex flex-col gap-4'>
            <Form {...form}>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className='flex flex-col gap-6 self-stretch items-start w-full'
                >
                    <NetworkPhoneNumber />
                    <FormField
                        control={form.control}
                        name='planId'
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='text-sm font-medium text-gray-700'>
                                    Select your plan
                                </FormLabel>
                                <Select
                                    onValueChange={field.onChange}
                                    value={field.value || ''}
                                >
                                    <FormControl>
                                        <SelectTrigger className='border-gray-200 focus:border-blue-500 focus:ring-blue-500 w-full h-12! cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500 rounded-lg!'>
                                            <SelectValue placeholder='Select plan...' />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className='w-[var(--radix-select-trigger-width)]'>
                                        {items.map((i) => (
                                            <SelectItem
                                                key={i.name}
                                                value={i.id}
                                                className='hover:bg-blue-100!'
                                            >
                                                <div className='flex items-center space-x-3 w-full'>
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

                    <PaySection
                        disable={!form.formState.isValid}
                        disableInput={true}
                        text='data worth'
                        swap={false}
                        category={Category.DATA}
                    />
                </form>
            </Form>
        </div>
    );
}
