import { SUPPORTED_NETWORKS } from '@/constants';
import BillInput from './Input';
import { FormControl, FormField, FormItem } from './ui/form';
import { Label } from './ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select';
import { useEffect } from 'react';
import { detectNetwork } from '@/helpers/detectPhoneNetwork';
import { NetworkProvider } from '@/types';
import type { UseFormReturn } from 'react-hook-form';
import type { AirtimeForm } from '@/pages/home/components/airtime/airtime.schema';

interface NetworkPhoneNumberProps {
    form: UseFormReturn<AirtimeForm>;
}

export default function NetworkPhoneNumber({ form }: NetworkPhoneNumberProps) {
    const phone = form.watch('phone');
    const errors = form.formState.errors;

    useEffect(() => {
        const provider = detectNetwork(phone);

        if (provider && provider !== form.getValues('network')) {
            form.setValue('network', provider, { shouldValidate: true });
        }
        // Set default network to MTN if phone number is empty
        if (phone.length === 0) {
            form.setValue('network', NetworkProvider.MTN, {
                shouldValidate: true,
            });
        }
    }, [phone]);

    return (
        <div className='flex flex-col w-full space-y-2'>
            <div>
                <Label
                    htmlFor='network'
                    className='text-sm font-medium text-gray-700'
                >
                    Phone Number
                </Label>
            </div>
            <div className='flex items-center gap-3 bg-white rounded-xl shadow-[0px_3px_6px_-3px_rgba(0,0,0,0.04)] outline-[0.75px] outline-neutral-200  py-2.5 h-12 w-full'>
                {/* Network selector */}
                <div className='grid grid-cols-6 relative w-full'>
                    <FormField
                        control={form.control}
                        name='network'
                        render={({ field }) => {
                            const selectedNetwork = SUPPORTED_NETWORKS.find(
                                (network) => network.id === field.value
                            );
                            return (
                                <FormItem className='w-full col-span-1'>
                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value || ''}
                                    >
                                        <FormControl>
                                            <SelectTrigger className='focus:border-0 h-12! cursor-pointer focus-visible:ring-0  border-0 w-full !*:data-[slot=select-value]:gap-0 !gap-0'>
                                                <SelectValue placeholder='Select network...'>
                                                    {selectedNetwork && (
                                                        <img
                                                            alt={`${selectedNetwork.name} logo`}
                                                            src={
                                                                selectedNetwork.logo
                                                            }
                                                            height={25}
                                                            width={25}
                                                        />
                                                    )}
                                                    {field.value ===
                                                        '9mobile' && (
                                                        <img
                                                            alt='9mobile logo'
                                                            src='/icons/9mobile.png'
                                                            height={18}
                                                            width={18}
                                                        />
                                                    )}
                                                </SelectValue>
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {SUPPORTED_NETWORKS.map(
                                                (network) => (
                                                    <SelectItem
                                                        key={network.id}
                                                        value={network.id}
                                                        className='flex items-center w-full'
                                                    >
                                                        <span>
                                                            <img
                                                                alt={`${network} logo`}
                                                                src={
                                                                    network.logo
                                                                }
                                                                height={25}
                                                                width={25}
                                                            />
                                                        </span>
                                                        <span>
                                                            {network.name}
                                                        </span>
                                                    </SelectItem>
                                                )
                                            )}
                                            <SelectItem value='9mobile'>
                                                <div className='flex items-center w-full gap-x-3'>
                                                    <span>
                                                        <img
                                                            alt='9mobile logo'
                                                            src='/icons/9mobile.png'
                                                            height={18}
                                                            width={18}
                                                        />
                                                    </span>
                                                    <span>9MOBILE</span>
                                                </div>
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormItem>
                            );
                        }}
                    />
                    <div className='w-px h-6 bg-neutral-300 absolute top-3 left-13 md:left-18' />

                    <FormField
                        control={form.control}
                        name='phone'
                        render={({ field }) => (
                            <FormItem className='w-full col-span-5'>
                                <FormControl>
                                    <div className='relative'>
                                        <BillInput
                                            type='number'
                                            placeholder="What's your phone number?"
                                            {...field}
                                            onKeyDown={(e) => {
                                                // Prevent: e, E, +, -, .
                                                if (
                                                    [
                                                        'e',
                                                        'E',
                                                        '+',
                                                        '-',
                                                        '.',
                                                    ].includes(e.key)
                                                ) {
                                                    e.preventDefault();
                                                }
                                            }}
                                            className='border-0! pl-2 outline-0! focus-visible:ring-0! focus-visible:border-0! focus-visible:outline-0 '
                                        />
                                    </div>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
            </div>
            {(errors.phone || errors.network) && (
                <div className='text-red-500 text-sm'>
                    {errors.phone?.message ?? errors.network?.message}
                </div>
            )}
        </div>
    );
}
