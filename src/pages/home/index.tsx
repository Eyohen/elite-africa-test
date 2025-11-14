import { useEffect, useState } from 'react';
import { useCoinley } from '../../contexts/coinleyContext';
import { Card, CardContent } from '@/components/ui/card';
import BuyTabs from './components/BuyTabs';
import BillPaymentDialogV2 from '@/components/modal/BillPaymentDialogV2';

export default function Home() {
    const [biller, setBiller] = useState({ provider: '', package: '' });
    const [activeCategory, setActiveCategory] = useState('airtime');
    const [isOpen, setOpen] = useState(false);
    const {
        pay,
        selectedNetwork,
        selectedToken,
        loading,
        error,
        isSuccess,
        data,
    } = useCoinley();

    useEffect(() => {
        if (loading || isSuccess) {
            setOpen(true);
        }

        if (!loading && !isSuccess && !error) {
            setOpen(false);
        }
    }, [loading, isSuccess]);

    const handleBillPayment = async (dataObj: any) => {
        if (!selectedNetwork || !selectedToken) {
            alert('Please select a network and token');
            return;
        }
        pay({ ...dataObj, network: selectedNetwork, token: selectedToken });
    };

    return (
        <>
            <main className='flex flex-col items-center'>
                <Card className='w-full max-w-[500px] bg-white rounded-2xl shadow-sm border-0 pt-3'>
                    <CardContent className='px-3 py-0'>
                        <BuyTabs
                            setBiller={setBiller}
                            handleBillPayment={handleBillPayment}
                            setActiveCategory={setActiveCategory}
                        />
                    </CardContent>
                </Card>
            </main>

            <BillPaymentDialogV2
                open={isOpen}
                setOpen={setOpen}
                data={data ?? ({ providerResponse: {} } as any)}
                service={activeCategory}
                isPending={loading}
                error={error}
                biller={biller}
                network={selectedNetwork?.name}
                token={selectedToken?.symbol}
            />
        </>
    );
}
