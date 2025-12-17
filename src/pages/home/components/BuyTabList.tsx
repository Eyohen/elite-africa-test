import { TabsList, TabsTrigger } from '@/components/ui/tabs';

const tabs = [
    { id: 'airtime', name: 'Airtime' },
    { id: 'data', name: 'Data' },
    { id: 'electricity', name: 'Electricity' },
    { id: 'tv', name: 'Cable & TV' },
    { id: 'betting', name: 'Betting' },
];
interface BuyTabListProps {
    setActiveCategory: (category: string) => void;
}
export default function BuyTabList({ setActiveCategory }: BuyTabListProps) {
    return (
        <TabsList className='flex w-full justify-start gap-0 md:gap-2 h-auto bg-[#FAFAFA]'>
            {tabs.map((tab) => (
                <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className='md:px-4 py-2 text-sm font-medium
            data-[state=active]:text-blue-600!
            data-[state=active]:border-b!
            data-[state=active]:border-b-blue-600!
            border-0!
            rounded-none bg-transparent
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
