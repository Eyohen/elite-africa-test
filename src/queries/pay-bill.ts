import { payBill } from '@/api/pay-bill';
import { useMutation } from '@tanstack/react-query';

export function usePayBill() {
    return useMutation({
        mutationFn: payBill,
    });
}
