import { CoinleyProvider } from '@/contexts/coinleyContext';
import type { ReactNode } from 'react';
import QueryProvider from './QueryProvider';
import { BillingItemProvider } from './ItemsProvider';
import { HelmetProvider } from 'react-helmet-async';

export default function AppProvider({ children }: { children: ReactNode }) {
    return (
        <QueryProvider>
            <CoinleyProvider>
                <BillingItemProvider>
                    <HelmetProvider>{children}</HelmetProvider>
                </BillingItemProvider>
            </CoinleyProvider>
        </QueryProvider>
    );
}
