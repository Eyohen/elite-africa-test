import { Zap, Code, Monitor } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
    return (
        <>
            <Helmet>
                <title>
                    About Elites Africa | Spend Stablecoins on Everyday Bills
                </title>
                <meta
                    name='description'
                    content='Elites Africa allows individuals to use stablecoins to pay for everyday bills such as airtime, data, electricity, TV subscriptions, and food. '
                />
            </Helmet>
            <div className='flex flex-col items-center grow-1 shrink-0 basis-0 self-stretch py-6 px-4'>
                <div className='flex flex-col w-full max-w-[600px] gap-8 items-center'>
                    {/* Hero Section */}
                    <div className='flex flex-col items-center text-center gap-4'>
                        <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center'>
                            <img
                                src='/icons/logo.svg'
                                alt='Elites Africa'
                                className='w-8 h-8'
                            />
                        </div>
                        <h1 className='text-black text-3xl font-bold'>
                            About Us
                        </h1>
                    </div>

                    {/* Main Card */}
                    <div className='w-full bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm'>
                        <div className='flex flex-col gap-6'>
                            {/* Mission Statement */}
                            <div className='flex gap-4 items-start'>
                                <div className='w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0'>
                                    <Zap className='w-5 h-5 text-blue-600' />
                                </div>
                                <div>
                                    <h2 className='text-lg font-semibold text-gray-900 mb-2'>
                                        Our Mission
                                    </h2>
                                    <p className='text-gray-600 leading-relaxed'>
                                        A super platform that allows anyone to
                                        pay for their bills — particularly those
                                        outside of Nigeria who want to pay the
                                        bills of their loved ones.
                                    </p>
                                </div>
                            </div>

                            <hr className='border-neutral-100' />

                            {/* Company Info */}
                            <div className='flex gap-4 items-start'>
                                <div className='w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0'>
                                    <Code className='w-5 h-5 text-green-600' />
                                </div>
                                <div>
                                    <h2 className='text-lg font-semibold text-gray-900 mb-2'>
                                        Elites Systems Solutions
                                    </h2>
                                    <p className='text-gray-600 leading-relaxed'>
                                        Elites Africa is a product of Elites
                                        Systems Solutions — a technology company
                                        that specializes in custom software
                                        development, sales of software, and IT
                                        equipment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Services Highlights */}
                    <div className='w-full grid grid-cols-1 sm:grid-cols-3 gap-4'>
                        <div className='bg-blue-50 rounded-xl p-4 text-center'>
                            <div className='w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <Zap className='w-5 h-5 text-blue-600' />
                            </div>
                            <p className='text-sm font-medium text-gray-800'>
                                Bill Payments
                            </p>
                        </div>
                        <div className='bg-green-50 rounded-xl p-4 text-center'>
                            <div className='w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <Code className='w-5 h-5 text-green-600' />
                            </div>
                            <p className='text-sm font-medium text-gray-800'>
                                Software Development
                            </p>
                        </div>
                        <div className='bg-purple-50 rounded-xl p-4 text-center'>
                            <div className='w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3'>
                                <Monitor className='w-5 h-5 text-purple-600' />
                            </div>
                            <p className='text-sm font-medium text-gray-800'>
                                IT Equipment
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
