import { CoinleyProvider } from '@/contexts/coinleyContext';
import type { ReactNode } from 'react';
import QueryProvider from './QueryProvider';
import { BillingItemProvider } from './ItemsProvider';
import EliteWagmiProvider from './wagmi';

export default function AppProvider({ children }: { children: ReactNode }) {
    return (
        <EliteWagmiProvider>
            <QueryProvider>
                <CoinleyProvider>
                    <BillingItemProvider>{children}</BillingItemProvider>
                </CoinleyProvider>
            </QueryProvider>
        </EliteWagmiProvider>
    );
}
