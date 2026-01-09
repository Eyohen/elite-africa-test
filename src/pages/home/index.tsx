import { useEffect, useState } from 'react';
import { useCoinley } from '../../contexts/coinleyContext';
import { Card, CardContent } from '@/components/ui/card';
import BuyTabs from './components/BuyTabs';
import BillPaymentDialogV2 from '@/components/modal/BillPaymentDialogV2';
import 'coinley-test/dist/style.css';
import { useCreateCoinleyPayment } from '@/queries/create-payment';
import { useVerifyCoinleyPayment } from '@/queries/verify-payment';
import type {
    CoinleyModalProps,
    CoinleyVerifyPaymentResponse,
} from '@/types/coinley';
import { env } from '@/config/env';
import type { CoinleyModalSuccessData } from '@/types/payment';
import CoinleyPaymentModal from '@/components/modal/CoinleyPaymentModal';
import type { PayBillDataV2 } from '@/types/billingitem';
import FundWalletBanner from '@/components/FundWalletBanner';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';

export default function Home() {
    const [biller, setBiller] = useState({ provider: '', package: '' });
    const [lastProvider, setLastProvider] = useState('');
    const [activeCategory, setActiveCategory] = useState('airtime');
    const [isOpen, setOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [coinleyPaymentData, setCoinleyPaymentData] =
        useState<CoinleyModalProps | null>(null);
    const [successData, setSuccessData] = useState<
        CoinleyVerifyPaymentResponse['data'] | null
    >(null);
    const [paymentObj, setPaymentObj] = useState<any>(null); // backend payment object
    const { mutateAsync: createPayment } = useCreateCoinleyPayment();
    const { mutateAsync: verifyPayment } = useVerifyCoinleyPayment();
    const {
        loading,
        error,
        isSuccess,
        setError,
        setIsSuccess,
        setLoading,
        customerName,
        setCustomerName,
    } = useCoinley();

    useEffect(() => {
        if (loading || isSuccess) {
            setOpen(true);
        }

        if (!loading && !isSuccess && !error) {
            setOpen(false);
        }
    }, [loading, isSuccess]);

    const handleBillPayment = async (dataObj: PayBillDataV2) => {
        try {
            // Store payment data and open SDK modal
            console.log('handleBillPayment called with:', dataObj);
            setLastProvider(biller.provider);
            const payment = await createPayment({
                amount: dataObj.amount,
                customerId: dataObj.customerId,
                internalCode: dataObj.internalCode,
                billingItemId: dataObj.billingItemId,
                category: dataObj.category,
            });

            setPaymentObj({ ...payment, pkg: dataObj.package });
            setCoinleyPaymentData({
                amount: dataObj.amount,
                metadata: dataObj,
            });
            if (env.appEnv === 'test') {
                setLoading(true);
                const data = await verifyPayment({
                    paymentId: crypto.randomUUID(),
                    transactionHash: crypto.randomUUID(),
                    customerId: payment.customerId,
                    internalCode: payment.internalCode,
                    package: dataObj.package,
                    reference: payment.reference,
                    category: dataObj.category,
                    provider: dataObj.provider,
                    userWalletAddress: crypto.randomUUID(),
                    token: 'USDT',
                    network: 'polygon',
                });
                setSuccessData(data);
                setIsSuccess(true);
                setLoading(false);
            } else {
                // Don't open the modal in test environment
                setIsPaymentModalOpen(true);
            }
        } catch (err: any) {
            setError(err.message ?? err);
            console.error('payment creation failed', err);
        }
    };

    const handlePaymentSuccess = async ({
        transactionHash,
        senderAddress,
        network,
        currency,
        paymentId,
    }: CoinleyModalSuccessData) => {
        try {
            console.log('Payment success:', {
                paymentObj,
                transactionHash,
                senderAddress,
                paymentId,
                network,
                currency,
            });
            setLoading(true);

            // TODO: Call your backend API to verify payment and complete bill payment
            // Similar to the verify payment API call in use-coinley-payment.ts
            // For now, we'll set success state
            const data = await verifyPayment({
                paymentId: paymentId,
                transactionHash: transactionHash,
                customerId: paymentObj.customerId,
                internalCode: paymentObj.internalCode,
                package: paymentObj.pkg,
                reference: paymentObj.reference,
                category: paymentObj.category,
                provider: coinleyPaymentData?.metadata?.provider,
                userWalletAddress: senderAddress,
                token: currency,
                network: network,
            });
            console.log('bill payment successful', data);
            setSuccessData(data);
            setIsSuccess(true);
        } catch (err: any) {
            console.error('Payment update error:', err);
            setError(
                'Payment was received, but we had trouble processing your bills. Please contact support.'
            );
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
    const isMobile = useIsMobile();
    const setBillModalOpen = (open: boolean) => {
        if (!open) {
            setCustomerName('');
        }
        setOpen(open);
    };
    return (
        <>
            {activeCategory === 'chowdeck' && isMobile && (
                <div className='inline-flex items-end bg-gray-50 relative'>
                    <Button
                        type='button'
                        variant='ghost'
                        className='flex items-center gap-1 p-0 h-auto absolute bottom-1'
                        onClick={() => setActiveCategory('airtime')}
                    >
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='20'
                            height='20'
                            viewBox='0 0 20 20'
                            fill='none'
                        >
                            <path
                                d='M5.625 13.125L2.5 10M2.5 10L5.625 6.875M2.5 10H17.5'
                                stroke='#0F172A'
                                stroke-width='1.5'
                                stroke-linecap='round'
                                stroke-linejoin='round'
                            />
                        </svg>

                        <span className='text-sm font-bold leading-4'>
                            Fund Chowdeck
                        </span>
                    </Button>
                </div>
            )}

            {activeCategory !== 'chowdeck' && (
                <FundWalletBanner
                    handleFundWallet={() => {
                        setActiveCategory('chowdeck');
                    }}
                />
            )}

            <main className='flex flex-col items-center'>
                <Card className='w-full bg-white rounded-2xl shadow-sm border-0 pt-3 py-4'>
                    <CardContent className='px-2 md:px-3! py-0'>
                        <BuyTabs
                            setBiller={setBiller}
                            handleBillPayment={handleBillPayment}
                            setActiveCategory={setActiveCategory}
                            activeCategory={activeCategory}
                        />
                    </CardContent>
                </Card>
            </main>

            <BillPaymentDialogV2
                open={isOpen}
                setOpen={setBillModalOpen}
                data={successData ?? ({ providerResponse: {} } as any)}
                service={activeCategory}
                isPending={loading}
                error={error}
                biller={biller}
                network={''}
                token={''}
                provider={lastProvider}
                customerName={customerName}
            />

            {/* Coinley Payment SDK Modal */}
            {isPaymentModalOpen && (
                <CoinleyPaymentModal
                    paymentData={coinleyPaymentData!}
                    isOpen={isPaymentModalOpen}
                    setOpen={handleCloseModal}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                />
            )}
        </>
    );
}
