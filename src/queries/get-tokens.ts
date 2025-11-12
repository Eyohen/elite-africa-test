import { getTokens } from '@/api/get-tokens';
import { useQuery } from '@tanstack/react-query';

export function useGetTokens(networkId: string) {
    return useQuery({
        queryKey: ['get-tokens', networkId],
        queryFn: getTokens.bind(null, networkId),
        enabled: !!networkId,
    });
}
