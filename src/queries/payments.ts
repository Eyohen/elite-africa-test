import { getPaymentsByWalletAddress } from "@/api/payments";
import { useQuery } from "@tanstack/react-query";

export function useGetPaymentsByWalletAddress(walletAddress: string) {
  return useQuery({
    queryKey: ["payments", walletAddress],
    queryFn: getPaymentsByWalletAddress.bind(null, walletAddress),
    enabled: false,
  });
}
