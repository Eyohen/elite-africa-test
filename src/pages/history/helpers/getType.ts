import { Category } from '@/types/billingitem';
import type { GetPaymentsByWalletResponse } from '@/types/payment';

export const getType = (
    type: Category,
    p?: Pick<
        GetPaymentsByWalletResponse,
        'category' | 'resolvedBillingItem' | 'initialBillingItem'
    >
) => {
    if (type === Category.TRANSFER) {
        return 'TRANSFER';
    } else {
        return `${
            p?.resolvedBillingItem?.biller?.name ||
            p?.initialBillingItem?.biller?.name
        } ${p?.category}`;
    }
};
