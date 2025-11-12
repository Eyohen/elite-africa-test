import { cn } from "@/lib/utils";
import { NetworkProvider } from "@/types";
import { useMemo } from "react";

interface AlertBannerProps {
  network: NetworkProvider;
  className?: string;
}

const getNetworkColor = (network: NetworkProvider) => {
  switch (network) {
    case NetworkProvider.MTN:
      return "text-yellow-600 bg-yellow-200";
    case NetworkProvider.GLO:
      return "text-green-600 bg-green-200";
    case NetworkProvider.AIRTEL:
      return "text-red-600 bg-red-200";
    case NetworkProvider.NINEMOBILE:
      return "text-green-600 bg-green-200";
    default:
      throw new Error(`Unknown network: ${network}`);
  }
};

/**
 *
 * This component will be used in an emergency to provide information to the users
 * @returns
 */
export default function AlertBanner({ network, className }: AlertBannerProps) {
  const color = useMemo(() => getNetworkColor(network), [network]);
  return (
    <div
      className={cn(
        `flex items-start gap-2 rounded-md border p-3`,
        color,
        className
      )}
    >
      {/* Icon */}
      <div className="flex h-4 w-4 items-center justify-center">
        <div className={`h-3 w-3 rounded-full border`} />
      </div>

      {/* Message */}
      <p className={`text-sm font-medium  leading-5`}>
        {network.toUpperCase()} is currently experiencing a temporary issue, so
        services may not be fully seamless. Please check back in a few minutes.
        Thank you for your understanding.
      </p>
    </div>
  );
}
