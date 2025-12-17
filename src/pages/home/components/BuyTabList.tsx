import { TabsList, TabsTrigger } from '@/components/ui/tabs';

const tabs = [
    { id: 'airtime', name: 'Airtime' },
    { id: 'data', name: 'Data' },
    { id: 'electricity', name: 'Electricity' },
    { id: 'tv', name: 'Cable & TV' },
    { id: 'betting', name: 'Betting' },
    { id: 'chowdeck', name: 'Chowdeck' },
];
interface BuyTabListProps {
    setActiveCategory: (category: string) => void;
}
export default function BuyTabList({ setActiveCategory }: BuyTabListProps) {
    return (
        <TabsList className='flex w-full justify-start rounded-[12px] bg-[#FAFAFA] items-center border border-solid  p-1 h-auto'>
            {tabs.map((tab) => (
                <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className='md:px-2.5! py-2! text-sm font-medium
            data-[state=active]:text-primary!
            data-[state=active]:border!
            data-[state=active]:border-primary!
            border-0!
            rounded-lg bg-transparent
            data-[state=active]:shadow-none
            cursor-pointer opacity-30 data-[state=active]:bg-transparent data-[state=active]:opacity-100 data-[state=active]:font-bold! font-gilroy-regular'
                    onClick={() => setActiveCategory(tab.id)}
                >
                    {tab.name}
                </TabsTrigger>
            ))}
        </TabsList>
    );
}
