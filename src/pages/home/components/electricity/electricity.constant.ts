import { env } from '@/config/env';

export const minimumAmount =
    env.appEnv === 'test' || env.appEnv === 'staging' ? 200 : 2000;
