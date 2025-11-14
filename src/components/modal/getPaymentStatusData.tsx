export const getPaymentStatusData = ({
    error,
    customerId,
    isPending,
}: {
    error?: string;
    customerId: string | null;
    isPending: boolean;
}) => {
    if (error) {
        return {
            title: 'Transaction Details',
            status: 'Failed',
            statusColor: 'red-500',
        };
    } else if (customerId) {
        return {
            title: 'Transaction Details',
            status: 'Completed',
            statusColor: 'green-500',
        };
    } else if (isPending) {
        return {
            title: 'Processing payment...',
            status: 'Pending',
            statusColor: 'yellow-500',
        };
    }
    return { title: '', status: '', statusColor: 'grey-800' };
};
