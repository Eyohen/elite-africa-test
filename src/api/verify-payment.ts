import { URL } from '@/url';
import type {
    CoinleyVerifyPaymentRequest,
    CoinleyVerifyPaymentResponse,
} from '@/types/coinley';

export async function VerifyCoinleyPayment(
    createPaymentObject: CoinleyVerifyPaymentRequest
): Promise<CoinleyVerifyPaymentResponse['data']> {
    const res = await fetch(`${URL}/api/v3/coin/payment/verify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(createPaymentObject),
    });
    let json: CoinleyVerifyPaymentResponse;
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
