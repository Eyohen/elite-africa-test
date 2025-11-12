import { VerifyCoinleyPayment } from '@/api/verify-payment';
import { useMutation } from '@tanstack/react-query';

export function useVerifyCoinleyPayment() {
    return useMutation({
        mutationFn: VerifyCoinleyPayment,
    });
}
