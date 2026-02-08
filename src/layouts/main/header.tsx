import { cn } from '@/lib/utils';
import { Fingerprint } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

export default function Header() {
    const { pathname } = useLocation();
    const [activeTab, setActiveTab] = useState('/pay-bills');
    const navs = [
        { name: 'Pay bills', href: '/' },
        // { name: 'Transfer', href: '/transfer' },
        { name: 'History', href: '/history' },
        { name: 'About', href: '/about' },
    ];

    useEffect(() => {
        if (pathname) {
            setActiveTab(pathname);
        }
    }, []);

    return (
        <div>
            <div className='w-full md:h-14! md:bg-white rounded-2xl md:border border-neutral-200 flex items-start md:items-center! justify-between md:px-2 py-0 md:py-4 md:self-center mt-2 gap-2'>
                {/* Left: Brand */}
                <div className='flex items-center md:gap-2'>
                    <div className='flex items-center justify-center bg-white rounded-lg p-2'>
                        <img
                            src='/icons/logo.svg'
                            alt='Elites Africa'
                            className='w-6 md:w-5 h-6 md:h-5'
                        />
                    </div>
                    <span className='text-gray-900 text-md md:text-sm font-semibold'>
                        ELITES AFRICA
                    </span>
                </div>

                {/* Right: Action Buttons */}
                <div className='hidden md:flex! items-center gap-2 bg-white/5 rounded-2xl p-1 '>
                    {/* Active tab */}
                    {navs.map(({ name, href }) => (
                        <a
                            key={name}
                            href={href}
                            className={cn(
                                'px-2 py-2 rounded-lg border border-neutral-200 text-neutral-400 text-sm font-medium bg-white cursor-pointer',
                                activeTab === href &&
                                    'bg-blue-600 text-white font-bold'
                            )}
                        >
                            {name}
                        </a>
                    ))}
                </div>
                {/* Sign in button */}
                <a
                    href='/signin'
                    className='flex justify-center items-center gap-2 text-primary! border border-primary! cursor-pointer px-3 py-2! text-xs! rounded-lg!'
                >
                    <Fingerprint className='w-4 h-4' />
                    Sign In
                </a>
            </div>
            {/* Mobile nav */}
            <div className='flex md:hidden! items-start self-stretch gap-2 rounded-2xl p-1 bg-white w-full'>
                {/* Active tab */}
                {navs.map(({ name, href }) => (
                    <a
                        key={name}
                        href={href}
                        className={cn(
                            'px-3! py-2! rounded-lg border border-gray-100  text-sm! bg-white cursor-pointer leading-[120%] tracking[-0.42px] flex-1 text-center text-gray-300!',
                            activeTab === href &&
                                'bg-blue-600 text-white md:font-bold'
                        )}
                    >
                        {name}
                    </a>
                ))}
            </div>
        </div>
    );
}
