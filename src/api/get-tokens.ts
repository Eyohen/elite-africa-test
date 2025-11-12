import { env } from '@/config/env';
import type { CoinleyToken } from '@/types/coinley';

type GetTokenResponse = { tokens: CoinleyToken[] };
export async function getTokens(networkId: string): Promise<CoinleyToken[]> {
    const res = await fetch(
        `${env.apiBaseUrl}/coin/networks/${networkId}/tokens`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );
    let json: GetTokenResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch network tokens ${res.statusText}`);
    }

    return json.tokens;
}
