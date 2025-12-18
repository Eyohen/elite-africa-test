import { Outlet } from 'react-router';
import Header from './header';

export default function MainLayout() {
    return (
        <div className='h-screen font-gilroy pt-2 md:pt-0 px-4 md:px-0 flex gap-4 bg-[#FAFAFA] w-full justify-center'>
            <div className='flex flex-col min-w-[360px] md:w-[500px]! gap-6'>
                <Header />
                <main className='w-full font-gilroy'>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
