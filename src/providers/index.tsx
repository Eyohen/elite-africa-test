import { CoinleyProvider } from '@/contexts/coinleyContext';
import type { ReactNode } from 'react';
import QueryProvider from './QueryProvider';
import { BillingItemProvider } from './ItemsProvider';

export default function AppProvider({ children }: { children: ReactNode }) {
    return (
        <QueryProvider>
            <CoinleyProvider>
                <BillingItemProvider>{children}</BillingItemProvider>
            </CoinleyProvider>
        </QueryProvider>
    );
}
