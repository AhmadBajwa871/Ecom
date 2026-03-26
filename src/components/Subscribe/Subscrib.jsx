import React from 'react'

const Subscrib = () => {
  return (
    <div data-aos="zoom-in" className='mb-20 bg-slate-700 dark:bg-gray-800'>
        <div className="container mx-auto px-4 py-10">
            <div className="space-y-6 max-w-xl mx-auto">
                <h1 className='text-2xl text-white text-center sm:text-4xl font-semibold'>
                    Get Notified About New Products
                </h1>
                <p className='text-gray-300 text-center text-sm'>
                    Subscribe to our newsletter and get the latest updates on new arrivals and exclusive offers.
                </p>

                <div className='flex flex-col sm:flex-row items-center gap-3 w-full'>
                    <input
                        type="email"
                        data-aos="fade-up"
                        placeholder='Enter Your Email'
                        className='w-full p-3 rounded-full bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary'
                        // ✅ added bg-white so input is visible on dark background
                    />
                    <button
                        data-aos="fade-up"
                        className='bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 px-6 rounded-full hover:scale-105 duration-200 whitespace-nowrap w-full sm:w-auto'>
                        Subscribe
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Subscrib