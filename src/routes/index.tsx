import MainLayout from '@/layouts/main';
import Home from '@/pages/home';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';

const History = lazy(() => import('@/pages/history'));
const About = lazy(() => import('@/pages/about'));
const Transfer = lazy(() => import('@/pages/transfer'));
export default function AppRoutes() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path='/' element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path='history' element={<History />} />
                    <Route path='about' element={<About />} />
                    <Route path='transfer' element={<Transfer />} />
                </Route>
            </Routes>
        </Suspense>
    );
}
