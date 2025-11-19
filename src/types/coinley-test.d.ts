declare module 'coinley-test' {
    import { FC } from 'react';
    import { AxiosInstance } from 'axios';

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

    export class PaymentAPI {
        api: AxiosInstance;
        constructor(apiUrl: string, apiKey: string, apiSecret: string);
    }

    export const EnhancedSimpleCoinleyPayment: FC<EnhancedSimpleCoinleyPaymentProps>;
    export const ThemeProvider: FC<{ children: React.ReactNode }>;
}

declare module 'coinley-test/dist/style.css' {
    const content: any;
    export default content;
}
