import { initiateTransfer, transferPayment } from '@/api/transfer';
import { useMutation } from '@tanstack/react-query';

export function useTransfer() {
    return useMutation({
        mutationFn: transferPayment,
    });
}

export function useInitiateTransfer() {
    return useMutation({
        mutationFn: initiateTransfer,
    });
}
