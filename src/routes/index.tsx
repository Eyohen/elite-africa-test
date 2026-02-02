import MainLayout from '@/layouts/main';
import Home from '@/pages/home';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';

const History = lazy(() => import('@/pages/history'));
const About = lazy(() => import('@/pages/about'));
const Transfer = lazy(() => import('@/pages/transfer'));
const Data = lazy(() => import('@/pages/data'));
const Electricity = lazy(() => import('@/pages/electricity'));
const CableTV = lazy(() => import('@/pages/cabletv'));
const Chowdeck = lazy(() => import('@/pages/chowdeck'));
const Airtime = lazy(() => import('@/pages/airtime'));
const Signup = lazy(() => import('@/pages/auth/signup'));
const Signin = lazy(() => import('@/pages/auth/signin'));
const VerifySignupEmail = lazy(() => import('@/pages/auth/verify-email'));

export default function AppRoutes() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path='/' element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path='history' element={<History />} />
                    <Route path='about' element={<About />} />
                    <Route path='transfer' element={<Transfer />} />
                    <Route path='data' element={<Data />} />
                    <Route path='electricity' element={<Electricity />} />
                    <Route path='tv' element={<CableTV />} />
                    <Route path='chowdeck' element={<Chowdeck />} />
                    <Route path='airtime' element={<Airtime />} />
                    <Route path='signup' element={<Signup />} />
                    <Route path='signin' element={<Signin />} />
                    <Route
                        path='verify-email'
                        element={<VerifySignupEmail />}
                    />
                </Route>
            </Routes>
        </Suspense>
    );
}
