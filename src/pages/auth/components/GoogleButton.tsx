import { GoogleIcon } from '@/components/icons/Google';
import { Button } from '@/components/ui/button';

interface GoogleButtonProps {
    onSignin: () => void;
    label: string;
}
export function GoogleButton({ onSignin, label }: GoogleButtonProps) {
    return (
        <Button
            type='button'
            variant='outline'
            className='flex items-center justify-center gap-2 h-12 w-full bg-[#FAFAFA]! rounded-[24px] text-[#717680]! text-[14px] border-0 text-sm'
            onClick={onSignin}
        >
            <GoogleIcon className='w-4 h-4' />
            {label}
        </Button>
    );
}
