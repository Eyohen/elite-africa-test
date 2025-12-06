import { getExchangeRate } from '@/api/get-exchange-rate';
import { useQuery } from '@tanstack/react-query';

export function useGetExchangeRate() {
    return useQuery({
        queryKey: ['get-exchange-rate'],
        queryFn: getExchangeRate,
        staleTime: 2 * 60 * 60 * 1000, // 2 hours
        refetchOnWindowFocus: true,
        retry: true,
    });
}
