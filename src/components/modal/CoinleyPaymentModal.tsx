import type { CoinleyModalProps } from '@/types/coinley';
import type { CoinleyModalSuccessData } from '@/types/payment';
// ============================================================
// COINLEY-TEST (Old SDK) - Commented Out
// ============================================================
// import { EnhancedSimpleCoinleyPayment, PaymentAPI } from 'coinley-test';
// import 'coinley-test/dist/style.css';

// ============================================================
// COINLEY-PAY (Production SDK) - Currently Active
// ============================================================
import { RedesignedCoinleyPayment, PaymentAPI } from 'coinley-pay';
import 'coinley-pay/dist/style.css';

import { useCallback, useEffect, useMemo, useState } from 'react';

interface CoinleyPaymentModalProps {
    paymentData: CoinleyModalProps;
    isOpen: boolean;
    setOpen: () => void;
    onSuccess: (data: CoinleyModalSuccessData) => void;
    onError: (error: string) => void;
}

const MERCHANT_PUBLIC_KEY = 'pk_6ed51328523d9bc9d8f69e73271342bd';
const API_URL = 'https://hub.coinley.io';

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

            setMerchantWallets(walletMap);
        } catch (error) {
            console.error('Failed to fetch merchant wallet config:', error);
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

    const sdkConfig = useMemo(() => {
        return {
            amount: paymentData.amount,
            customerEmail: 'falabs@elites.africa',
            merchantName: 'Elite Africa',
            merchantWalletAddresses: merchantWallets,
            metadata: paymentData.metadata,
        };
    }, [merchantWallets, paymentData]);

    return (
        <RedesignedCoinleyPayment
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
