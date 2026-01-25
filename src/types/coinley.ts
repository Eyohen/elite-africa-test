import type { Category, Providers } from './billingitem';

export type CoinleyCreatePaymentRequest = {
    amount: number;
    currency?: string;
    network?: string;
    userWalletAddress?: string;
    billingItemId: string;
    customerId: string;
    internalCode: string;
    category: Category;
    customerEmail?: string;
    orderId?: string; // internal order id
    callbackUrl?: string;
};

export type CoinleyCreatePaymentResponse = {
    amount: number;
    currency: string;
    internalCode: string;
    customerId: string;
    id: string;
    reference: string;
    walletAddress: string;
    contractAddress: string;
    coinleyPaymentId?: string;
    phoneNumber?: string;
    email?: string;
    initialBillingItemId: string;
    transactionHash: string;
    status: 'SUCCESS' | 'PENDING' | 'FAILED';
    merchantWallet: string;
    coinleyWallet: string;
    merchantPercentage: number;
    coinleyPercentage: number;
    splitterPaymentId: string;
    category: Category;
};

export type CoinleyVerifyPaymentResponse = {
    success: boolean;
    message: string;
    data: {
        customerId: string;
        amount: number;
        requestReference: string;
        paymentCode: string;
        providerResponse: {
            TransactionRef: string;
            ApprovedAmount: string;
            AdditionalInfo: {
                'Meter Number': string;
                token: string;
                customerAddress: string;
                customerName: string;
                units: string;
                tariff: string | null;
            };
            ResponseCode: string;
            ResponseDescription: string;
            ResponseCodeGrouping: string;
        };
        billingItemId: string;
        status: 'SUCCESS' | 'PENDING' | 'FAILED';
    };
};

export type CoinleyVerifyPaymentRequest = {
    paymentId: string;
    network?: string;
    transactionHash?: string;
    senderAddress?: string;
    customerId: string;
    internalCode: string;
    reference: string; // reference for the payment
    category: Category;
    package?: string; //prepaid or postpaid for electricty
    provider?: Providers;
    userWalletAddress?: string;
    token?: string;
};

export type CoinleyNetwork = {
    id: string;
    name: string;
    shortName: string;
    chainId: string;
    logo: string;
    explorerUrl: string;
    isTestnet: boolean;
};

export type CoinleyToken = {
    id: string;
    name: string;
    symbol: string;
    contractAddress: string;
    decimals: number;
    logo: string;
    isStablecoin: boolean;
};

export type CoinleyModalProps = {
    amount: number;
    email?: string;
    metadata?: Record<string, any>;
};
