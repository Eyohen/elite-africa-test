import type { CoinleyNetwork, CoinleyToken } from './coinley';

export type BillingItem = {
    id: string;
    service: string;
    providerName: string;
    displayName: string;
    amount: number;
    amountType: number;
    isAmountFixed: boolean;
    providerMeta: {
        providerName: string;
        paymentCode: string;
        consumerIdField: string;
        billerId: string;
        billerCategoryId: string;
    }[];
    active: boolean;
};

export type PayResponse = {
    TransactionRef: string;
    ApprovedAmount: string;
    AdditionalInfo: Record<string, unknown>;
    ResponseCode: string;
    ResponseDescription: string;
    ResponseCodeGrouping: string;
    RechargePIN?: string;
};

export type PayBillResponse = {
    statusCode: number;
    message: string;
    data: {
        customerId: string;
        amount: number;
        requestReference: string;
        paymentCode: string;
        providerResponse: PayResponse;
    };
};

export type PayBillData = {
    customerId: string;
    amount: number;
    requestReference: string;
    paymentCode: string;
    network?: CoinleyNetwork;
    token?: CoinleyToken;
};

export type PayBillDataV2 = {
    customerId: string;
    amount: number;
    internalCode: string;
    billingItemId: string;
    provider: Providers;
    category: Category;
    package?: string;
    network?: CoinleyNetwork;
    token?: CoinleyToken;
};

export const Providers = {
    INTERSWITCH: 'INTERSWITCH',
    VTPASS: 'VTPASS',
} as const;

export type Providers = (typeof Providers)[keyof typeof Providers];

export type BillingProvider = {
    name: Providers;
    id: string;
    baseUrl: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
};

export const Category = {
    AIRTIME: 'AIRTIME',
    DATA: 'DATA',
    TV: 'TV',
    ELECTRICITY: 'ELECTRICITY',
    GAMING: 'GAMING',
    TRANSFER: 'TRANSFER',
} as const;
export type Category = (typeof Category)[keyof typeof Category];

export type Biller = {
    name: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    billerId: string;
};

export type BillingItemV2 = {
    internalCode: string;
    provider: BillingProvider;
    biller: Biller;
    name: string;
    amount: number;
    amountType: number;
    id: string;
    category: Category;
    paymentCode: string;
    image?: string;
};
