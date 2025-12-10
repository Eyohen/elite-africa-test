import { URL } from '@/url';

import type {
    ValidateAccountNumberPayload,
    ValidateAccountNumberResponse,
} from '@/types/payment';

export async function validateAccountNumber(
    data: ValidateAccountNumberPayload
): Promise<ValidateAccountNumberResponse['data']> {
    const res = await fetch(`${URL}/api/v1/payments/banks/validate`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: ValidateAccountNumberResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(json?.message ?? 'Failed to validate account number');
    }

    return json.data;
}
