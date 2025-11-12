import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

export type BillingItemV2 = any;

const BillingItemContext = createContext<BillingItemV2[]>([]);

export const useBillingItems = () => useContext(BillingItemContext);

export function BillingItemProvider({
    value,
    children,
}: {
    value: BillingItemV2[];
    children: ReactNode;
}) {
    return (
        <BillingItemContext.Provider value={value}>
            {children}
        </BillingItemContext.Provider>
    );
}
