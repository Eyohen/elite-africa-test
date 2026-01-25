import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { GetBanksResponse } from '@/types/payment';
import { Check, ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';

interface BankSelectBoxProps {
    banks: GetBanksResponse['data'];
    field: any;
}

const BankSelectBox = ({ field, banks }: BankSelectBoxProps) => {
    const [open, setOpen] = useState(false);

    const selectedBank = banks?.find(
        (bank: any) => bank.bankCode === field.value
    );
    return (
        <Popover open={open} onOpenChange={setOpen} modal>
            <PopoverTrigger>
                <Button
                    type='button'
                    variant='outline'
                    role='combobox'
                    aria-expanded={open}
                    className={cn(
                        'w-full justify-between border-gray-200 focus:border-blue-500 focus:ring-blue-500 h-12! cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-500'
                    )}
                >
                    {/* Display the selected bank's name or a placeholder */}
                    {selectedBank ? selectedBank.bankName : 'Select a bank'}
                    <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
                </Button>
            </PopoverTrigger>
            <PopoverContent className='w-[--radix-popover-trigger-width] p-0 border-0 z-50'>
                <Command>
                    <CommandInput placeholder='Search bank...' />
                    <CommandList>
                        <CommandEmpty>No bank found.</CommandEmpty>
                        {banks?.map((b: any) => (
                            <CommandItem
                                key={b.bankCode}
                                value={b.bankName}
                                onSelect={(currentValue) => {
                                    const selected = banks.find(
                                        (bank: any) =>
                                            bank.bankName === currentValue
                                    );

                                    field.onChange(
                                        selected?.bankCode === field.value
                                            ? ''
                                            : selected?.bankCode
                                    );
                                    setOpen(false);
                                }}
                            >
                                <Check
                                    className={cn(
                                        'mr-2 h-4 w-4',
                                        field.value === b.bankCode
                                            ? 'opacity-100'
                                            : 'opacity-0'
                                    )}
                                />
                                <div className='flex items-center space-x-3 w-full'>
                                    {b.bankName}
                                </div>
                            </CommandItem>
                        ))}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export default BankSelectBox;
