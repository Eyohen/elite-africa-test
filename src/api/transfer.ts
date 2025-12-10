import { URL } from '@/url';

import type {
    TransferNairaPayload,
    TransferNairaResponse,
} from '@/types/payment';

export async function transferNaira(
    data: TransferNairaPayload
): Promise<TransferNairaResponse['data']> {
    const res = await fetch(`${URL}/api/v1/payments/transfer`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: TransferNairaResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(json?.message ?? 'Naira transfer failed');
    }

    return json.data;
}
