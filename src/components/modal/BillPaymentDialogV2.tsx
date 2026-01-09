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
import CopyIconButton from '../CopyButton';
import { getPaymentStatusData } from './getPaymentStatusData';
import { useGenerateReceipt } from '@/queries/generate-receipt';
import type { CoinleyVerifyPaymentResponse } from '@/types/coinley';

interface BillPaymentDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    service: string;
    data: CoinleyVerifyPaymentResponse['data'];
    isPending: boolean;
    error?: string;
    biller: { provider: string; package: string };
    network?: string;
    token?: string;
    provider: string;
    customerName?: string;
}

export default function BillPaymentDialogV2({
    open,
    setOpen,
    service,
    data: {
        amount,
        customerId,
        requestReference,
        providerResponse: { AdditionalInfo },
        ...rest
    },
    isPending,
    error,
    biller,
    provider,
    customerName,
}: BillPaymentDialogProps) {
    const { mutate: generateReceipt } = useGenerateReceipt();
    const { title, status, statusColor } = useMemo(
        () =>
            getPaymentStatusData({
                error,
                customerId,
                isPending,
                status: rest.status,
            }),
        [error, customerId, isPending, rest.status]
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
                className='!fixed !top-[50%] !left-[50%] !-translate-x-1/2 !-translate-y-1/2 flex w-full max-w-[calc(100vw-2rem)] md:w-110 md:max-w-110 p-5 flex-col items-start gap-5 shrink-0 bg-white rounded-3xl border-0 font-gilroy max-h-[90vh] overflow-y-auto'
                showCloseButton={false}
            >
                <div className='w-full flex justify-between items-center self-stretch  py-1.5'>
                    <DialogHeader>
                        <DialogTitle className='text-xl font-medium text-black'>
                            {title}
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
                {customerId && !isPending && (
                    <div className='w-full flex flex-col gap-5'>
                        {/* Amount + Download receipt */}
                        <div className='flex flex-col gap-2 relative'>
                            <p className='text-zinc-500 text-xs font-medium'>
                                Amount Paid
                            </p>
                            <p className='text-2xl md:text-4xl font-bold'>
                                ₦{amount}
                            </p>

                            <button
                                className='absolute right-0 top-0 px-2 py-1.5 rounded-lg border border-indigo-600! text-indigo-600! text-[10px] md:text-xs flex items-center gap-1 cursor-pointer whitespace-nowrap'
                                onClick={() =>
                                    generateReceipt({
                                        to: provider,
                                        txId: requestReference,
                                        package: biller.package,
                                        customerName:
                                            AdditionalInfo.customerName ||
                                            customerName,
                                        units: AdditionalInfo.units,
                                        address: AdditionalInfo.customerAddress,
                                        category: service,
                                        customerId,
                                        amount,
                                        token: AdditionalInfo.token,
                                    })
                                }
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

                        {/* Token Box */}
                        {service === 'electricity' && AdditionalInfo?.token && (
                            <div className='p-2 bg-[#F8F8F8]  rounded-lg border border-neutral-200 flex items-center gap-6'>
                                <div className='flex flex-col gap-1 flex-1'>
                                    <p className='text-black/30 text-sm'>
                                        Your Electricity Token
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {AdditionalInfo.token}
                                    </p>
                                </div>

                                <button className='w-9 h-9 flex items-center justify-center rounded-lg border border-neutral-200 bg-white'>
                                    <CopyIconButton
                                        text={AdditionalInfo.token}
                                        className='w-6 h-6'
                                    />
                                </button>
                            </div>
                        )}

                        {/* Transaction Details (Manually Written, No Loop) */}
                        <div className='flex flex-col gap-5'>
                            <div className='flex flex-col gap-4'>
                                {/* Status */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Status
                                    </p>
                                    <p
                                        className={`text-xs font-gilroy-regular text-${statusColor}`}
                                    >
                                        {status}
                                    </p>
                                </div>

                                {/* To */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        To
                                    </p>
                                    <p className='text-sm font-medium'>
                                        {provider}
                                    </p>
                                </div>

                                {/* Transaction ID */}
                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Transaction ID
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-medium'>
                                            {requestReference}
                                        </p>
                                        <CopyIconButton
                                            text={requestReference}
                                        />
                                    </div>
                                </div>

                                <div className='flex justify-between items-center'>
                                    <p className='text-zinc-500 text-[13px]'>
                                        Customer ID
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-medium'>
                                            {customerId}
                                        </p>
                                    </div>
                                </div>

                                {service === 'electricity' &&
                                    AdditionalInfo?.token &&
                                    getElectricityRows({
                                        plan: biller.package,
                                        AdditionalInfo,
                                        customerName,
                                    })}

                                {/* Token */}

                                {/*<div className="flex justify-between items-center">
                  <p className="text-zinc-500 text-[13px]">Token</p>
                  <p className="text-sm font-medium">{token}</p>
                </div>
                */}
                                {/* Network */}
                                {/*<div className="flex justify-between items-center">
                  <p className="text-zinc-500 text-[13px]">Network</p>
                  <p className="text-sm font-medium">{network}</p>
                </div>*/}

                                {/* View on blockchain */}
                                <button className='text-blue-600 text-xs underline text-left hidden'>
                                    View transaction on blockchain
                                </button>
                            </div>
                        </div>

                        {/* Share Button */}
                        <button className='h-9 px-4 bg-indigo-600 rounded-lg flex items-center gap-2 text-zinc-100 text-xs hidden'>
                            Share to friends on
                            <svg width='16' height='16' fill='white'>
                                <circle cx='8' cy='8' r='8' />
                            </svg>
                        </button>
                    </div>
                )}
                {isPending && (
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
                {/* {error && (
          <div className="flex justify-center items-center w-full min-h-100">
            <p className="text-red-500 text-center">{error}</p>
          </div>
        )} */}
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

function getElectricityRows({
    plan,
    AdditionalInfo,
    customerName,
}: {
    plan: string; // package
    AdditionalInfo: CoinleyVerifyPaymentResponse['data']['providerResponse']['AdditionalInfo'];
    customerName?: string;
}) {
    return (
        <>
            {/* Account Type */}
            <div className='flex justify-between items-center'>
                <p className='text-zinc-500 text-[13px]'>Account Type</p>
                <p className='text-sm font-medium'>{plan}</p>
            </div>

            {/* Customer Name */}
            <div className='flex justify-between items-center'>
                <p className='text-zinc-500 text-[13px]'>Customer Name</p>
                <p className='text-sm font-medium'>
                    {AdditionalInfo.customerName ?? customerName}
                </p>
            </div>
            {/* Meter Number */}
            <div className='flex justify-between items-center'>
                <p className='text-zinc-500 text-[13px]'>Meter Number</p>
                <p className='text-sm font-medium'>
                    {AdditionalInfo['Meter Number'] as string}
                </p>
            </div>
            {/* Units */}
            <div className='flex justify-between items-center'>
                <p className='text-zinc-500 text-[13px]'>Units</p>
                <p className='text-sm font-medium'>{AdditionalInfo.units}</p>
            </div>

            {/* Customer Address */}
            <div className='flex justify-between items-start gap-2'>
                <p className='text-zinc-500 text-[13px] shrink-0'>
                    Customer Address
                </p>
                <p className='text-sm font-medium text-right max-w-[60%] break-words'>
                    {AdditionalInfo.customerAddress}
                </p>
            </div>
        </>
    );
}
