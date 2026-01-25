import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { useCreateCoinleyPayment } from '@/queries/create-payment';
import { useVerifyCoinleyPayment } from '@/queries/verify-payment';
import type {
    CoinleyCreatePaymentResponse,
    CoinleyModalProps,
    CoinleyVerifyPaymentResponse,
} from '@/types/coinley';
import { env } from '@/config/env';
import type { CoinleyModalSuccessData } from '@/types/payment';
import type { PayBillDataV2 } from '@/types/billingitem';
import { useIsMobile } from '@/hooks/use-mobile';
import { useCoinley } from '@/contexts/coinleyContext';

export function useBill() {
    const location = useLocation();
    const [searchParams] = useSearchParams();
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
    const [paymentObj, setPaymentObj] = useState<
        (CoinleyCreatePaymentResponse & { pkg?: string }) | null
    >(null); // backend payment object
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

    // Set active category based on URL: use query param on root route, path on others, default to 'airtime'
    useEffect(() => {
        let category = 'airtime'; // default
        if (location.pathname === '/') {
            const cat = searchParams.get('category');
            if (cat) category = cat;
        } else {
            category = location.pathname.slice(1);
        }
        setActiveCategory(category);
    }, [location.pathname, location.search]);

    useEffect(() => {
        if (loading || isSuccess) {
            setOpen(true);
        }

        if (!loading && !isSuccess && !error) {
            setOpen(false);
        }
    }, [loading, isSuccess, error]);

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
                // auto verify in test mode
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
                // open modal in non-test environments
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

            if (!paymentObj) throw new Error('payment object not set');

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

    return {
        handleBillPayment,
        handlePaymentSuccess,
        handlePaymentError,
        handleCloseModal,
        isMobile,
        setBillModalOpen,
        customerName,
        biller,
        setBiller,
        lastProvider,
        activeCategory,
        setActiveCategory,
        isOpen,
        isPaymentModalOpen,
        successData,
        loading,
        error,
        coinleyPaymentData,
    };
}
