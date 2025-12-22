import type { Biller, Category } from './billingitem';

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
    type: Category;
    recipientName: string;
    recipientAccountNumber: string;
    recipientBankName: string;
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
    senderAddress: string;
    network: string;
    currency: string;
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

export type GetBanksResponse = {
    statusCode: number;
    message: string;
    data: {
        bankCode: string;
        bankName: string;
    }[];
};

export type ValidateAccountNumberResponse = {
    statusCode: number;
    message: string;
    data: {
        accountName: string;
        accountNumber: string;
        bankCode: string;
        fees: number | null;
    };
};

export type TransferNairaResponse = {
    statusCode: number;
    message: string;
    data: {
        reference: string;
        amount: number;
    };
};

export type ValidateAccountNumberPayload = {
    accountNumber: string;
    bankCode: string;
};

export type TransferPaymentPayload = {
    reference: string;
    walletAddress: string;
    bankCode: string;
    coinleyPaymentId: string;
    network: string;
    token: string;
    transactionHash: string;
};

export type InitiateTransferPayload = {
    amount: number;
    recipientAccountNumber: string;
    recipientName: string;
    recipientBankName: string;
};

export type CreatePaymentResponse = {
    data: {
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
    };
};
