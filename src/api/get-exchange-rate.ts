import { env } from '@/config/env';
import type { GetExchangeRateResponse } from '@/types/payment';

export async function getExchangeRate(): Promise<
    GetExchangeRateResponse['data']
> {
    const res = await fetch(`${env.apiBaseUrl}/payments/rate`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: GetExchangeRateResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(json?.message ?? 'Failed to fetch exchange rate');
    }

    return json.data;
}
