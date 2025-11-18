import NetworkPhoneNumber from '@/components/NetworkPhoneNumber';
import PaySection from '@/components/Pay';
import { Form } from '@/components/ui/form';
import { useCoinley } from '@/contexts/coinleyContext';
import { useBillingItems } from '@/contexts/itemContext';
import { Category, type PayBillDataV2 } from '@/types/billingitem';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AirtimeFormSchema, type AirtimeForm } from './airtime.schema';
import { Coin, Currency, NetworkProvider } from '@/types';

interface AirtimeTabProps {
    setBiller: (biller: { provider: string; package: string }) => void;
    handleBillPayment: (data: PayBillDataV2) => void;
}

export default function AirtimeTab({
    setBiller,
    handleBillPayment,
}: AirtimeTabProps) {
    const { isSuccess } = useCoinley();

    const form = useForm<AirtimeForm>({
        resolver: zodResolver(AirtimeFormSchema),
        defaultValues: {
            phone: '',
            network: NetworkProvider.MTN,
            amount: 0,
            coin: Coin.USDT,
            currency: Currency.USDT, // Changed to USDT for SDK
            convertedAmount: 0,
        },
    });

    const network = form.watch('network');
    useEffect(() => {
        if (network) {
            setBiller({ provider: network.toUpperCase(), package: '' });
        }
    }, [network, setBiller]);

    useEffect(() => {
        if (isSuccess) {
            form.reset();
        }
    }, [isSuccess, form, setBiller]);

    const items = useBillingItems();

    const onSubmit = (data: AirtimeForm) => {
        console.log('Form submitted with data:', data);
        console.log('Available billing items:', items);

        const item = items.find(
            (item) =>
                item.category === Category.AIRTIME &&
                (item.amountType === 0 || Number(item.amount) === 0) &&
                item.biller.name.toLowerCase().includes(data.network)
        );

        console.log('Found item:', item);

        if (!item) {
            console.error('Item not found for network:', data.network);
            toast.error('Payment failed. Please try again later.');
            throw new Error('Item not found');
        }
        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            console.error('convertedAmount is zero or negative:', data.convertedAmount);
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        console.log('Calling handleBillPayment with:', {
            customerId: data.phone,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            internalCode: item.internalCode,
            provider: item.provider.name,
            billingItemId: item.id,
            category: Category.AIRTIME,
        });

        handleBillPayment({
            customerId: data.phone,
            amount:
                data.currency === Currency.USDT
                    ? data.amount
                    : data.convertedAmount,
            internalCode: item.internalCode,
            provider: item.provider.name,
            billingItemId: item.id,
            category: Category.AIRTIME,
        });
    };

    return (
        <div className='flex flex-col gap-4'>
            <Form {...form}>
                <form
                    onSubmit={(e) => {
                        console.log('Form submit event triggered');
                        console.log('Form is valid:', form.formState.isValid);
                        console.log('Form errors:', form.formState.errors);
                        form.handleSubmit(onSubmit)(e);
                    }}
                    className='flex flex-col gap-6 self-stretch items-start w-full'>
                    <NetworkPhoneNumber form={form} />

                    <PaySection
                        disable={!form.formState.isValid}
                        text='airtime'
                    />
                </form>
            </Form>
        </div>
    );
}
