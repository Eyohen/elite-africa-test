import { Card, CardContent } from '@/components/ui/card';
import BillPaymentDialogV2 from '@/components/modal/BillPaymentDialogV2';
import CoinleyPaymentModal from '@/components/modal/CoinleyPaymentModal';
import FundWalletBanner from '@/components/FundWalletBanner';
import { Button } from '@/components/ui/button';
import { useBill } from '@/hooks/use-bill';
import { BuyTabs } from '@/components/bills/components';
import { Helmet } from 'react-helmet-async';

export default function Electricity() {
    const {
        handleBillPayment,
        handleCloseModal,
        handlePaymentError,
        handlePaymentSuccess,
        isMobile,
        biller,
        setBiller,
        activeCategory,
        setActiveCategory,
        isOpen,
        isPaymentModalOpen,
        successData,
        lastProvider,
        customerName,
        setBillModalOpen,
        loading,
        error,
        coinleyPaymentData,
    } = useBill();
    return (
        <>
            <Helmet>
                <title>
                    Pay Electricity Bills with Stablecoins | Elites Africa
                </title>
                <meta
                    name='description'
                    content='Settle electricity bills using stablecoins like USDT and USDC. Elites Africa enables fast and secure electricity payments without fiat conversion.'
                />
            </Helmet>
            {activeCategory === 'chowdeck' && isMobile && (
                <div className='inline-flex items-end bg-gray-50 relative'>
                    <Button
                        type='button'
                        variant='ghost'
                        className='flex items-center gap-1 p-0 h-auto absolute bottom-1'
                        onClick={() => setActiveCategory('airtime')}
                    >
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='20'
                            height='20'
                            viewBox='0 0 20 20'
                            fill='none'
                        >
                            <path
                                d='M5.625 13.125L2.5 10M2.5 10L5.625 6.875M2.5 10H17.5'
                                stroke='#0F172A'
                                stroke-width='1.5'
                                stroke-linecap='round'
                                stroke-linejoin='round'
                            />
                        </svg>

                        <span className='text-sm font-bold leading-4'>
                            Fund Chowdeck
                        </span>
                    </Button>
                </div>
            )}

            {activeCategory !== 'chowdeck' && (
                <FundWalletBanner
                    handleFundWallet={() => {
                        setActiveCategory('chowdeck');
                    }}
                />
            )}

            <main className='flex flex-col items-center'>
                <Card className='w-full bg-white rounded-2xl shadow-sm border-0 pt-3 py-4'>
                    <CardContent className='px-2 md:px-3! py-0'>
                        <BuyTabs
                            setBiller={setBiller}
                            handleBillPayment={handleBillPayment}
                            setActiveCategory={setActiveCategory}
                            activeCategory={activeCategory}
                        />
                    </CardContent>
                </Card>
            </main>

            <BillPaymentDialogV2
                open={isOpen}
                setOpen={setBillModalOpen}
                data={successData ?? ({ providerResponse: {} } as any)}
                service={activeCategory}
                isPending={loading}
                error={error}
                biller={biller}
                network={''}
                token={''}
                provider={lastProvider}
                customerName={customerName}
            />

            {/* Coinley Payment SDK Modal */}
            {isPaymentModalOpen && (
                <CoinleyPaymentModal
                    paymentData={coinleyPaymentData!}
                    isOpen={isPaymentModalOpen}
                    setOpen={handleCloseModal}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                />
            )}
        </>
    );
}
