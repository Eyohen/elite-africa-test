import { env } from '@/config/env';

export const minimumAmount =
    env.appEnv === 'test' || env.appEnv === 'staging' ? 0.007 : 0.5;
