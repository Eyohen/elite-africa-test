import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

import type { ChartConfig } from '@/components/ui/chart';
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import { chartData } from '@/data';

const chartConfig = {
    desktop: {
        label: 'Airtime & Data',
        color: '#2563eb',
    },
    mobile: {
        label: 'Pay Bills',
        color: '#60a5fa',
    },
} satisfies ChartConfig;

export function ChartBar() {
    return (
        <ChartContainer config={chartConfig} className='min-h-[200px] w-full'>
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey='month'
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey='desktop' fill='var(--color-desktop)' radius={4} />
                <Bar dataKey='mobile' fill='var(--color-mobile)' radius={4} />
            </BarChart>
        </ChartContainer>
    );
}
