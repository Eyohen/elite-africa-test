import { URL } from '@/url';
import type { GetBanksResponse } from '@/types/payment';

export async function getBanks(): Promise<GetBanksResponse['data']> {
    const res = await fetch(`${URL}/api/v1/payments/banks`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: GetBanksResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(json?.message ?? 'Failed to get banks');
    }

    return json.data;
}
