import React, { createContext, useContext, useState } from 'react';

// 1. Define the Interface
interface CoinleyContextType {
    loading: boolean;
    setLoading: (loading: boolean) => void;
    error: string;
    setError: (error: string) => void;
    isSuccess: boolean;
    setIsSuccess: (isSuccess: boolean) => void;
}
const CoinleyContext = createContext<CoinleyContextType | undefined>(undefined);

export function CoinleyProvider({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState(false);
    return (
        <CoinleyContext.Provider
            value={{
                loading,
                setLoading,
                error,
                setError,
                isSuccess,
                setIsSuccess,
            }}
        >
            {children}
        </CoinleyContext.Provider>
    );
}

export function useCoinley() {
    const ctx = useContext(CoinleyContext);
    if (!ctx) throw new Error('useCoinley must be used within CoinleyProvider');
    return ctx;
}
