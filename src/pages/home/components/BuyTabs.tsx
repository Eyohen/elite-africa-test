import { Tabs, TabsContent } from '@/components/ui/tabs';
import BuyTabList from './BuyTabList';
import type { PayBillDataV2 } from '@/types/billingitem';
import AirtimeTab from './airtime';
import DataTab from './data';
import { BettingTab, ElectricityTab, TVTab } from '.';
import Chowdeck from './chowdeck';

interface BuyTabsProps {
    setBiller: (biller: { provider: string; package: string }) => void;
    handleBillPayment: (data: PayBillDataV2) => void;
    setActiveCategory: (category: string) => void;
}
export default function BuyTabs({
    setBiller,
    handleBillPayment,
    setActiveCategory,
}: BuyTabsProps) {
    return (
        <Tabs defaultValue='airtime' className='w-full p-1'>
            <BuyTabList setActiveCategory={setActiveCategory} />

            {/* Tab Contents */}
            <TabsContent value='airtime' className='mt-6 space-y-6'>
                <AirtimeTab
                    setBiller={setBiller}
                    handleBillPayment={handleBillPayment}
                />
            </TabsContent>

            <TabsContent value='data' className='mt-6 text-sm text-gray-500'>
                <DataTab
                    setBiller={setBiller}
                    handleBillPayment={handleBillPayment}
                />
            </TabsContent>

            <TabsContent
                value='electricity'
                className='mt-6 text-sm text-gray-500'
            >
                <ElectricityTab
                    setBiller={setBiller}
                    handleBillPayment={handleBillPayment}
                />
            </TabsContent>

            <TabsContent value='tv' className='mt-6 text-sm text-gray-500'>
                <TVTab
                    setBiller={setBiller}
                    handleBillPayment={handleBillPayment}
                />
            </TabsContent>

            <TabsContent value='betting' className='mt-6 text-sm text-gray-500'>
                <BettingTab
                    setBiller={setBiller}
                    handleBillPayment={handleBillPayment}
                />
            </TabsContent>

            <TabsContent
                value='chowdeck'
                className='mt-6 text-sm text-gray-500'
            >
                <Chowdeck />
            </TabsContent>
        </Tabs>
    );
}
