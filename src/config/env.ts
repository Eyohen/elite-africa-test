type Environment = 'development' | 'production' | 'test';

export const env = {
    environment: (import.meta.env.VITE_APP_ENV as Environment) || 'development',

    // CLIENT SIDE ENVS (Vite uses VITE_ prefix)
    interswitchInlineUrl: import.meta.env.VITE_INTERSWITCH_CHECKOUT_URL ?? '',
    interswitchMerchantCode:
        import.meta.env.VITE_INTERSWITCH_MERCHANT_CODE ?? '',
    interswitchPayItemId: import.meta.env.VITE_INTERSWITCH_PAY_ITEM_ID ?? '',
    apiBaseUrl: `${import.meta.env.VITE_API_BASE_URL ?? ''}/v1`,
    apiBaseUrlV2: `${import.meta.env.VITE_API_BASE_URL ?? ''}/v2`,
    appEnv: import.meta.env.VITE_APP_ENV ?? 'development',
};

export type Env = typeof env;
