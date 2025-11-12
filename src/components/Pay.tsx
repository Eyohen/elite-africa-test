import { useCoinley } from '@/contexts/coinleyContext';
import { env } from '@/config/env';
import { useGetExchangeRate } from '@/queries/get-exchange-rate';
import { useGetNetworks } from '@/queries/get-network';
import { useGetTokens } from '@/queries/get-tokens';
import { ArrowUpDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import ChooseNetworkDialog from './modal/NetworkModal';
import { Button } from './ui/button';
import { FormControl, FormField, FormItem, FormMessage } from './ui/form';
import { Input } from './ui/input';
import NetworkSelector from './NetworkSelector';
import { MetamaskIcon } from './icons/metamask';
import { applyPlatformFee } from '@/helpers/plaftorm-fee';

interface PaySectionProps {
    disable: boolean;
    text: string;
    disableInput?: boolean;
}

export default function PaySection({
    disable,
    text,
    disableInput = false,
}: PaySectionProps) {
    const { watch, control, setValue } = useFormContext();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [amountInNaira, setAmountInNaira] = useState(0);
    const { data: exchangeRate, isSuccess } = useGetExchangeRate();
    const {
        selectedNetwork,
        selectedToken,
        setSelectedNetwork,
        setSelectedToken,
    } = useCoinley();
    // TODO: move into coinley's context
    const { data: networks } = useGetNetworks();
    const { data: tokens } = useGetTokens(selectedNetwork?.id ?? '');
    const amount = watch('amount');

    useEffect(() => {
        if (amount > 0 && isSuccess && exchangeRate) {
            setAmountInNaira(applyPlatformFee(amount, exchangeRate.price));
        } else {
            setAmountInNaira(0);
        }
    }, [amount, control, exchangeRate, isSuccess]);

    useEffect(() => {
        if (selectedToken) {
            setValue('coin', selectedToken.symbol);
            setDialogOpen(false);
        }
    }, [selectedToken, setValue]);

    return (
        <>
            <div className='flex flex-col gap-3 self-stretch items-start'>
                <NetworkSelector
                    network={selectedNetwork}
                    token={selectedToken}
                    setDialogOpen={setDialogOpen}
                />

                {/* Pay Section */}
                <div className='flex flex-col gap-1'>
                    <div className='flex bg-[#F8F8F8] rounded-xl p-3 gap-2 self-stretch relative border-[0.5px] border-solid border-[#E5E5E5]'>
                        <div className='absolute -bottom-5 right-[200px]'>
                            <span className='bg-white p-3 flex rounded-full'>
                                <ArrowUpDown width={20} height={20} />
                            </span>
                        </div>
                        <div className='w-1/2 flex items-start flex-col gap-2 '>
                            <p className='text-xs'>You pay USDT worth</p>
                            <FormField
                                control={control}
                                name='amount'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl className='flex'>
                                            <div className='flex'>
                                                <span
                                                    id='sizer'
                                                    className='invisible absolute whitespace-pre text-4xl font-bold max-w-full'>
                                                    {field.value === 0
                                                        ? '0'
                                                        : field.value}
                                                </span>
                                                <Input
                                                    type='text'
                                                    min={100}
                                                    className='outline-0 bg-transparent focus:ring-0 border-none focus:outline-0 shadow-none focus:shadow-none focus-visible:ring-0 text-4xl! text-left font-bold p-0 inline-block min-w-[5px] max-w-50 selection:bg-transparent selection:text-inherit placeholder-black!'
                                                    value={
                                                        field.value === 0
                                                            ? ''
                                                            : field.value
                                                    }
                                                    style={{
                                                        width: '10ch',
                                                    }}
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
                        <div className='w-1/2 flex flex-row justify-end items-center'>
                            <div className='bg-white flex gap-1 items-center py-1 pr-1.5 pl-1 rounded-[100px] border-[0.3px] border-gray-100'>
                                <img
                                    src={
                                        selectedToken?.logo ?? '/icons/usdt.svg'
                                    }
                                    alt={selectedToken?.symbol ?? 'usdt'}
                                    width={20}
                                    height={20}
                                />
                                <div></div>
                                <span className='pl-1 font-medium leading-snug'>
                                    {watch('coin')}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='flex rounded-xl p-3 gap-2 self-stretch bg-[#F8F8F8] border-[0.5px] border-solid border-[#E5E5E5]'>
                        <div className='w-1/2 flex items-start flex-col gap-2'>
                            <p className='text-xs text-gray-400'>
                                You receive {text} of
                            </p>
                            <Input
                                type='number'
                                min={100}
                                className='outline-0 bg-transparent focus:ring-0 border-none focus:outline-0 shadow-none focus:shadow-none focus-visible:ring-0 text-4xl! text-left font-bold p-0'
                                value={amountInNaira}
                                disabled
                            />
                        </div>
                        <div className='w-1/2 flex flex-row justify-end items-center'>
                            <div className='bg-white flex gap-1 items-center py-1 pr-1.5 pl-1 rounded-[100px] border-[0.3px] border-gray-100'>
                                <span>
                                    <img
                                        src='/icons/nigeria-flag.svg'
                                        alt='flag'
                                        width={25}
                                        height={10}
                                        className='object-contain'
                                    />
                                </span>
                                <span className='pl-1 font-medium leading-snug'>
                                    NGN
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex justify-end items-center gap-3 self-stretch'>
                    <Button
                        type='button'
                        variant='outline'
                        className='border-blue-500 text-blue-500 cursor-pointer hover:bg-blue-100 hover:text-blue-500  h-11'>
                        Cancel
                    </Button>
                    <Button
                        type='submit'
                        className='flex-2 bg-[#4648FF] hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-11'
                        disabled={disable}>
                        Proceed to Pay <MetamaskIcon className='w-15 h-15' />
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
