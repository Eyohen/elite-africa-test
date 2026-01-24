import { env } from '@/config/env';
import { useGetExchangeRate } from '@/queries/get-exchange-rate';
import { ArrowUpDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Currency } from '@/types';
import { addPlatformFee, applyPlatformFee } from '@/helpers/plaftorm-fee';
import { convertNairaToUsdt } from '@/helpers/convertNairaToUsdt';
import {
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import type { Category } from '@/types/billingitem';
import { minimumAmount } from '../chowdeck.constant';

interface PaySectionProps {
    swap?: boolean;
    category: Category;
}

const UsdtCurrency = () => (
    <div className='flex flex-col items-end gap-1'>
        <div className='bg-white flex gap-1 items-center py-1 pr-1.5 pl-1 rounded-[100px] border border-gray-100'>
            <img src='/icons/usdt.svg' alt='usdt' width={20} height={20} />
            <span className='font-medium leading-snug text-xs'>{'USDT'}</span>
            /
            <img src='/icons/usdc.svg' alt='usdc' width={20} height={20} />
            <span className='text-xs font-medium leading-snug'>USDC</span>
        </div>
        <p className='text-[10px] text-gray-500'>MIN: ${minimumAmount}</p>
    </div>
);

const NgnCurrency = () => (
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
);

export default function TransferAmount({
    swap = true,
    category,
}: PaySectionProps) {
    const { watch, control, setValue } = useFormContext();
    const [convertedAmount, setConvertedAmount] = useState(0);
    const { data: exchangeRate, isSuccess } = useGetExchangeRate();
    const [isSwapped, setIsSwapped] = useState(false);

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
            setValue('convertedAmount', Math.round(amountInNaira));
        } else {
            // 💱 Swapped: paying NGN, receiving USDT
            // Convert NGN → USDT, then apply fee
            let amountInUsdt = convertNairaToUsdt(amount, exchangeRate.price);
            amountInUsdt = addPlatformFee(amountInUsdt, category);
            setConvertedAmount(amountInUsdt);
            setValue('currency', Currency.NGN);
            setValue('convertedAmount', amountInUsdt);
        }
    }, [amount, isSwapped, exchangeRate, isSuccess]);

    const handleSwap = () => {
        if (!swap) return;
        setIsSwapped((prev) => !prev);
    };

    return (
        <>
            <div className='flex flex-col gap-3 self-stretch items-start'>
                {/* Pay Section */}
                <div className='flex flex-col gap-1'>
                    <div className='flex bg-[#F8F8F8] rounded-tl-[28px] rounded-tr-[28px] rounded-bl-[8px] rounded-br-[8px] px-3 py-4 gap-2 self-stretch relative border-[0.5px] border-solid border-[#E5E5E5] h-[110px]'>
                        {/* The Pay container */}
                        <div className='w-1/2 flex items-start justify-center flex-col gap-2'>
                            <p className='text-xs'>Pay</p>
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
                            {isSwapped ? <NgnCurrency /> : <UsdtCurrency />}
                        </div>
                    </div>
                    <div className='flex rounded-tl-[8px] rounded-tr-[8px] rounded-bl-[28px] rounded-br-[28px] p-3 gap-2 self-stretch bg-[#F8F8F8] border-[0.5px] border-solid border-[#E5E5E5] h-[110px]'>
                        <div className='w-1/2 flex items-start justify-center flex-col gap-2'>
                            <p className='text-xs text-gray-400'>Receive</p>
                            <Input
                                type='number'
                                min={100}
                                className='outline-0 outline-none! bg-transparent focus:ring-0 border-none! focus:outline-0 shadow-none focus:shadow-none focus-visible:ring-0 text-4xl! text-left font-bold p-0'
                                value={convertedAmount}
                                disabled
                            />
                        </div>
                        <div className='w-1/2 flex flex-row justify-end items-center'>
                            {isSwapped ? <UsdtCurrency /> : <NgnCurrency />}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
