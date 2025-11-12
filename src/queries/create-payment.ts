import { CreateCoinleyPayment } from '@/api/create-payment';
import { useMutation } from '@tanstack/react-query';

export function useCreateCoinleyPayment() {
    return useMutation({
        mutationFn: CreateCoinleyPayment,
    });
}
