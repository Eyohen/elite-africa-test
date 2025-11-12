import React, { createContext, useContext, useState } from 'react';

// Lightweight stub mirroring original CoinleyContext shape so pages compile.
const CoinleyContext = createContext<any>(null);

export function CoinleyProvider({ children }: { children: React.ReactNode }) {
    const [selectedNetwork, setSelectedNetwork] = useState(null);
    const [selectedToken, setSelectedToken] = useState(null);

    const stub = {
        selectedNetwork,
        selectedToken,
        setSelectedNetwork,
        setSelectedToken,
        pay: (data: any) => console.log('pay', data),
        loading: false,
        error: null,
        isSuccess: false,
        data: null,
    };

    return (
        <CoinleyContext.Provider value={stub}>
            {children}
        </CoinleyContext.Provider>
    );
}

export function useCoinley() {
    const ctx = useContext(CoinleyContext);
    if (!ctx) throw new Error('useCoinley must be used within CoinleyProvider');
    return ctx;
}
