import CopyIconButton from '@/components/CopyButton';
import BillInput from '@/components/Input';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useGetPaymentsByWalletAddress } from '@/queries/payments';
import { PaymentStatus } from '@/types/payment';
import { EditIcon, Loader2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { getType } from './helpers/getType';
import { Helmet } from 'react-helmet-async';

export default function HistoryPage() {
    const [show, setShowSearch] = useState(true);
    const [walletAddress, setWalletAddress] = useState('');
    const {
        data: payments,
        isSuccess,
        isLoading,
        error,
        refetch,
    } = useGetPaymentsByWalletAddress(walletAddress);
    useEffect(() => {
        if (isSuccess) {
            setShowSearch(false);
        }
    }, [isSuccess, payments]);

    return (
        <>
            <Helmet>
                <title>Transaction History | Elites Africa</title>
                <meta
                    name='description'
                    content='View your Elites Africa transaction history by entering your wallet address. Track bill payments made with stablecoins in one place.'
                />
            </Helmet>
            <div className='w-full flex items-center justify-center'>
                <div className='flex flex-col items-center grow shrink-0 basis-0 self-stretch py-1 px-0'>
                    <div className='flex flex-col w-full md:w-[800px]! gap-10 items-start bg-white'>
                        <div className='flex flex-col gap-8 self-stretch items-start'>
                            <div className='self-stretch justify-start text-black text-2xl font-normal leading-relaxed'>
                                <div>
                                    Showing transactions for
                                    <span className='font-bold pl-1'>
                                        {isSuccess &&
                                            walletAddress &&
                                            `${walletAddress.slice(0, 6)}...
                  ${walletAddress.slice(-5)}`}
                                        {
                                            <EditIcon
                                                className='cursor-pointer inline w-5 h-5 pl-1 text-blue-500'
                                                onClick={() =>
                                                    setShowSearch(true)
                                                }
                                            />
                                        }
                                    </span>
                                </div>
                            </div>

                            {/* Transaction for desktop */}
                            <Table className='rounded-2xl hidden md:block! w-full'>
                                <TableHeader className='border-0 w-full'>
                                    <TableRow className='bg-[#2563EB0D] font-gilroy-regular text-sm color-black leading-5 border-0! w-full'>
                                        <TableHead className='font-bold w-[200px] pl-5'>
                                            Type
                                        </TableHead>
                                        <TableHead className='font-bold w-[200px]'>
                                            Reference
                                        </TableHead>
                                        <TableHead className='font-bold w-[200px]'>
                                            Amount
                                        </TableHead>
                                        <TableHead className='font-bold w-[200px] text-center'>
                                            Status
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody className='border-0'>
                                    {isSuccess &&
                                        payments.map((p, i) => (
                                            <TableRow
                                                className='border border-[#0000000F]'
                                                key={i}
                                            >
                                                <TableCell className='border-0'>
                                                    <div className='flex p-1 gap-3 items-center'>
                                                        <div className='flex flex-col'>
                                                            <span className='font-gilroy-regular leading-5 font-bold'>
                                                                {getType(
                                                                    p.type,
                                                                    p
                                                                )}
                                                            </span>
                                                            <span className='text-xs text-[#00000080] leading-5 font-gilroy-regular'>
                                                                {format(
                                                                    new Date(
                                                                        p.createdAt
                                                                    ),
                                                                    'PPpp'
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className='text-sm text-gray-500'>
                                                    <div className='p-3 pl-0 #8A8A8A font-gilroy-regular'>
                                                        <span className='pr-1'>
                                                            {`${p.reference.slice(
                                                                0,
                                                                6
                                                            )}...${p.reference.slice(
                                                                -5
                                                            )}`}
                                                        </span>
                                                        <CopyIconButton
                                                            text={p.reference}
                                                        />
                                                    </div>
                                                </TableCell>
                                                <TableCell className='text-sm font-gilroy-medium tracking-[-0.045px]'>
                                                    <div className='p-3'>
                                                        {p.amount}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className='p-3 pl-0'>
                                                        {p.status ===
                                                            PaymentStatus.SUCCESS && (
                                                            <span className='px-2 py-1 text-xs rounded-full bg-emerald-50 text-green-700 border border-green-100 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                                Paid
                                                            </span>
                                                        )}
                                                        {p.status ===
                                                            PaymentStatus.PENDING && (
                                                            <span className='px-2 py-1 text-xs rounded-full bg-yellow-50 text-yellow-600 border border-yellow-200 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                                Pending
                                                            </span>
                                                        )}
                                                        {p.status ===
                                                            PaymentStatus.FAILED && (
                                                            <span className='px-2 py-1 text-xs rounded-full bg-red-50 text-red-600 border border-red-200 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                                Failed
                                                            </span>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>
                            </Table>

                            {/* Transactions for mobile */}
                            <div className='w-[358px] flex flex-col items-start gap-4 rounded-4xl bg-white md:hidden!'>
                                {isSuccess &&
                                    payments.map((p) => (
                                        <div
                                            className='flex items-center justify-center border-b-1 border-b-[#0000000F] w-full'
                                            key={p.reference}
                                        >
                                            <div className='flex flex-[2] flex-col p-3 justify-center items-start gap-3 self-stretch border-[#0000000F]'>
                                                <div className='flex items-center gap-2'>
                                                    <div className='flex flex-col justify-center items-start gap-1 p-3'>
                                                        <span className='font-gilroy-regular text-xs leading-5 font-bold'>
                                                            {getType(p.type, p)}
                                                        </span>
                                                        <span className='font-gilroy-regular text-xs text-[#00000080]'>
                                                            {format(
                                                                new Date(
                                                                    p.createdAt
                                                                ),
                                                                'PPpp'
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='flex p-3 flex-col justify-center items-center self-stretch gap-2 flex-[1] border-[#0000000F]'>
                                                {p.status ===
                                                    PaymentStatus.SUCCESS && (
                                                    <span className='px-2 py-1 text-xs rounded-full bg-emerald-50 text-green-700 border border-green-100 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                        Paid
                                                    </span>
                                                )}
                                                {p.status ===
                                                    PaymentStatus.PENDING && (
                                                    <span className='px-2 py-1 text-xs rounded-full bg-yellow-50 text-yellow-600 border border-yellow-200 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                        Pending
                                                    </span>
                                                )}
                                                {p.status ===
                                                    PaymentStatus.FAILED && (
                                                    <span className='px-2 py-1 text-xs rounded-full bg-red-50 text-red-600 border border-red-200 h-[26px] min-w-20 flex justify-center items-center gap-2'>
                                                        Failed
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
                {/* Search Dialog */}
                <Dialog open={show} onOpenChange={setShowSearch}>
                    <DialogContent
                        onInteractOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                        className='!fixed !top-[50%] !left-[50%] !-translate-x-1/2 !-translate-y-1/2 flex w-full max-w-[calc(100vw-2rem)] md:w-110 md:max-w-110 p-5 flex-col items-start gap-5 shrink-0 bg-[#F8F8F8] rounded-3xl border-0 font-gilroy'
                        showCloseButton={false}
                    >
                        <div className='w-full flex justify-between items-center self-stretch  py-1.5'>
                            <DialogHeader>
                                <DialogTitle className='text-xl font-medium text-black'>
                                    Enter your wallet address
                                </DialogTitle>
                            </DialogHeader>
                            <DialogClose asChild>
                                <button className='w-8 h-8 border-1 flex items-center justify-center rounded-full cursor-pointer'>
                                    <X className='h-5 w-5 shrink-0' />
                                    <span className='sr-only'>Close</span>
                                </button>
                            </DialogClose>
                        </div>
                        <div className='flex flex-col gap-4 w-full'>
                            <BillInput
                                placeholder='Enter wallet address'
                                className='w-full'
                                onChange={(e) =>
                                    setWalletAddress(e.target.value)
                                }
                            />
                            {error && (
                                <div className='flex flex-col gap-4 w-full'>
                                    <p className='text-red-500 text-center'>
                                        {error.message}
                                    </p>
                                </div>
                            )}
                            <Button
                                className='text-white bg-blue-500 hover:bg-blue-600 rounded-lg px-4 py-4 font-medium cursor-pointer'
                                disabled={
                                    !walletAddress ||
                                    walletAddress?.length < 10 ||
                                    isLoading
                                }
                                onClick={() => refetch()}
                            >
                                {isLoading && (
                                    <Loader2 className='w-20 h-20 animate-spin' />
                                )}
                                {!isLoading && 'Search'}
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </>
    );
}
