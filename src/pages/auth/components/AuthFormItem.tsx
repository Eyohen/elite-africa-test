import { Input } from '@/components/ui/input';
import {
    FormControl,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { cn } from '@/lib/utils';

export default function AuthFormItem({
    type,
    placeholder,
    className,
    label,
    ...props
}: React.ComponentProps<'input'> & { label: string }) {
    return (
        <FormItem className='flex flex-col gap-[5.93px] self-stretch'>
            <FormLabel className='text-[#4E5158] text-xs leading-4.3 font-gilroy-medium'>
                {label}
            </FormLabel>
            <FormControl>
                <Input
                    type={type}
                    placeholder={placeholder}
                    {...props}
                    className={cn(
                        'flex items-center py-[13.342px] gap-[7.412] self-stretch rounded-[11.86px] border-0.75px] border-[#E5E5E5] placeholder:text-[#4E515880] text-[13px] leading-[19.5px] bg-white',
                        className ?? ''
                    )}
                />
            </FormControl>
            <FormMessage />
        </FormItem>
    );
}
