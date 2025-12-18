import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

const tabs = [
    { id: 'airtime', name: 'Airtime' },
    { id: 'data', name: 'Data' },
    { id: 'electricity', name: 'Electricity' },
    { id: 'tv', name: 'Cable & TV' },
    { id: 'betting', name: 'Betting' },
];
interface BuyTabListProps {
    setActiveCategory: (category: string) => void;
    activeCategory: string;
}

export default function BuyTabList({
    setActiveCategory,
    activeCategory,
}: BuyTabListProps) {
    const isMobile = useIsMobile();

    return (
        <TabsList
            className={cn(
                'w-full justify-start rounded-[12px] bg-[#FAFAFA] items-center border border-solid  p-1 h-auto',
                activeCategory === 'chowdeck' && isMobile ? 'hidden!' : 'flex'
            )}
        >
            {tabs.map((tab) => (
                <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className='md:px-2.5! py-2! text-xs md:text-sm! font-medium
            data-[state=active]:text-primary!
            data-[state=active]:border!
            data-[state=active]:border-primary!
            data-[state=active]:bg-[#E3E9F7]!
            data-[state=active]:opacity-100 
            data-[state=active]:font-bold!
            border-0!
            rounded-lg bg-transparent
            data-[state=active]:shadow-none
            cursor-pointer opacity-30   font-gilroy-regular'
                    onClick={() => setActiveCategory(tab.id)}
                >
                    {tab.name}
                </TabsTrigger>
            ))}
            <TabsTrigger
                value='chowdeck'
                className='md:px-2.5! py-2! text-sm font-medium
            data-[state=active]:text-primary!
            data-[state=active]:border!
            data-[state=active]:border-primary!
            data-[state=active]:bg-[#E3E9F7]!
            data-[state=active]:opacity-100 
            data-[state=active]:font-bold! 
            data-[state=active]:mt-0!
            data-[state=active]:shadow-none
            border-0!
            rounded-lg bg-transparent
            cursor-pointer opacity-30 font-gilroy-regular hidden md:flex!'
                onClick={() => setActiveCategory('chowdeck')}
            >
                Chowdeck
            </TabsTrigger>
        </TabsList>
    );
}
