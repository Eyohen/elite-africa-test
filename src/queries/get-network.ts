import { getNetworks } from '@/api/get-networks';
import { useQuery } from '@tanstack/react-query';

export function useGetNetworks() {
    return useQuery({
        queryKey: ['get-networks'],
        queryFn: getNetworks,
    });
}
