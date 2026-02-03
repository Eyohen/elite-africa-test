import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PasswordRuleProps {
    label: string;
    valid: boolean;
}

export function PasswordRule({ label, valid }: PasswordRuleProps) {
    return (
        <div
            className={cn(
                'flex items-center gap-1 rounded-full px-2 py-1 text-xs',
                valid
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-muted text-muted-foreground'
            )}
        >
            {valid ? <Check size={12} /> : <X size={12} />}
            {label}
        </div>
    );
}
