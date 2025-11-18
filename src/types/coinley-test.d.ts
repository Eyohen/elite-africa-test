declare module 'coinley-test' {
    import { FC } from 'react';

    export interface CoinleyPaymentConfig {
        amount: number;
        customerEmail: string;
        merchantName: string;
        callbackUrl?: string;
        merchantWalletAddresses?: Record<string, any>;
        metadata?: Record<string, any>;
    }

    export interface EnhancedSimpleCoinleyPaymentProps {
        apiKey: string;
        apiSecret: string;
        apiUrl: string;
        config: CoinleyPaymentConfig;
        onSuccess?: (paymentId: string, transactionHash: string, paymentDetails: any) => void;
        onError?: (error: string) => void;
        onClose?: () => void;
        isOpen: boolean;
        theme?: 'light' | 'dark';
    }

    export const EnhancedSimpleCoinleyPayment: FC<EnhancedSimpleCoinleyPaymentProps>;
}

declare module 'coinley-test/dist/style.css' {
    const content: any;
    export default content;
}
