import { TabsList, TabsTrigger } from '@/components/ui/tabs';

const tabs = ['airtime', 'data', 'electricity', 'tv', 'betting'];
interface BuyTabListProps {
    setActiveCategory: (category: string) => void;
}
export default function BuyTabList({ setActiveCategory }: BuyTabListProps) {
    return (
        <TabsList className='flex w-full justify-start gap-0 md:gap-2 h-auto bg-[#FAFAFA]'>
            {tabs.map((tab) => (
                <TabsTrigger
                    key={tab}
                    value={tab}
                    className='md:px-4 py-2 text-sm font-medium
            data-[state=active]:!text-blue-600
            data-[state=active]:!border-b
            data-[state=active]:!border-b-blue-600
            !border-0
            rounded-none bg-transparent
            data-[state=active]:shadow-none
            cursor-pointer opacity-30 data-[state=active]:bg-transparent data-[state=active]:opacity-100 data-[state=active]:font-bold! font-gilroy-regular'
                    onClick={() => setActiveCategory(tab)}
                >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </TabsTrigger>
            ))}
        </TabsList>
    );
}
