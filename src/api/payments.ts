import { URL } from '@/url';
import type { GetPaymentsByWalletResponse } from '@/types/payment';

export async function getPaymentsByWalletAddress(
    walletAddress: string
): Promise<GetPaymentsByWalletResponse[]> {
    const res = await fetch(
        `${URL}/api/v1/payments/wallet/${walletAddress}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );
    let json: { data: GetPaymentsByWalletResponse[] };
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch payments ${res.statusText}`);
    }
    console.log('json', json);
    return json.data;
}
