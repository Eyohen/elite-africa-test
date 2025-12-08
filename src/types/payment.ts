import type { Biller } from './billingitem';

export const PaymentStatus = {
    PENDING: 'PENDING',
    SUCCESS: 'SUCCESS',
    FAILED: 'FAILED',
} as const;
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export type GetExchangeRateResponse = {
    statusCode: number;
    message: string;
    data: {
        price: number;
        lastUpdated: string;
    };
};

export type GetPaymentsByWalletResponse = {
    initialBillingItem: {
        biller: Pick<Biller, 'name'>;
    };
    resolvedBillingItem: {
        biller: Pick<Biller, 'name'>;
    };
    category: string;
    reference: string;
    amount: number;
    status: PaymentStatus;
    createdAt: string;
};

export type GeneratePaymentReceiptPayload = {
    amount: number;
    to: string;
    txId: string;
    package?: string;
    customerName?: string;
    meterNumber?: string;
    units?: string;
    address?: string;
    category: string;
    customerId: string;
    token?: string;
};

export type GeneratePaymentReceiptResponse = {
    data: Record<string, unknown>;
};

export interface CoinleyModalSuccessData {
    paymentId: string;
    transactionHash: string;
    paymentDetails: {
        id: string;
        amount: number;
        totalAmount: number;
        currency: string; // USDT, USDC
        network: string; // 'polygon', 'ethereum', etc
        status: string;
        expiresAt: string;
        paymentMethod: string;
        splitterPaymentId: string;
        contractAddress: string;
        merchantWallet: string;
        coinleyWallet: string;
        merchantPercentage: number;
        coinleyPercentage: number;
        estimatedGas: string;
        chainId: number;
        tokenAddress: string;
        tokenDecimals: number;
        senderAddress?: string;
    };
}
