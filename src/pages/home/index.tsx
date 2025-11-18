import { useEffect, useState } from 'react';
import { useCoinley } from '../../contexts/coinleyContext';
import { Card, CardContent } from '@/components/ui/card';
import BuyTabs from './components/BuyTabs';
import BillPaymentDialogV2 from '@/components/modal/BillPaymentDialogV2';
import { EnhancedSimpleCoinleyPayment } from 'coinley-test';
import 'coinley-test/dist/style.css';


export default function Home() {
    const [biller, setBiller] = useState({ provider: '', package: '' });
    const [activeCategory, setActiveCategory] = useState('airtime');
    const [isOpen, setOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentData, setPaymentData] = useState<any>(null);
    const {
        loading,
        error,
        isSuccess,
        data,
        setError,
        setIsSuccess,
        setData,
        setLoading,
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
        // Store payment data and open SDK modal
        console.log('handleBillPayment called with:', dataObj);
        setPaymentData(dataObj);
        setIsPaymentModalOpen(true);
        console.log('Payment modal state set to true');
    };

    const handlePaymentSuccess = async (paymentId: string, transactionHash: string, paymentDetails: any) => {
        try {
            console.log('Payment success:', { paymentId, transactionHash, paymentDetails });
            setLoading(true);

            // TODO: Call your backend API to verify payment and complete bill payment
            // Similar to the verify payment API call in use-coinley-payment.ts
            // For now, we'll set success state
            setIsSuccess(true);
            setData({
                amount: paymentData.amount,
                customerId: paymentData.customerId,
                requestReference: transactionHash,
                providerResponse: {
                    RechargePIN: '',
                    AdditionalInfo: {}
                }
            });
        } catch (err: any) {
            console.error('Payment update error:', err);
            setError('Payment was received, but we had trouble updating your order. Please contact support.');
        } finally {
            setLoading(false);
            setIsPaymentModalOpen(false);
        }
    };

    const handlePaymentError = (error: string) => {
        console.error('Payment error:', error);
        setError(`Payment failed: ${error}`);
        setIsPaymentModalOpen(false);
    };

    const handleCloseModal = () => {
        console.log('Payment modal closed');
        setIsPaymentModalOpen(false);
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
                network={''}
                token={''}
            />

            {/* Coinley Payment SDK Modal */}
            {(() => {
                console.log('Rendering SDK check:', { paymentData, isPaymentModalOpen });
                return paymentData && (
                    <EnhancedSimpleCoinleyPayment
                        apiKey={import.meta.env.VITE_COINLEY_API_KEY}
                        apiSecret={import.meta.env.VITE_COINLEY_API_SECRET}
                        apiUrl={import.meta.env.VITE_COINLEY_API_URL}
                        config={{
                            amount: paymentData.amount,
                            customerEmail: paymentData.customerId,
                            merchantName: 'Elite Africa',
                            callbackUrl: `${window.location.origin}/api/webhooks/payments/coinley`,
                            merchantWalletAddresses: {},
                            metadata: {
                                customerId: paymentData.customerId,
                                internalCode: paymentData.internalCode,
                                category: paymentData.category,
                                provider: paymentData.provider,
                            },
                        }}
                        onSuccess={handlePaymentSuccess}
                        onError={handlePaymentError}
                        onClose={handleCloseModal}
                        isOpen={isPaymentModalOpen}
                        theme='light'
                    />
                );
            })()}
        </>
    );
}
