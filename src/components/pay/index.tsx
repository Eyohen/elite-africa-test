import { useCoinley } from '@/contexts/coinleyContext';
import { env } from '@/config/env';
import { useGetExchangeRate } from '@/queries/get-exchange-rate';
import { useGetNetworks } from '@/queries/get-network';
import { useGetTokens } from '@/queries/get-tokens';
import { ArrowUpDown, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormMessage } from '../ui/form';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import ChooseNetworkDialog from '../modal/NetworkModal';
import { Currency } from '@/types';
import { addPlatformFee, applyPlatformFee } from '@/helpers/plaftorm-fee';
import { convertNairaToUsdt } from '@/helpers/convertNairaToUsdt';
import type { Category } from '@/types/billingitem';

interface PaySectionProps {
    disable: boolean;
    text: string;
    category: Category;
    disableInput?: boolean;
    swap?: boolean;
    minAmountNotice?: string;
}

export default function PaySection({
    disable,
    text,
    category,
    disableInput = false,
    swap = true,
    minAmountNotice = '',
}: PaySectionProps) {
    const { watch, control, setValue } = useFormContext();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [convertedAmount, setConvertedAmount] = useState(0);
    const { data: exchangeRate, isSuccess } = useGetExchangeRate();
    const [isSwapped, setIsSwapped] = useState(false);
    const {
        selectedNetwork,
        selectedToken,
        setSelectedNetwork,
        setSelectedToken,
    } = useCoinley();
    const { data: networks } = useGetNetworks();
    const { data: tokens } = useGetTokens(selectedNetwork?.id ?? '');
    const amount = watch('amount');

    // 🔁 Convert both ways depending on swap state
    useEffect(() => {
        if (!exchangeRate || !isSuccess || !amount) {
            setConvertedAmount(0);
            return;
        }

        if (!isSwapped) {
            // 💰 Normal: paying USDT, receiving NGN
            setValue('currency', Currency.USDT);
            const amountInNaira = applyPlatformFee(
                amount,
                exchangeRate.price,
                category,
                2
            );
            setConvertedAmount(Math.round(amountInNaira));
            setValue('convertedAmount', Math.round(amountInNaira), {
                shouldDirty: true,
                shouldValidate: true,
            });
        } else {
            // 💱 Swapped: paying NGN, receiving USDT
            // Convert NGN → USDT, then apply fee
            let amountInUsdt = convertNairaToUsdt(amount, exchangeRate.price);
            amountInUsdt = addPlatformFee(amountInUsdt, category);
            setConvertedAmount(amountInUsdt);
            setValue('currency', Currency.NGN);
            setValue('convertedAmount', amountInUsdt, {
                shouldDirty: true,
                shouldValidate: true,
            });
        }
    }, [amount, isSwapped, exchangeRate, isSuccess]);

    // Update selected token logic (no change)
    useEffect(() => {
        if (selectedToken) {
            setValue('coin', selectedToken.symbol);
            setDialogOpen(false);
        }
    }, [selectedToken, setValue]);

    const handleSwap = () => {
        if (!swap) return;
        setIsSwapped((prev) => !prev);
    };

    const UsdtCurrency = useMemo(
        () => (
            <div className='flex flex-col items-end gap-1'>
                <div className='bg-white flex gap-1 items-center py-1 pr-1.5 pl-1 rounded-[100px] border border-gray-100'>
                    <img
                        src={selectedToken?.logo ?? '/icons/usdt.svg'}
                        alt={selectedToken?.symbol ?? 'usdt'}
                        width={20}
                        height={20}
                    />
                    <span className='font-medium leading-snug text-xs'>
                        {'USDT'}
                    </span>
                    /
                    <img
                        src={selectedToken?.logo ?? '/icons/usdc.svg'}
                        alt={selectedToken?.symbol ?? 'usdt'}
                        width={20}
                        height={20}
                    />
                    <span className='text-xs font-medium leading-snug'>
                        {'USDC'}
                    </span>
                </div>
                {minAmountNotice && (
                    <p className='text-[10px] text-gray-500'>
                        MIN: {minAmountNotice}
                    </p>
                )}
            </div>
        ),
        [selectedToken, watch('coin'), minAmountNotice]
    );

    const NgnCurrency = useMemo(
        () => (
            <div className='bg-white flex gap-1 items-center py-1 pr-1.5 pl-1 rounded-[100px] border border-gray-100'>
                <img
                    src='/icons/nigeria-flag.svg'
                    alt='flag'
                    width={25}
                    height={10}
                    className='object-contain'
                />
                <span className='pl-1 font-medium leading-snug'>NGN</span>
            </div>
        ),
        []
    );

    return (
        <>
            <div className='flex flex-col gap-4 self-stretch items-start'>
                {/* Pay Section */}
                <div className='flex flex-col gap-1'>
                    <div className='flex bg-[#F8F8F8] rounded-tl-[28px] rounded-tr-[28px] rounded-bl-[8px] rounded-br-[8px] px-3 py-4 gap-2 self-stretch relative border-[0.5px] border-solid border-[#E5E5E5] h-[110px]'>
                        {/* The Pay container */}
                        <div className='w-1/2 flex items-start justify-center flex-col gap-2'>
                            <p className='text-xs'>
                                You pay {isSwapped ? 'NGN' : 'USDT'} worth
                            </p>
                            <FormField
                                control={control}
                                name='amount'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl className='flex'>
                                            <div className='flex'>
                                                <span
                                                    id='sizer'
                                                    className='invisible absolute whitespace-pre text-4xl font-bold max-w-full'
                                                >
                                                    {field.value === 0
                                                        ? '0'
                                                        : field.value}
                                                </span>
                                                <Input
                                                    type='text'
                                                    min={100}
                                                    className='outline-0! outline-none! bg-[#F8F8F8]! focus:ring-0 border-none! border-0! focus:outline-0 shadow-none focus:shadow-none focus-visible:ring-0 text-4xl! text-left font-bold p-0 inline-block min-w-[5px] max-w-50 selection:bg-transparent selection:text-inherit placeholder-black! w-[5ch] md:w-[10ch]'
                                                    value={
                                                        field.value === 0
                                                            ? ''
                                                            : field.value
                                                    }
                                                    onChange={(e) => {
                                                        const val =
                                                            e.target.value;

                                                        if (
                                                            env.environment ===
                                                            'production'
                                                        ) {
                                                            // ✅ Allow digits + one optional decimal, but must start with 1-9 (no 0.x)
                                                            if (
                                                                /^[1-9]\d*(\.?\d*)?$/.test(
                                                                    val
                                                                )
                                                            ) {
                                                                field.onChange(
                                                                    val
                                                                ); // keep as string for smooth typing
                                                            }

                                                            // ✅ Special case: allow empty input (so user can clear the field)
                                                            if (val === '') {
                                                                field.onChange(
                                                                    ''
                                                                );
                                                            }

                                                            return;
                                                        }

                                                        // ✅ Development mode: allow any number including 0.x or .x
                                                        if (
                                                            /^\d*\.?\d*$/.test(
                                                                val
                                                            )
                                                        ) {
                                                            field.onChange(val);
                                                        }
                                                    }}
                                                    placeholder='0'
                                                    disabled={disableInput}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* The swap button — right side between both containers */}
                        <div
                            onClick={handleSwap}
                            className='absolute -bottom-5 right-6 md:right-8 cursor-pointer'
                        >
                            <span className='bg-white p-3 flex rounded-full'>
                                <ArrowUpDown width={20} height={20} />
                            </span>
                        </div>

                        {/* The Receive container */}
                        <div className='w-1/2 flex flex-row justify-end items-center'>
                            {isSwapped ? NgnCurrency : UsdtCurrency}
                        </div>
                    </div>
                    <div className='flex rounded-tl-[8px] rounded-tr-[8px] rounded-bl-[28px] rounded-br-[28px] p-3 gap-2 self-stretch bg-[#F8F8F8] border-[0.5px] border-solid border-[#E5E5E5] h-[110px]'>
                        <div className='w-1/2 flex items-start justify-center flex-col gap-2'>
                            <p className='text-xs text-gray-400'>
                                You receive {text} of
                            </p>
                            <Input
                                type='number'
                                min={100}
                                className='outline-0 outline-none! bg-transparent focus:ring-0 border-none! focus:outline-0 shadow-none focus:shadow-none focus-visible:ring-0 text-4xl! text-left font-bold p-0'
                                value={convertedAmount}
                                disabled
                            />
                        </div>
                        <div className='w-1/2 flex flex-row justify-end items-center'>
                            {isSwapped ? UsdtCurrency : NgnCurrency}
                        </div>
                    </div>
                </div>

                <div className='flex justify-end items-center gap-3 self-stretch'>
                    <Button
                        type='button'
                        variant='outline'
                        className='border-0 text-blue-500! cursor-pointer hover:bg-blue-100 hover:text-blue-500 h-11 hidden md:block!'
                    >
                        Cancel
                    </Button>
                    <Button
                        type='submit'
                        className='flex-2 bg-[#4648FF]! hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-11'
                        disabled={disable}
                    >
                        Proceed to Pay
                        <ShieldCheck className='w-5 h-5' />
                    </Button>
                </div>
            </div>

            {/* Choose Network Dialog */}
            <ChooseNetworkDialog
                open={dialogOpen}
                setOpen={setDialogOpen}
                networks={networks ?? []}
                tokens={tokens ?? []}
                selectedNetwork={selectedNetwork}
                setSelectedNetwork={setSelectedNetwork}
                selectedToken={selectedToken}
                setSelectedToken={setSelectedToken}
            />
        </>
    );
}
