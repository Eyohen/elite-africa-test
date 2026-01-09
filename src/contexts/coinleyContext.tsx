import React, { createContext, useContext, useState } from 'react';

// 1. Define the Interface
interface CoinleyContextType {
    loading: boolean;
    setLoading: (loading: boolean) => void;
    error: string;
    setError: (error: string) => void;
    isSuccess: boolean;
    setIsSuccess: (isSuccess: boolean) => void;
    customerName: string;
    setCustomerName: (customerName: string) => void;
}
const CoinleyContext = createContext<CoinleyContextType | undefined>(undefined);

export function CoinleyProvider({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState(false);
    const [customerName, setCustomerName] = useState('');
    return (
        <CoinleyContext.Provider
            value={{
                loading,
                setLoading,
                error,
                setError,
                isSuccess,
                setIsSuccess,
                customerName,
                setCustomerName,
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
