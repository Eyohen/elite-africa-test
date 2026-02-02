import { env } from '@/config/env';
import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: `${env.apiBaseUrl}/api/v1/auth`,
});
