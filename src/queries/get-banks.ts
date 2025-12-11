import { getBanks } from '@/api/get-banks';
import { useQuery } from '@tanstack/react-query';

export function useGetBanks() {
    return useQuery({
        queryKey: ['get-banks'],
        queryFn: getBanks,
        retry: true,
        staleTime: Infinity,
    });
}
