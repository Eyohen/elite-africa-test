export const getPaymentStatusData = (
    status: 'success' | 'pending' | 'error'
) => {
    switch (status) {
        case 'success':
            return {
                title: 'Transaction successful',
                status: 'Success',
                statusColor: 'green-500',
            };
        case 'pending':
            return {
                title: 'Processing payment...',
                status: 'Pending',
                statusColor: 'yellow-500',
            };
        case 'error':
            return {
                title: 'Transaction failed',
                status: 'Failed',
                statusColor: 'red-500',
            };
        default:
            return {
                title: '',
                status: '',
                statusColor: 'grey-800',
            };
    }
};
