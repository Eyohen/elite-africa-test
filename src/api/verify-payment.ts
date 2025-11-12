import { env } from '@/config/env';
import type {
    CoinleyVerifyPaymentRequest,
    CoinleyVerifyPaymentResponse,
} from '@/types/coinley';

type VerifyPaymentResponse = { data: CoinleyVerifyPaymentResponse };
export async function VerifyCoinleyPayment(
    createPaymentObject: CoinleyVerifyPaymentRequest
): Promise<CoinleyVerifyPaymentResponse> {
    const res = await fetch(`${env.apiBaseUrlV2}/coin/payment/verify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(createPaymentObject),
    });
    let json: VerifyPaymentResponse;
    try {
        json = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error((json as any).message);
    }

    return json.data;
}
