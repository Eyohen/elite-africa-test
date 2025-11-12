export type Bill = {
    electricity: 'IBEDC';
};

export const NetworkProvider = {
    MTN: 'mtn',
    GLO: 'glo',
    AIRTEL: 'airtel',
    NINEMOBILE: '9mobile',
} as const;

export type NetworkProvider =
    (typeof NetworkProvider)[keyof typeof NetworkProvider];

export const Coin = {
    USDT: 'USDT',
    USDC: 'USDC',
    BUSD: 'BUSD',
} as const;

export type Coin = (typeof Coin)[keyof typeof Coin];

export const Currency = {
    USDT: 'USDT',
    NGN: 'NGN',
} as const;

export type Currency = (typeof Currency)[keyof typeof Currency];
