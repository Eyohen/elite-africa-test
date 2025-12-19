import { useForm } from 'react-hook-form';
import { TransferFormSchema, type TransferForm } from './transfer.schema';
import { Coin, Currency } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form';
import TransferAmount from './components/TransferAmount';
import BillInput from '@/components/Input';
import { Button } from '@/components/ui/button';
import { Check, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import CoinleyPaymentModal from '@/components/modal/CoinleyPaymentModal';
import type { CoinleyModalSuccessData } from '@/types/payment';
import type { CoinleyModalProps } from '@/types/coinley';
import { useValidateAccountNumber } from '@/queries/validate-account-number';
import { useGetBanks } from '@/queries/get-banks';
import { useInitiateTransfer, useTransfer } from '@/queries/transfer';
import { toast } from 'sonner';
import { LoaderTree } from '@/components/icons/loader';
import TransferSuccessfulModal from './components/TransferSuccessfulModal';
import { env } from '@/config/env';
import BankSelectBox from './components/BankSelectBox';
import { Category } from '@/types/billingitem';

const defaultCoinleyModalData = {
    amount: 0,
    metadata: {
        accountNumber: '',
        bankName: '',
        accountName: '',
        bankCode: '',
    },
};

export default function TransferPage() {
    const [token, setToken] = useState('');
    const [network, setNetwork] = useState('');
    const [isEliteModalOpen, setIsEliteModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [coinleyModalData, setCoinleyModalData] = useState<CoinleyModalProps>(
        defaultCoinleyModalData
    );
    const [paymentReference, setPaymentReference] = useState('');

    const getBankQueryData = useGetBanks();
    const { mutate: validateAccountNumber, ...validateAccountNumberQueryData } =
        useValidateAccountNumber();
    const { mutate: transfer, ...transferQueryData } = useTransfer();
    const { mutateAsync: initiateTransferAsync } = useInitiateTransfer();
    const form = useForm<TransferForm>({
        resolver: zodResolver(TransferFormSchema),
        defaultValues: {
            bank: '',
            accountNumber: '',
            amount: 0,
            coin: Coin.USDT,
            currency: Currency.USDT, // Changed to USDT for SDK
            convertedAmount: 0,
        },
    });

    const handleEliteModalClose = (open: boolean) => {
        setIsEliteModalOpen(!open);
        setCoinleyModalData(defaultCoinleyModalData);
        form.reset();
        transferQueryData.reset();
        validateAccountNumberQueryData.reset();
    };
    const bankCode = form.watch('bank');
    const bankName = useMemo(() => {
        if (bankCode && getBankQueryData.isSuccess) {
            return getBankQueryData.data.find((b) => b.bankCode === bankCode)
                ?.bankName;
        }
    }, [bankCode, getBankQueryData.isSuccess]);
    const onSubmit = async (data: TransferForm) => {
        if (
            validateAccountNumberQueryData.isIdle ||
            !validateAccountNumberQueryData.isSuccess
        ) {
            validateAccountNumber({
                accountNumber: data.accountNumber,
                bankCode: data.bank,
            });
            return;
        }

        if (data.currency === Currency.NGN && data.convertedAmount <= 0) {
            toast.error('Payment failed. Please try again later.');
            throw new Error('convertedAmount cannot be zero');
        }

        try {
            const res = await initiateTransferAsync({
                amount:
                    data.currency === Currency.USDT
                        ? data.amount
                        : data.convertedAmount,
                recipientAccountNumber: data.accountNumber,
                recipientName: validateAccountNumberQueryData.data!.accountName,
                recipientBankName: bankName!,
            });
            setPaymentReference(res.reference);
            if (env.appEnv === 'test') {
                setToken('USDT');
                setNetwork('ethereum');
                setIsPaymentModalOpen(false);
                setIsEliteModalOpen(true);
                transfer({
                    reference: res.reference,
                    walletAddress: crypto.randomUUID(),
                    bankCode: form.watch('bank'),
                    coinleyPaymentId: crypto.randomUUID(),
                    network: network,
                    token: token,
                    transactionHash: crypto.randomUUID(),
                });
            } else {
                setCoinleyModalData({
                    amount:
                        data.currency === Currency.USDT
                            ? data.amount
                            : data.convertedAmount,
                    metadata: {
                        accountNumber: data.accountNumber,
                        bankName: bankName,
                        bankCode: bankCode,
                        accountName:
                            validateAccountNumberQueryData.data.accountName,
                    },
                });
                setIsPaymentModalOpen(true);
            }
        } catch (err) {
            console.error('Transfer initiation failed', err);
            throw new Error('Transfer initiation failed');
        }
    };
    const handlePaymentSuccess = async ({
        paymentDetails,
        transactionHash,
        currency,
        paymentId,
        senderAddress,
    }: CoinleyModalSuccessData) => {
        console.log('Payment success:', {
            paymentDetails,
            transactionHash,
        });
        setToken(paymentDetails.currency);
        setNetwork(paymentDetails.network);
        setIsPaymentModalOpen(false);
        setIsEliteModalOpen(true);

        transfer({
            bankCode: bankCode,
            reference: paymentReference,
            token: currency,
            network,
            transactionHash,
            walletAddress: senderAddress,
            coinleyPaymentId: paymentId,
        });
    };

    const handlePaymentError = (error: string) => {
        console.error('Payment error:', error);
        setIsPaymentModalOpen(false);
    };

    const handleCloseModal = () => {
        console.log('Payment modal closed');
        setIsPaymentModalOpen(false);
    };

    return (
        <>
            <div className='w-full flex items-center justify-center'>
                <div className='flex flex-col max-w-[500px] bg-white gap-4 p-4 rounded-2xl'>
                    <div>
                        <h1 className='text-md font-gilroy-bold font-bold tracking-[-0.32px]'>
                            Swap
                        </h1>
                        <small className='text-[#0000004D] text-gilroy-regular leading-[110%] text-sm'>
                            Your quickest route from Stablecoins to fiat
                        </small>
                    </div>
                    <Form {...form}>
                        <form
                            onSubmit={(e) => {
                                form.handleSubmit(onSubmit)(e);
                            }}
                            className='flex flex-col gap-6 self-stretch items-start w-full'
                        >
                            <TransferAmount category={Category.TRANSFER} />
                            <div className='self-stretch p-1 rounded-xl  inline-flex flex-col justify-center items-center gap-3'>
                                <div className='self-stretch inline-flex justify-between items-start'>
                                    <div className='justify-start text-black text-xs font-normal'>
                                        Recipient Bank Details
                                    </div>
                                    <div className='justify-start text-black/40 text-[10px] font-normal'>
                                        Transfer Time: ~30secs to 1 Min
                                    </div>
                                </div>

                                <div className='self-stretch flex flex-col justify-start items-start gap-1'>
                                    <FormField
                                        control={form.control}
                                        name='accountNumber'
                                        render={({ field }) => (
                                            <FormItem className='w-full col-span-5'>
                                                <FormControl>
                                                    <div className='relative'>
                                                        <BillInput
                                                            type='number'
                                                            placeholder="What's your account number?"
                                                            {...field}
                                                            onChange={(e) => {
                                                                field.onChange(
                                                                    e
                                                                );

                                                                validateAccountNumberQueryData.reset();
                                                            }}
                                                        />
                                                        <div className='absolute top-4 right-2'>
                                                            {validateAccountNumberQueryData.isSuccess && (
                                                                <span className='text-blue-700 flex gap-0 text-[13px] billingItems-center justify-center items-center'>
                                                                    <Check className='w-4 h-4' />
                                                                    {
                                                                        validateAccountNumberQueryData
                                                                            .data
                                                                            .accountName
                                                                    }
                                                                </span>
                                                            )}

                                                            {validateAccountNumberQueryData.isPending && (
                                                                <span className='text-red-500 flex gap-1 text-xs'>
                                                                    <LoaderTree className='animate-spin' />{' '}
                                                                    Validating
                                                                    Account
                                                                    Number
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                                {validateAccountNumberQueryData.isError && (
                                                    <div className='text-red-500 flex gap-1 text-xs'>
                                                        {
                                                            validateAccountNumberQueryData
                                                                .error.message
                                                        }
                                                    </div>
                                                )}
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name='bank'
                                        render={({ field }) => (
                                            <FormItem className='w-full'>
                                                <FormControl>
                                                    <BankSelectBox
                                                        field={field}
                                                        banks={
                                                            getBankQueryData.isSuccess
                                                                ? getBankQueryData.data
                                                                : []
                                                        }
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                            <div className='flex justify-end items-center gap-3 self-stretch'>
                                <Button
                                    type='submit'
                                    className='flex-2 bg-[#4648FF]! hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-10!'
                                    disabled={
                                        validateAccountNumberQueryData.isPending ||
                                        transferQueryData.isPending ||
                                        validateAccountNumberQueryData.isError
                                    }
                                >
                                    <span className='text-sm leading-[140%]'>
                                        Swap & Send to Bank
                                    </span>
                                    <ShieldCheck />
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </div>

            {isPaymentModalOpen && (
                <CoinleyPaymentModal
                    paymentData={coinleyModalData}
                    isOpen={isPaymentModalOpen}
                    setOpen={handleCloseModal}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                />
            )}

            {!transferQueryData.isIdle && (
                <TransferSuccessfulModal
                    open={isEliteModalOpen}
                    setOpen={handleEliteModalClose}
                    {...(transferQueryData.isSuccess
                        ? {
                              status: 'success' as const,
                              data: {
                                  amount: coinleyModalData.amount,
                                  amountInNaira:
                                      form.watch('currency') === Currency.NGN
                                          ? form.watch('amount')
                                          : form.watch('convertedAmount'),
                                  bank: bankName!,
                                  reference: transferQueryData.data.reference,
                                  accountNumber:
                                      coinleyModalData.metadata!.accountNumber,
                                  accountName:
                                      coinleyModalData.metadata!.accountName,
                                  network,
                                  token,
                              },
                          }
                        : transferQueryData.isError
                        ? {
                              status: 'error' as const,
                              data: { error: transferQueryData.error?.message },
                          }
                        : {
                              status: 'pending' as const,
                          })}
                />
            )}
        </>
    );
}
