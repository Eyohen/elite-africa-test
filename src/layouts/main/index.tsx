import { Outlet } from 'react-router';
import Header from './header';

export default function MainLayout() {
    return (
        <div className='h-screen font-gilroy pt-2 md:pt-0 px-4 md:px-0 flex flex-col gap-4 bg-[#FAFAFA]'>
            <Header />

            <main className='w-full font-gilroy'>
                <Outlet />
            </main>
        </div>
    );
}
