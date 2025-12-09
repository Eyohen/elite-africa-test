import { transferNaira } from '@/api/transfer';
import { useMutation } from '@tanstack/react-query';

export function useTransferNaira() {
    return useMutation({
        mutationFn: transferNaira,
    });
}
