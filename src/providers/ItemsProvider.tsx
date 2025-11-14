import { BillingItemContext } from '@/contexts/itemContext';
import { useGetBillingItems } from '@/queries/get-billing-items';
import type { ReactNode } from 'react';

export function BillingItemProvider({ children }: { children: ReactNode }) {
    const { data: items } = useGetBillingItems();
    return (
        <BillingItemContext.Provider value={items ?? []}>
            {children}
        </BillingItemContext.Provider>
    );
}
