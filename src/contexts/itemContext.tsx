import { createContext, useContext } from 'react';

export type BillingItemV2 = any;

export const BillingItemContext = createContext<BillingItemV2[]>([]);

export const useBillingItems = () => useContext(BillingItemContext);
