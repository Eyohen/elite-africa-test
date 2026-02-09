import { URL } from '@/url';
import type {
    CoinleyCreatePaymentRequest,
    CoinleyCreatePaymentResponse,
} from '@/types/coinley';

type CreatePaymentResponse = {
    data: CoinleyCreatePaymentResponse;
};
export async function CreateCoinleyPayment(
    createPaymentObject: CoinleyCreatePaymentRequest
): Promise<CoinleyCreatePaymentResponse> {
    const res = await fetch(`${URL}/api/v2/coin/payment/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(createPaymentObject),
    });
    let json: CreatePaymentResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(`Failed to create payment ${res.statusText}`);
    }
    return json.data;
}
