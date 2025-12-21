import { Button } from './ui/button';

type FundWalletBannerProps = {
    backgroundImage?: string;
    handleFundWallet?: () => void;
};

export default function FundWalletBanner({
    backgroundImage = '/bg-bill-modal-mobile.png',
    handleFundWallet,
}: FundWalletBannerProps) {
    return (
        <div
            className='relative w-full px-4 py-3 rounded-2xl inline-flex justify-start items-center gap-2.5 overflow-hidden bg-no-repeat bg-cover bg-bottom-right'
            style={{
                backgroundImage: `url(${backgroundImage})`,
            }}
        >
            <div className='flex-1 inline-flex flex-col justify-center items-start gap-2 leading-[120%]'>
                <div className='w-80 justify-start text-primary'>
                    <span className='text-Text-Tokens-Text-primary-Blue text-sm font-bold leading-4'>
                        Chowdeck Stan? No Worries!
                    </span>
                    <span className='text-Text-Tokens-Text-primary-Blue text-xs font-normal font-gilroy-bold leading-4'>
                        {' '}
                    </span>
                    <span className='text-Text-Tokens-Text-primary-Blue text-sm font-normal font-gilroy-medium leading-4'>
                        You can now fund your wallet directly using Stablecoins.
                    </span>
                </div>

                <div className='px-2 py-1 bg-primary rounded-3xl inline-flex justify-center items-center gap-2.5'>
                    <Button
                        type='button'
                        variant='default'
                        className='text-white text-xs font-normal font-gilroy-medium leading-4 h-auto px-1 py-0'
                        onClick={() => handleFundWallet?.()}
                    >
                        Fund my Wallet
                    </Button>
                </div>
            </div>
        </div>
    );
}
