import { cn } from '@/lib/utils';
import { FormLabel } from './ui/form';

interface EliteLabelProps {
    className?: string;
    children: string;
}
export default function EliteLabel({ children, className }: EliteLabelProps) {
    return (
        <FormLabel
            className={cn('text-sm font-medium text-gray-700', className ?? '')}
        >
            {children}
        </FormLabel>
    );
}
