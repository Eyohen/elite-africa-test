import type { GeneratePaymentReceiptPayload } from '@/types/payment';
import { URL } from '@/url';

export async function GeneratePaymentReceipt(
    generateReceiptPayload: GeneratePaymentReceiptPayload
) {
    const res = await fetch(`${URL}/api/v1/payments/receipt`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(generateReceiptPayload),
    });

    if (!res.ok) {
        throw new Error(`Failed to generate payment receipt ${res.statusText}`);
    }
    const blob = await res.blob();
    return blob;
}
