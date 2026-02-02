type Environment = 'development' | 'production' | 'test';
type EnvVariables = {
    environment: Environment;
    interswitchInlineUrl: string;
    interswitchMerchantCode: string;
    interswitchPayItemId: string;
    apiBaseUrl: string;
    appEnv: string;
    isProdEnv: boolean;
    appUrl: string;
};

const appEnv = import.meta.env.VITE_APP_ENV ?? 'development';
// added this because i don't have access to prod so i can't set the env to prod
const isProdEnv =
    appEnv !== 'test' && appEnv !== 'staging' && appEnv !== 'devevelopment';
export const env: EnvVariables = {
    environment: (import.meta.env.APP_ENV as Environment) || 'development',

    // CLIENT SIDE ENVS
    interswitchInlineUrl: import.meta.env.VITE_INTERSWITCH_CHECKOUT_URL!,
    interswitchMerchantCode: import.meta.env.VITE_INTERSWITCH_MERCHANT_CODE!,
    interswitchPayItemId: import.meta.env.VITE_INTERSWITCH_PAY_ITEM_ID!,
    apiBaseUrl: `${import.meta.env.VITE_URL!}`,
    appEnv,
    isProdEnv,
    appUrl: isProdEnv ? 'https://elites.africa' : import.meta.env.VITE_APP_URL,
};
