import React from 'react'
import BannerImg from "../../assets/4547829.jpg"
import { GrSecure } from "react-icons/gr"
import { IoFastFood } from "react-icons/io5"
import { GiFoodTruck } from "react-icons/gi"
import { MdOutlinePayment } from "react-icons/md"

const Banner = () => {
    return (
        <div className='min-h-[550px] flex justify-center items-center py-12 sm:py-0'>
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">

                    {/* Image */}
                    <div data-aos="zoom-in" className="w-full flex justify-center">
                        <img
                            src={BannerImg}
                            alt="Banner Img"
                            className="max-w-[400px] w-full h-[350px] object-cover rounded-xl" 
                        />
                    </div>

                    {/* Text Content */}
                    <div className='flex flex-col justify-center gap-6 sm:pt-0'>
                        <h1
                            data-aos="fade-up"
                            className='text-3xl sm:text-4xl font-bold'>
                            Winter Sale upto 50% off
                        </h1>
                        <p className="text-sm text-gray-500 tracking-wide leading-5">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium quae minus, unde, recusandae officia aliquid iste odit explicabo eaque error ipsam aperiam molestiae velit necessitatibus iusto totam perferendis assumenda dolores.
                        </p>

                        {/* Features */}
                        <div className='flex flex-col gap-4'> {/* ✅ FIXED: was flex-column */}
                            <div data-aos="fade-up" className='flex items-center gap-4'>
                                <GrSecure className="h-12 w-12 shadow-sm p-4 rounded-full bg-violet-100 dark:bg-violet-400" />
                                <p>Quality Products</p>
                            </div>
                            <div data-aos="fade-up" className="flex items-center gap-4">
                                <IoFastFood className='h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100 dark:bg-orange-400' />
                                <p>Fast Delivery</p>
                            </div>
                            <div data-aos="fade-up" className="flex items-center gap-4">
                                <MdOutlinePayment className='h-12 w-12 shadow-sm p-4 rounded-full bg-green-100 dark:bg-green-400' /> {/* ✅ different icon */}
                                <p>Easy Payment Methods</p>
                            </div>
                            <div data-aos="fade-up" className="flex items-center gap-4">
                                <GiFoodTruck className='h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100 dark:bg-yellow-400' />
                                <p>Get Offers</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Banner