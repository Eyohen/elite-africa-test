import { validateAccountNumber } from '@/api/validate-account-number';
import { useMutation } from '@tanstack/react-query';

export function useValidateAccountNumber() {
    return useMutation({
        mutationFn: validateAccountNumber,
    });
}
