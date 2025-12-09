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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';

export default function TransferPage() {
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

    const onSubmit = (data: TransferForm) => {
        console.log('Form submitted with data:', data);
    };
    const items: Record<string, any>[] = [
        {
            name: 'Bank of America',
        },
    ];
    return (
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
                        <TransferAmount />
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
                                    name='bank'
                                    render={({ field }) => (
                                        <FormItem className='w-full'>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className='border-gray-200 focus:border-blue-500 focus:ring-blue-500 w-full h-12! cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500'>
                                                        <SelectValue placeholder='Select a bank' />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className='border-0'>
                                                    {items.map((i) => (
                                                        <SelectItem
                                                            key={i.name}
                                                            value={i.name}
                                                            className={cn(
                                                                field.value ===
                                                                    i.name &&
                                                                    'bg-blue-100! opacity-50'
                                                            )}
                                                        >
                                                            <div className='flex items-center space-x-3 w-full'>
                                                                {i.name}
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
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
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="self-stretch text-center justify-start text-black/30 text-xs font-normal font-['Gilroy-Medium'] leading-3">
                                Swap 12 USDT to 16,895 NGN
                            </div>
                        </div>
                        <div className='flex justify-end items-center gap-3 self-stretch'>
                            <Button
                                type='submit'
                                className='flex-2 bg-[#4648FF]! hover:bg-indigo-900 text-white font-medium cursor-pointer w-full h-10!'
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
    );
}
