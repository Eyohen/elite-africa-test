type Environment = 'development' | 'production' | 'test';
type EnvVariables = {
    environment: Environment;
    interswitchInlineUrl: string;
    interswitchMerchantCode: string;
    interswitchPayItemId: string;
    apiBaseUrl: string;
    apiBaseUrlV2: string;
    appEnv: string;
    isProdEnv: boolean;
};

const appEnv = import.meta.env.VITE_APP_ENV ?? 'development';
export const env: EnvVariables = {
    environment: (import.meta.env.APP_ENV as Environment) || 'development',

    // CLIENT SIDE ENVS
    interswitchInlineUrl: import.meta.env.VITE_INTERSWITCH_CHECKOUT_URL!,
    interswitchMerchantCode: import.meta.env.VITE_INTERSWITCH_MERCHANT_CODE!,
    interswitchPayItemId: import.meta.env.VITE_INTERSWITCH_PAY_ITEM_ID!,
    apiBaseUrl: `${import.meta.env.VITE_API_BASE_URL!}/v1`,
    apiBaseUrlV2: `${import.meta.env.VITE_API_BASE_URL!}/v2`,
    appEnv,
    isProdEnv:
        appEnv !== 'test' && appEnv !== 'staging' && appEnv !== 'devevelopment', // added this because i don't have access to prod so i can't set the env to prod
};
