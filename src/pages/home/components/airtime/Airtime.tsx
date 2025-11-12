import NetworkPhoneNumber from '@/components/NetworkPhoneNumber';
import PaySection from '@/components/pay';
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
            currency: Currency.NGN,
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
        const item = items.find(
            (item) =>
                item.category === Category.AIRTIME &&
                (item.amountType === 0 || Number(item.amount) === 0) &&
                item.biller.name.toLowerCase().includes(data.network)
        );

        if (!item) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('Item not found');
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
                    onSubmit={form.handleSubmit(onSubmit)}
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
