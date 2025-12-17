import CopyIconButton from '@/components/CopyButton';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle2, Loader, X } from 'lucide-react';
import { useMemo } from 'react';
import { getPaymentStatusData } from '../helpers/getPaymentStatus';
interface BaseProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

type TransferSuccessfulModalProps =
    | ({
          status: 'success';
          data: {
              amount: number;
              amountInNaira: number;
              bank: string;
              reference: string;
              accountNumber: string;
              accountName: string;
              network: string;
              token: string;
          };
      } & BaseProps)
    | ({
          status: 'error';
          data: {
              error: string;
          };
      } & BaseProps)
    | ({
          status: 'pending';
          data?: undefined;
      } & BaseProps);

export default function TransferSuccessfulModal({
    open,
    setOpen,
    status,
    data,
}: TransferSuccessfulModalProps) {
    //const { mutate: generateReceipt } = useGenerateReceipt();
    const statusData = useMemo(getPaymentStatusData.bind(null, status), [
        status,
    ]);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
                className='fixed! top-[50%]! left-[50%]! -translate-x-1/2! -translate-y-1/2! flex w-full max-w-[calc(100vw-2rem)] md:w-110 md:max-w-110 p-5 flex-col items-start gap-5 shrink-0 bg-white rounded-3xl border-0 font-gilroy max-h-[90vh] overflow-y-auto'
                showCloseButton={false}
            >
                <div className='w-full flex justify-between items-center self-stretch  py-1.5'>
                    <DialogHeader>
                        <DialogTitle className='text-xl font-medium text-black'>
                            {statusData.title}
                        </DialogTitle>
                    </DialogHeader>
                    <DialogClose asChild>
                        <button className='w-8 h-8 border flex items-center justify-center rounded-full cursor-pointer'>
                            <X className='h-5 w-5 shrink-0' />
                            <span className='sr-only'>Close</span>
                        </button>
                    </DialogClose>
                </div>
                {/* TODO: remove isPending check */}
                {status === 'success' && (
                    <div className='w-full flex flex-col gap-5'>
                        {/* Amount + Download receipt */}
                        <div className='flex flex-col gap-2 relative'>
                            <p className='text-zinc-500 text-xs font-medium'>
                                Amount Sent
                            </p>
                            <p className='text-2xl md:text-4xl font-bold'>
                                ₦{data.amountInNaira}
                            </p>

                            <button
                                className='absolute right-0 top-0 px-2 py-1.5 rounded-lg border border-indigo-600! text-indigo-600! text-[10px] md:text-xs flex items-center gap-1 cursor-pointer whitespace-nowrap'
                                onClick={() => {
                                    // generateReceipt({
                                    //     to: provider,
                                    //     txId: requestReference,
                                    //     package: biller.package,
                                    //     customerName:
                                    //         AdditionalInfo.customerName,
                                    //     units: AdditionalInfo.units,
                                    //     address: AdditionalInfo.customerAddress,
                                    //     category: service,
                                    //     customerId,
                                    //     amount,
                                    //     token: AdditionalInfo.token,
                                    // })
                                }}
                            >
                                <svg
                                    width='14'
                                    height='14'
                                    fill='none'
                                    stroke='currentColor'
                                    strokeWidth='1.5'
                                >
                                    <path d='M7 2v7m0 0l3-3m-3 3L4 6' />
                                    <rect
                                        x='2'
                                        y='10'
                                        width='10'
                                        height='2'
                                        rx='1'
                                    />
                                </svg>
                                Download Receipt
                            </button>
                        </div>

                        {/* Transaction Details (Manually Written, No Loop) */}
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col gap-4'>
                                {/* Status */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Status
                                    </p>
                                    <p
                                        className={`text-md font-gilroy-regular text-${statusData.statusColor}`}
                                    >
                                        {status}
                                    </p>
                                </div>

                                {/* Recipient Name */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Recipient Name
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {data.accountName}
                                    </p>
                                </div>

                                {/* Recipient Bank */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Recipient Bank
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {data.bank}
                                    </p>
                                </div>

                                {/* Transaction ID */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Transaction ID
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-medium'>
                                            {data.reference}
                                        </p>
                                        <CopyIconButton text={data.reference} />
                                    </div>
                                </div>

                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Account Number
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-medium'>
                                            {data.accountNumber}
                                        </p>
                                    </div>
                                </div>

                                {/* Token */}

                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Token
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {data.token}
                                    </p>
                                </div>

                                {/* Network */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Network
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {data.network}
                                    </p>
                                </div>

                                {/* View on blockchain */}
                                <button className='text-blue-600 text-xs underline text-left hidden'>
                                    View transaction on blockchain
                                </button>
                            </div>
                        </div>

                        {/* Share Button */}
                        <button className='h-9 px-4 bg-indigo-600 rounded-lg items-center gap-2 text-zinc-100 text-xs hidden'>
                            Share to friends on
                            <svg width='16' height='16' fill='white'>
                                <circle cx='8' cy='8' r='8' />
                            </svg>
                        </button>
                    </div>
                )}
                {status === 'pending' && (
                    <div className='flex flex-col justify-center items-start w-full min-h-100 gap-2'>
                        <Loader className='w-12 h-12 animate-[spin_3s_linear_infinite] text-blue-500' />
                        <h2 className='font-bold font-gilroy-light text-2xl'>
                            Processing Your Payment...
                        </h2>
                        <p className='opacity-40'>
                            Hi there, please do not close this window, this may
                            take a few seconds.
                        </p>
                    </div>
                )}
                {status === 'error' && (
                    <div className='flex justify-center items-center w-full min-h-100'>
                        <p className='text-red-500 text-center'>{data.error}</p>
                    </div>
                )}

                <div className='border-t-2! border-dashed! border-gray-500 w-full'></div>
                <DialogFooter className='flex flex-row items-center w-full'>
                    <p className='w-full flex flex-row items-center justify-center gap-2'>
                        Thank You For Choosing Elite Africa!
                        <CheckCircle2 className='w-6 h-6 text-green-500' />
                    </p>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
