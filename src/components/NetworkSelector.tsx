import type { CoinleyNetwork } from '@/types/coinley';
import type { CoinleyToken } from '@/types/token';
import { ArrowLeftRight } from 'lucide-react';
import capitalizeFirstLetter from './capitalizeFirstLetter';

interface NetworkSelectorProps {
    network: CoinleyNetwork | null;
    token: CoinleyToken | null;
    setDialogOpen: (fn: (prev: boolean) => boolean) => void;
}

export default function NetworkSelector({
    network,
    token,
    setDialogOpen,
}: NetworkSelectorProps) {
    return (
        <div
            className='flex py-[4px] px-0 justify-end items-center md:gap-[8px] cursor-pointer'
            onClick={() => setDialogOpen((prev: boolean) => !prev)}>
            <p className='opacity-50 text-[10px] md:text-xs'>
                Choose network pair:
            </p>
            <div className='inline-flex items-center gap-2 rounded-full bg-stone-50 px-3 py-2'>
                {/* Network */}
                <div className='flex items-center gap-1'>
                    <img
                        src={network?.logo ?? '/icons/avalanche.svg'}
                        alt={network?.shortName ?? 'Avalanche'}
                        width={20}
                        height={20}
                    />
                    <span className='text-xs md:text-sm font-medium text-black/80'>
                        {capitalizeFirstLetter(network?.shortName ?? '') ??
                            'Avalanche'}
                    </span>
                </div>

                {/* Divider Circle */}
                <div className='flex h-4 w-4 items-center justify-center'>
                    <ArrowLeftRight
                        width={20}
                        height={20}
                        className='opacity-50'
                    />
                </div>

                {/* Token */}
                <div className='flex items-center gap-1'>
                    <img
                        src={token?.logo ?? '/icons/usdt.svg'}
                        alt={token?.symbol ?? 'usdt'}
                        width={20}
                        height={20}
                    />
                    <span className='text-xs md:text-sm font-medium text-black/80'>
                        {token?.symbol ?? 'USDT'}
                    </span>
                </div>

                {/* Chevron */}
                <div className='flex h-4 w-4 items-center justify-center'>
                    <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='20'
                        height='20'
                        viewBox='0 0 16 17'
                        fill='none'>
                        <path
                            d='M13 5.72656L8 10.7266L3 5.72656'
                            stroke='#010109'
                            strokeOpacity='0.5'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}
