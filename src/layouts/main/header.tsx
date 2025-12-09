import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

export default function Header() {
    const { pathname } = useLocation();
    const [activeTab, setActiveTab] = useState('/pay-bills');
    const navs = [
        { name: 'Pay bills', href: '/' },
        { name: 'Transfer', href: '/transfer' },
        { name: 'About', href: '/about' },
        // { name: 'History', href: '/history' }, // Temporarily hidden - page not functional
    ];

    useEffect(() => {
        if (pathname) {
            setActiveTab(pathname);
        }
    }, []);

    return (
        <div className='w-full max-w-[500px] h-14 bg-white rounded-2xl border border-neutral-200 flex items-center justify-between px-2 py-4 self-center mt-2'>
            {/* Left: Brand */}
            <div className='flex items-center gap-2'>
                <div className='flex items-center justify-center bg-white rounded-lg p-2'>
                    <img
                        src='/icons/logo.svg'
                        alt='Elites Africa'
                        width={19}
                        height={20}
                    />
                </div>
                <span className='text-gray-900 text-sm font-semibold'>
                    ELITES AFRICA
                </span>
            </div>

            {/* Right: Action Buttons */}
            <div className='flex items-center gap-2 bg-white/5 rounded-2xl p-1'>
                {/* Active tab */}
                {navs.map(({ name, href }) => (
                    <a
                        key={name}
                        href={href}
                        className={cn(
                            'px-4 py-2 rounded-lg border border-neutral-200 text-neutral-400 text-sm font-medium bg-white cursor-pointer',
                            activeTab === href &&
                                'bg-blue-600 text-white font-bold'
                        )}
                    >
                        {name}
                    </a>
                ))}
            </div>
        </div>
    );
}
