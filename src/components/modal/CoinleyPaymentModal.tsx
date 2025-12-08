import type { PayBillDataV2 } from '@/types/billingitem';
import type { CoinleyModalSuccessData } from '@/types/payment';
import { EnhancedSimpleCoinleyPayment, PaymentAPI } from 'coinley-test';
import 'coinley-test/dist/style.css';
import { useEffect, useState } from 'react';

interface CoinleyPaymentModalProps {
    paymentData: PayBillDataV2;
    isOpen: boolean;
    setOpen: () => void;
    onSuccess: (data: CoinleyModalSuccessData) => void;
    onError: (error: string) => void;
}

export default function CoinleyPaymentModal({
    paymentData,
    isOpen,
    setOpen,
    onSuccess,
    onError,
}: CoinleyPaymentModalProps) {
    console.log('paymentData', paymentData);
    const [merchantWallets, setMerchantWallets] = useState<
        Record<string, string>
    >({});
    const MERCHANT_PUBLIC_KEY = 'pk_6ed51328523d9bc9d8f69e73271342bd';
    const API_URL =
        import.meta.env.VITE_COINLEY_API_URL ||
        'https://talented-mercy-production.up.railway.app';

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

    return (
        <EnhancedSimpleCoinleyPayment
            publicKey={MERCHANT_PUBLIC_KEY}
            apiUrl={API_URL}
            config={sdkConfig}
            onSuccess={onSuccess}
            onError={onError}
            onClose={setOpen}
            isOpen={isOpen}
            theme='light'
        />
    );
}
