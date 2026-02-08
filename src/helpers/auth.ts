import { env } from '@/config/env';
import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: `${env.apiBaseUrl}/api/auth`,
    plugins: [
        inferAdditionalFields({
            user: {
                sourceReferralCode: { type: 'string', required: false },
            },
        }),
    ],
});
