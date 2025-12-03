import { GeneratePaymentReceipt } from '@/api/generat-receipt';
import { useMutation } from '@tanstack/react-query';

export function useGenerateReceipt() {
    return useMutation({
        mutationFn: GeneratePaymentReceipt,
        onSuccess: (blob, variables) => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `receipt-${variables.txId}.pdf`;
            link.click();
            window.URL.revokeObjectURL(url);
        },
    });
}
