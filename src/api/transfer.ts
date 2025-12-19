import { URL } from '@/url';

import type {
    InitiateTransferPayload,
    TransferPaymentPayload,
    TransferNairaResponse,
    CreatePaymentResponse,
} from '@/types/payment';

export async function transferPayment(
    data: TransferPaymentPayload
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

export async function initiateTransfer(
    data: InitiateTransferPayload
): Promise<CreatePaymentResponse['data']> {
    const res = await fetch(`${URL}/api/v1/payments/transfer/initiate`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let json: CreatePaymentResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to create transfer ${res.statusText}`);
    }

    return json.data;
}
