import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import type { PayBillResponse } from '@/types/billingitem';
import { Loader2, X } from 'lucide-react';
import { useMemo } from 'react';
import CopyIconButton from '../CopyButton';
import { getPaymentStatusData } from './getPaymentStatusData';
import { CheckMarkIcon } from '../icons/check';

interface BillPaymentDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    service: string;
    data: PayBillResponse['data'];
    isPending: boolean;
    error?: string;
    biller: { provider: string; package: string };
}

export default function BillPaymentDialog({
    open,
    setOpen,
    
    service,
    data: {
        amount,
        customerId,
        requestReference,
        providerResponse: { RechargePIN, AdditionalInfo },
    },
    isPending,
    error,
    biller,
}: BillPaymentDialogProps) {
    const { title, status, statusColor } = useMemo(
        () =>
            getPaymentStatusData({
                error,
                customerId,
                isPending,
            }),
        [error, customerId, isPending]
    );

    const provider = useMemo(() => {
        if (biller.provider) {
            return biller.provider;
        }
    }, [biller.provider]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
                className='flex w-110 p-5 flex-col items-start gap-5 shrink-0 bg-[#F8F8F8] rounded-3xl border-0 font-gilroy'
                showCloseButton={false}>
                <div className='w-full flex justify-between items-center self-stretch  py-1.5'>
                    <DialogHeader>
                        <DialogTitle className='text-xl font-medium text-black'>
                            {title}
                        </DialogTitle>
                    </DialogHeader>
                    <DialogClose asChild>
                        <button className='w-8 h-8 border-1 flex items-center justify-center rounded-full cursor-pointer'>
                            <X className='h-5 w-5 shrink-0' />
                            <span className='sr-only'>Close</span>
                        </button>
                    </DialogClose>
                </div>
                {customerId && (
                    <div className='flex flex-col items-start gap-5 self-stretch'>
                        <section className="flex flex-col p-5 items-center gap6 self-stretch rounded-xl gap-3 bg-[url('/bg-bill-modal.png')] bg-cover bg-center">
                            <span>
                                <CheckMarkIcon />
                            </span>
                            <p className='text-xs font-gilroy-regular leading-3.3 tracking-[-0.12px]'>
                                Your {service} bill has been paid
                            </p>
                            <h2 className='text-center leading-7.5 font-bold text-4xl'>
                                ₦{amount}
                            </h2>
                        </section>
                        <section className='flex flex-col items-start gap-4 self-stretch'>
                            <p className='text-[16px] leading-4.2 font-gilroy-regular font-bold tracking-[-0.48px]'>
                                Transaction Details
                            </p>
                            <div className='flex flex-col items-start gap-6 self-stretch'>
                                {/* Status */}
                                <div className='flex justify-between items-center self-stretch'>
                                    <p className='text-xs font-gilroy-regular text-center leading-[13.2px] text-[#8A8A8A]'>
                                        Status
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <div
                                            className={`w-1.5 h-1.5 rounded-4xl bg-${statusColor}`}></div>
                                        <p
                                            className={`text-xs font-gilroy-regular text-${statusColor}`}>
                                            {status}
                                        </p>
                                    </div>
                                </div>

                                {RechargePIN && (
                                    <>
                                        <div className='flex justify-between items-center self-stretch'>
                                            <p className='text-xs font-gilroy-regular text-center leading-[13.2px] text-[#8A8A8A]'>
                                                Recharge Token
                                            </p>
                                            <div className='flex items-center gap-1'>
                                                <p className='text-sm font-gilroy-regular font-bold'>
                                                    {RechargePIN}
                                                </p>
                                                <CopyIconButton
                                                    text={RechargePIN}
                                                />
                                            </div>
                                        </div>

                                        <div className='flex justify-between items-center self-stretch'>
                                            <p className='text-xs font-gilroy-regular text-center leading-[13.2px] text-[#8A8A8A]'>
                                                Meter No
                                            </p>
                                            <div className='flex items-center gap-1'>
                                                <p className='text-sm font-gilroy-regular font-bold'>
                                                    {
                                                        AdditionalInfo[
                                                            'Meter Number'
                                                        ] as string
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Biller */}
                                <div className='flex justify-between items-center self-stretch'>
                                    <p className='text-xs font-gilroy-regular text-center leading-[13.2px]'>
                                        Provider
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-gilroy-regular font-bold'>
                                            {provider}
                                        </p>
                                    </div>
                                </div>

                                {/* Package */}
                                {biller.package && (
                                    <div className='flex justify-between items-center self-stretch'>
                                        <p className='text-xs font-gilroy-regular text-center leading-[13.2px]'>
                                            Package/Plan
                                        </p>
                                        <div className='flex items-center gap-1'>
                                            <p className='text-sm font-gilroy-regular font-bold'>
                                                {biller.package}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Transaction ID */}
                                <div className='flex justify-between items-center self-stretch'>
                                    <p className='text-xs font-gilroy-regular text-center leading-[13.2px] text-[#8A8A8A]'>
                                        Transaction ID
                                    </p>

                                    <div className='flex items-center gap-1 min-w-0'>
                                        <p className='text-sm font-gilroy-regular font-bold truncate max-w-[150px]'>
                                            {requestReference}
                                        </p>
                                        <CopyIconButton
                                            text={requestReference}
                                        />
                                    </div>
                                </div>

                                {/* Recipient*/}
                                <div className='flex justify-between items-center self-stretch'>
                                    <p className='text-xs font-gilroy-regular text-center leading-[13.2px] text-[#8A8A8A]'>
                                        Recipient address
                                    </p>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-sm font-gilroy-light font-bold'>
                                            {customerId}
                                        </p>
                                    </div>
                                </div>

                                {/* <div className="flex justify-center items-center w-full">
                  <a
                    href="#"
                    className="text-blue-500 text-xs font-medium underline"
                  >
                    View transaction on blockchain
                  </a>
                </div> */}
                            </div>
                        </section>
                    </div>
                )}
                {isPending && (
                    <div className='flex justify-center items-center w-full min-h-100'>
                        <Loader2 className='w-20 h-20 animate-spin text-blue-500' />
                    </div>
                )}
                {error && (
                    <div className='flex justify-center items-center w-full min-h-100'>
                        <p className='text-red-500 text-center'>{error}</p>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
