import { useEffect, useState } from 'react';
import { useCoinley } from '../../contexts/coinleyContext';
import { Card, CardContent } from '@/components/ui/card';
import BuyTabs from './components/BuyTabs';
import BillPaymentDialogV2 from '@/components/modal/BillPaymentDialogV2';
import { EnhancedSimpleCoinleyPayment, PaymentAPI } from 'coinley-test';
import 'coinley-test/dist/style.css';
import { useCreateCoinleyPayment } from '@/queries/create-payment';
import { useVerifyCoinleyPayment } from '@/queries/verify-payment';
import type { CoinleyVerifyPaymentResponse } from '@/types/coinley';
import { env } from '@/config/env';
import type { CoinleyModalSuccessData } from '@/types/payment';

export default function Home() {
    console.log(
        '🏠 Home component rendered - NEW VERSION WITH WALLET FETCH LOGGING'
    );
    const [biller, setBiller] = useState({ provider: '', package: '' });
    const [lastProvider, setLastProvider] = useState('');
    const [activeCategory, setActiveCategory] = useState('airtime');
    const [isOpen, setOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentData, setPaymentData] = useState<any>(null);
    const [successData, setSuccessData] = useState<
        CoinleyVerifyPaymentResponse['data'] | null
    >(null);
    const [merchantWallets, setMerchantWallets] = useState<
        Record<string, string>
    >({});
    const [paymentObj, setPaymentObj] = useState<any>(null); // backend payment object
    const { mutateAsync: createPayment } = useCreateCoinleyPayment();
    const { mutateAsync: verifyPayment } = useVerifyCoinleyPayment();
    const {
        loading,
        error,
        isSuccess,
        setError,
        setIsSuccess,
        setData,
        setLoading,
    } = useCoinley();

    // Elite Africa public key for API authentication
    const MERCHANT_PUBLIC_KEY = 'pk_6ed51328523d9bc9d8f69e73271342bd';
    const API_URL =
        import.meta.env.VITE_COINLEY_API_URL ||
        'https://talented-mercy-production.up.railway.app';

    // Fetch merchant wallet configuration on component mount
    useEffect(() => {
        const fetchMerchantConfig = async () => {
            try {
                console.log('🔄 Fetching merchant wallets...');
                console.log('Using credentials:', {
                    apiUrl: API_URL,
                    publicKey: MERCHANT_PUBLIC_KEY,
                });

                // Create PaymentAPI instance with public key (no secret needed)
                const paymentAPI = new PaymentAPI(API_URL, MERCHANT_PUBLIC_KEY);

                // Use the PaymentAPI to fetch merchant wallets
                const walletsResponse = await paymentAPI.api.get(
                    '/api/merchants/wallets'
                );
                console.log('📦 Raw wallets response:', walletsResponse);
                console.log('📦 Response data:', walletsResponse.data);

                if (walletsResponse.data && walletsResponse.data.wallets) {
                    console.log(
                        '📦 Wallets array:',
                        walletsResponse.data.wallets
                    );
                    // Transform the wallet data from backend format to simple key-value pairs
                    const walletMap: Record<string, string> = {};
                    walletsResponse.data.wallets.forEach((wallet: any) => {
                        console.log('Processing wallet:', wallet);
                        if (
                            wallet.walletAddress &&
                            wallet.walletAddress.trim() !== ''
                        ) {
                            walletMap[wallet.networkShortName] =
                                wallet.walletAddress;
                        }
                    });

                    setMerchantWallets(walletMap);
                    console.log(
                        '✅ Merchant wallets loaded from backend:',
                        walletMap
                    );
                    console.log(
                        '✅ Total wallets configured:',
                        Object.keys(walletMap).length
                    );
                } else {
                    console.warn(
                        '⚠️ No wallets found in response. Setting empty wallets.'
                    );
                    console.warn('Response structure:', {
                        hasData: !!walletsResponse.data,
                        hasWallets: walletsResponse.data?.wallets,
                    });
                    setMerchantWallets({}); // Empty if no wallets configured
                }
            } catch (error) {
                console.error(
                    '❌ Failed to fetch merchant wallet config:',
                    error
                );
                if (error instanceof Error) {
                    console.error('Error message:', error.message);
                    console.error('Error stack:', error.stack);
                }
                setMerchantWallets({}); // Empty on error
            }
        };

        fetchMerchantConfig();
    }, []);

    useEffect(() => {
        if (loading || isSuccess) {
            setOpen(true);
        }

        if (!loading && !isSuccess && !error) {
            setOpen(false);
        }
    }, [loading, isSuccess]);

    const handleBillPayment = async (dataObj: any) => {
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
            setPaymentData(dataObj);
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
                setData(data);
                setLoading(false);
            } else {
                // Don't open the modal in test environment
                setIsPaymentModalOpen(true);
            }
            console.log('Payment modal state set to true');
        } catch (err) {
            console.error('payment creation failed', err);
        }
    };

    const handlePaymentSuccess = async ({
        paymentDetails,
        transactionHash,
    }: CoinleyModalSuccessData) => {
        try {
            console.log('Payment success:', {
                paymentDetails,
                paymentObj,
                transactionHash,
            });
            setLoading(true);

            // TODO: Call your backend API to verify payment and complete bill payment
            // Similar to the verify payment API call in use-coinley-payment.ts
            // For now, we'll set success state
            const data = await verifyPayment({
                paymentId: paymentDetails.id,
                transactionHash: transactionHash,
                customerId: paymentObj.customerId,
                internalCode: paymentObj.internalCode,
                package: paymentObj.pkg,
                reference: paymentObj.reference,
                category: paymentObj.category,
                provider: paymentData.provider,
                userWalletAddress: paymentDetails.senderAddress,
                token: paymentDetails.currency,
                network: paymentDetails.network,
            });
            console.log('bill payment successful', data);
            setSuccessData(data);
            setIsSuccess(true);
            setData(data);
        } catch (err: any) {
            console.error('Payment update error:', err);
            setError(
                'Payment was received, but we had trouble updating your order. Please contact support.'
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
                data={successData ?? ({ providerResponse: {} } as any)}
                service={activeCategory}
                isPending={loading}
                error={error}
                biller={biller}
                network={''}
                token={''}
                provider={lastProvider}
            />

            {/* Coinley Payment SDK Modal */}
            {(() => {
                console.log('Rendering SDK check:', {
                    paymentData,
                    isPaymentModalOpen,
                });

                if (!paymentData) return null;

                // For local development, use a dummy callback URL or undefined since localhost URLs are rejected by backend
                const isLocalhost =
                    window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1';
                const callbackUrl = isLocalhost
                    ? undefined // Don't send callback URL in local development
                    : `${window.location.origin}/api/webhooks/payments/coinley`;

                const sdkConfig = {
                    amount: paymentData.amount,
                    customerEmail: `${paymentData.customerId
                        .replace(/\+/g, '')
                        .replace(/\s/g, '')}@elites.africa`,
                    merchantName: 'Elite Africa',
                    ...(callbackUrl && { callbackUrl }), // Only include callbackUrl if it's defined
                    merchantWalletAddresses: merchantWallets,
                    metadata: {
                        customerId: paymentData.customerId,
                        internalCode: paymentData.internalCode,
                        category: paymentData.category,
                        provider: paymentData.provider,
                        billingItemId: paymentData.billingItemId,
                    },
                };

                console.log('🔧 SDK Config being passed:');
                console.log('  - Amount:', sdkConfig.amount);
                console.log('  - Customer Email:', sdkConfig.customerEmail);
                console.log('  - Merchant Name:', sdkConfig.merchantName);
                console.log(
                    '  - Callback URL:',
                    sdkConfig.callbackUrl ||
                        '(not included - localhost development)'
                );
                console.log(
                    '  - Merchant Wallets Count:',
                    Object.keys(merchantWallets).length
                );
                console.log(
                    '  - Merchant Wallets:',
                    JSON.stringify(merchantWallets, null, 2)
                );
                console.log('  - Metadata:', sdkConfig.metadata);
                console.log('  - Public Key:', MERCHANT_PUBLIC_KEY);
                console.log('  - API URL:', API_URL);
                console.log('  - Is Localhost:', isLocalhost);

                return (
                    <EnhancedSimpleCoinleyPayment
                        publicKey={MERCHANT_PUBLIC_KEY}
                        apiUrl={API_URL}
                        config={sdkConfig}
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
