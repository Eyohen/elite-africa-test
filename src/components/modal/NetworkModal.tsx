import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { CoinleyNetwork, CoinleyToken } from '@/types/coinley';
import { X } from 'lucide-react';

interface ChooseNetworkDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    networks: CoinleyNetwork[];
    tokens: CoinleyToken[];
    selectedNetwork: CoinleyNetwork | null;
    setSelectedNetwork: (selectedNetwork: CoinleyNetwork) => void;
    selectedToken: CoinleyToken | null;
    setSelectedToken: (selectedToken: CoinleyToken) => void;
}
export default function ChooseNetworkDialog({
    open,
    setOpen,
    networks,
    tokens,
    selectedNetwork,
    setSelectedNetwork,
    selectedToken,
    setSelectedToken,
}: ChooseNetworkDialogProps) {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                className='flex w-110 p-5 flex-col items-start gap-4 shrink-0 bg-[#F8F8F8] rounded-3xl border-0 font-gilroy'
                showCloseButton={false}>
                <div className='w-full flex justify-between items-center self-stretch  py-1.5'>
                    <DialogHeader>
                        <DialogTitle className='text-[16px] font-medium text-black'>
                            Select a Network
                        </DialogTitle>
                    </DialogHeader>
                    <DialogClose asChild>
                        <button className='w-8 h-8 border flex items-center justify-center rounded-full cursor-pointer'>
                            <X className='h-6 w-6 shrink-0' />
                            <span className='sr-only'>Close</span>
                        </button>
                    </DialogClose>
                </div>
                <div className='flex flex-col items-start gap-10 self-stretch'>
                    {/* Network Selection */}
                    <section className='grid grid-cols-2 gap-3 self-stretch'>
                        {/* Network  */}
                        {networks.map((n) => (
                            <div
                                key={n.id}
                                className={cn(
                                    'flex p-3 items-center gap-2 rounded-xl bg-white cursor-pointer',
                                    selectedNetwork?.id === n.id &&
                                        'border border-[#2563EB]'
                                )}
                                onClick={() => setSelectedNetwork(n)}>
                                <img
                                    src={n.logo}
                                    alt={n.name}
                                    width={32}
                                    height={32}
                                />
                                <div className='flex flex-col justify-center items-start gap-1'>
                                    <span className='text-md text-black font-medium leading-4.5 tracking-[-0.48px]'>
                                        {n.name}
                                    </span>
                                    <span className='text-sm  text-[#8C8C8C] font-regular leading-3.5'>
                                        {n.shortName}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Token Selection */}
                    {selectedNetwork && (
                        <section className='flex flex-col items-start gap-3 self-stretch'>
                            <p className='flex self-stretch'>Choose a token</p>
                            <div className='grid grid-cols-3 items-start gap-2 self-stretch'>
                                {tokens.map((t) => (
                                    <div
                                        key={t.name}
                                        className={cn(
                                            'flex p-3 items-center gap-2 grow shrink-0 basis-0 bg-white rounded-xl cursor-pointer',
                                            selectedToken?.id === t.id &&
                                                'border border-[#2563EB]'
                                        )}
                                        onClick={() => setSelectedToken(t)}>
                                        <img
                                            src={t.logo}
                                            alt={t.name}
                                            width={32}
                                            height={32}
                                        />
                                        <div className='flex flex-col justify-center items-start gap-1 self-stretch'>
                                            <span className='text-md leading-4.5 tracking-[-0.48px]'>
                                                {t.name}
                                            </span>
                                            <div className='text-[10px] text-[#26A17B] leadin-4.5 flex items-center gap-1 pl-1'>
                                                <div className='bg-green-500 w-1 h-1 rounded-full' />
                                                {t.isStablecoin
                                                    ? 'Stablecoin'
                                                    : ''}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
