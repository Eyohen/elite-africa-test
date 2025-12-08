import type { PayBillDataV2 } from '@/types/billingitem';
import type { CoinleyModalSuccessData } from '@/types/payment';
import { EnhancedSimpleCoinleyPayment, PaymentAPI } from 'coinley-test';
import 'coinley-test/dist/style.css';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface CoinleyPaymentModalProps {
    paymentData: PayBillDataV2;
    isOpen: boolean;
    setOpen: () => void;
    onSuccess: (data: CoinleyModalSuccessData) => void;
    onError: (error: string) => void;
}
const MERCHANT_PUBLIC_KEY = 'pk_6ed51328523d9bc9d8f69e73271342bd';
const API_URL =
    import.meta.env.VITE_COINLEY_API_URL ||
    'https://talented-mercy-production.up.railway.app';
export default function CoinleyPaymentModal({
    paymentData,
    isOpen,
    setOpen,
    onSuccess,
    onError,
}: CoinleyPaymentModalProps) {
    const [merchantWallets, setMerchantWallets] = useState<
        Record<string, string>
    >({});

    const fetchMerchantWallets = useCallback(async () => {
        try {
            // Create PaymentAPI instance with public key (no secret needed)
            const paymentAPI = new PaymentAPI(API_URL, MERCHANT_PUBLIC_KEY);

            // Use the PaymentAPI to fetch merchant wallets
            const { data } = await paymentAPI.api.get('/api/merchants/wallets');
            const wallets = data?.wallets ?? [];
            console.log('wallets:', wallets);

            const walletMap: Record<string, string> = {};
            wallets.forEach((wallet: any) => {
                if (
                    wallet.walletAddress &&
                    wallet.walletAddress.trim() !== ''
                ) {
                    walletMap[wallet.networkShortName] = wallet.walletAddress;
                }
            });

            setMerchantWallets({});
        } catch (error) {
            console.error('❌ Failed to fetch merchant wallet config:', error);
            if (error instanceof Error) {
                console.error('Error message:', error.message);
                console.error('Error stack:', error.stack);
            }
            setMerchantWallets({}); // Empty on error
        }
    }, []);

    useEffect(() => {
        fetchMerchantWallets();
    }, [fetchMerchantWallets]);

    // const callbackUrl = useMemo(() => {
    //     const isLocalhost =
    //         window.location.hostname === 'localhost' ||
    //         window.location.hostname === '127.0.0.1';

    //     return isLocalhost
    //         ? undefined
    //         : `${window.location.origin}/api/webhooks/payments/coinley`;
    // }, []);
    const sdkConfig = useMemo(() => {
        const customerEmail = `${paymentData.customerId
            .replace(/\+/g, '')
            .replace(/\s/g, '')}@elites.africa`;
        return {
            amount: paymentData.amount,
            customerEmail,
            merchantName: 'Elite Africa',
            merchantWalletAddresses: merchantWallets,
            metadata: {
                customerId: paymentData.customerId,
                internalCode: paymentData.internalCode,
                category: paymentData.category,
                provider: paymentData.provider,
                billingItemId: paymentData.billingItemId,
            },
        };
    }, [merchantWallets, paymentData]);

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
