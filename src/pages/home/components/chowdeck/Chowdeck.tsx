import { useForm } from 'react-hook-form';
import { TransferFormSchema, type TransferForm } from './chowdeck.schema';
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
import { useTransfer, useInitiateTransfer } from '@/queries/transfer';
import { toast } from 'sonner';
import { LoaderTree } from '@/components/icons/loader';
import TransferSuccessfulModal from './components/TransferSuccessfulModal';
import { env } from '@/config/env';
import { Category } from '@/types/billingitem';
import EliteLabel from '@/components/EliteLabel';

const defaultCoinleyModalData = {
    amount: 0,
    metadata: {
        accountNumber: '',
        bankName: '',
        accountName: '',
        bankCode: '',
    },
};

export default function Chowdeck() {
    const [token, setToken] = useState('');
    const [network, setNetwork] = useState('');
    const [isEliteModalOpen, setIsEliteModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [coinleyModalData, setCoinleyModalData] = useState<CoinleyModalProps>(
        defaultCoinleyModalData
    );
    const getBankQueryData = useGetBanks();
    const { mutate: validateAccountNumber, ...validateAccountNumberQueryData } =
        useValidateAccountNumber();
    const [paymentReference, setPaymentReference] = useState('');
    const { mutate: transfer, ...transferQueryData } = useTransfer();
    const { mutateAsync: initiateTransferAsync } = useInitiateTransfer();
    const form = useForm<TransferForm>({
        resolver: zodResolver(TransferFormSchema),
        defaultValues: {
            bank: '100039', // paystack titan code
            accountNumber: '',
            amount: 0,
            coin: Coin.USDT,
            currency: Currency.USDT,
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
                setNetwork('BNB');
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
        senderAddress,
        network,
        currency,
        paymentId,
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
            <div className='flex flex-col bg-white gap-4 rounded-2xl'>
                <Form {...form}>
                    <form
                        onSubmit={(e) => {
                            form.handleSubmit(onSubmit)(e);
                        }}
                        className='flex flex-col gap-6 self-stretch items-start w-full'
                    >
                        <div className='self-stretch flex flex-col justify-start items-start gap-1'>
                            <FormField
                                control={form.control}
                                name='accountNumber'
                                render={({ field }) => (
                                    <FormItem className='w-full col-span-5'>
                                        <EliteLabel className='text-base font-bold text-black!'>
                                            Chowdeck Funding Account Details
                                        </EliteLabel>
                                        <FormControl>
                                            <div className='relative'>
                                                <BillInput
                                                    type='number'
                                                    placeholder="What's your account number?"
                                                    {...field}
                                                    onChange={(e) => {
                                                        field.onChange(e);

                                                        validateAccountNumberQueryData.reset();
                                                    }}
                                                    className='border-0 ring-[0.2px]! ring-[#E5E5E580! rounded-xl'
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
                                                            Validating Account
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
                        </div>
                        <TransferAmount category={Category.TRANSFER} />

                        {/* Payment button */}
                        <div className='flex justify-end items-center gap-3 self-stretch'>
                            <Button
                                type='button'
                                variant='outline'
                                className='border-0 text-primary! cursor-pointer hover:bg-blue-100 hover:text-blue-500 h-11 hidden md:block!'
                            >
                                Cancel
                            </Button>
                            <Button
                                type='submit'
                                className='flex-2 bg-primary! hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-11'
                                disabled={
                                    validateAccountNumberQueryData.isPending ||
                                    transferQueryData.isPending ||
                                    validateAccountNumberQueryData.isError
                                }
                            >
                                Proceed to Pay
                                <ShieldCheck className='w-5 h-5' />
                            </Button>
                        </div>
                    </form>
                </Form>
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
