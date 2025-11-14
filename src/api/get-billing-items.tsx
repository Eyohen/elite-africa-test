import { env } from '@/config/env';
import type { BillingItemV2 } from '@/types/billingitem';

type GetBillingItemsResponse = { data: BillingItemV2[] };
export async function getBillingItems(): Promise<GetBillingItemsResponse> {
    const res = await fetch(`${env.apiBaseUrlV2}/bills/items`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: GetBillingItemsResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch billing items ${res.statusText}`);
    }

    return json;
}
