export const getPaymentStatusData = ({
    //error,
    customerId,
    isPending,
    status,
}: {
    error?: string;
    customerId: string | null;
    isPending: boolean;
    status: 'PENDING' | 'SUCCESS' | 'FAILED';
}) => {
    //   if (error) {
    //     return {
    //       title: "Transaction Details",
    //       status: "Failed",
    //       statusColor: "red-500",
    //     };
    //   }

    if (customerId) {
        return {
            title: 'Transaction Details',
            status:
                status === 'SUCCESS'
                    ? status.charAt(0) + status.slice(1).toLowerCase()
                    : 'Success',
            statusColor: 'green-500',
        };
    } else if (isPending || status === 'PENDING') {
        return {
            title: 'Processing payment...',
            status: 'Pending',
            statusColor: 'yellow-500',
        };
    }
    return { title: '', status: '', statusColor: 'grey-800' };
};
