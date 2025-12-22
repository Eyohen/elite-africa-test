import { Tabs, TabsContent } from '@/components/ui/tabs';
import BuyTabList from './BuyTabList';
import type { PayBillDataV2 } from '@/types/billingitem';
import AirtimeTab from './airtime';
import DataTab from './data';
import { BettingTab, ElectricityTab, TVTab } from '.';
import Chowdeck from './chowdeck';
import { cn } from '@/lib/utils';

interface BuyTabsProps {
    setBiller: (biller: { provider: string; package: string }) => void;
    handleBillPayment: (data: PayBillDataV2) => void;
    setActiveCategory: (category: string) => void;
    activeCategory: string;
}
const TabContents = [
    { name: 'airtime', component: AirtimeTab },
    { name: 'data', component: DataTab },
    { name: 'electricity', component: ElectricityTab },
    { name: 'tv', component: TVTab },
    { name: 'betting', component: BettingTab },
    { name: 'chowdeck', component: Chowdeck },
];
export default function BuyTabs({
    setBiller,
    handleBillPayment,
    setActiveCategory,
    activeCategory,
}: BuyTabsProps) {
    return (
        <Tabs
            value={activeCategory}
            onValueChange={setActiveCategory}
            className='w-full p-1'
        >
            {/* Tab Header */}
            <BuyTabList
                setActiveCategory={setActiveCategory}
                activeCategory={activeCategory}
            />

            {/* Tab Contents */}
            {TabContents.map((tab) => (
                <TabsContent
                    key={tab.name}
                    value={tab.name}
                    className={cn('mt-4', tab.name === 'chowdeck' && 'md:mt-4')}
                >
                    <tab.component
                        setBiller={setBiller}
                        handleBillPayment={handleBillPayment}
                        className='flex flex-col self-stretch items-start w-full gap-4'
                    />
                </TabsContent>
            ))}
        </Tabs>
    );
}
