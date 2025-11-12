import { env } from '@/config/env';
import type { PayBillData, PayBillResponse } from '@/types/billingitem';

export async function payBill(
    data: PayBillData
): Promise<PayBillResponse['data']> {
    const res = await fetch(`${env.apiBaseUrl}/bills/pay`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json',
        },
    });
    let payBillResponse: PayBillResponse;
    try {
        payBillResponse = await res.json();
    } catch {
        throw new Error('Invalid server response');
    }

    if (!res.ok) {
        throw new Error(
            payBillResponse?.message ?? 'Failed to pay customer bill'
        );
    }

    return payBillResponse.data;
}
