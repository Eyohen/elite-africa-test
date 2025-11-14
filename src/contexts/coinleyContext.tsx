import { useCoinleyPayment } from '@/hooks/use-coinley-payment';
import type { CoinleyNetwork, CoinleyToken } from '@/types/coinley';
import React, { createContext, useContext, useState } from 'react';

const CoinleyContext = createContext<any>(null);

export function CoinleyProvider({ children }: { children: React.ReactNode }) {
    const coinley = useCoinleyPayment();
    const [selectedNetwork, setSelectedNetwork] =
        useState<CoinleyNetwork | null>(null);
    const [selectedToken, setSelectedToken] = useState<CoinleyToken | null>(
        null
    );

    return (
        <CoinleyContext.Provider
            value={{
                ...coinley,
                selectedNetwork,
                selectedToken,
                setSelectedNetwork,
                setSelectedToken,
            }}>
            {children}
        </CoinleyContext.Provider>
    );
}

export function useCoinley() {
    const ctx = useContext(CoinleyContext);
    if (!ctx) throw new Error('useCoinley must be used within CoinleyProvider');
    return ctx;
}
