import { URL } from '@/url';
import type { CoinleyNetwork } from '@/types/coinley';

type GetNetworkResponse = { networks: CoinleyNetwork[] };
export async function getNetworks(): Promise<CoinleyNetwork[]> {
    const res = await fetch(`${URL}/api/v1/coin/networks`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: GetNetworkResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch exchange rate ${res.statusText}`);
    }

    return json.networks;
}
