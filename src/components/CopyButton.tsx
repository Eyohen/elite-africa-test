import { cn } from '@/lib/utils';
import { useState } from 'react';

interface CopyIconButtonProps {
    text: string;
    className?: string;
}
export default function CopyIconButton({
    text,
    className,
}: CopyIconButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500); // reset icon after 1.5s
        } catch (err) {
            console.error('Failed to copy text:', err);
        }
    };

    return (
        <button
            onClick={handleCopy}
            className='transition  text-blue-500 text-xs cursor-pointer'
            title={copied ? 'Copied!' : 'Copy to clipboard'}>
            {copied ? (
                // ✅ Check Icon (after copying)
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className={cn('w-4 h-4 text-green-500', className ?? '')}
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}>
                    <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M5 13l4 4L19 7'
                    />
                </svg>
            ) : (
                // 📋 Copy Icon (default)
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className={cn('w-4 h-4', className ?? '')}
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}>
                    <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m0 4h2a2 2 0 012 2v6a2 2 0 01-2 2h-8a2 2 0 01-2-2v-6a2 2 0 012-2h2z'
                    />
                </svg>
            )}
        </button>
    );
}
