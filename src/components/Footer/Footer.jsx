import React, { useState } from 'react'
import { FiShoppingBag } from 'react-icons/fi'
import { FaMapLocationDot } from 'react-icons/fa6'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'  // ✅ Twitter moved to fa6
import { IoCall, IoMail } from 'react-icons/io5'

const FooterLinks = [
    { title: "Home", link: "/#" },
    { title: "About", link: "/#about" },
    { title: "Contact", link: "/#contact" },
    { title: "Blog", link: "/#blog" },
]

const FooterLinks2 = [
    { title: "Privacy Policy", link: "/#" },
    { title: "Terms & Conditions", link: "/#" },
    { title: "FAQ", link: "/#" },
    { title: "Help Center", link: "/#" },
]

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = () => {
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <div className='text-white bg-[#212529]'>

            {/* Top Wave */}
            <div className='w-full overflow-hidden leading-none'>
                <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className='w-full'>
                    <path fill="#f3f4f6" d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
                </svg>
            </div>

            <div className="container mx-auto px-4">

                {/* Main Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-12">

                    {/* Column 1 - Brand */}
                    <div className="space-y-4">
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <FiShoppingBag size="28" className='text-primary' />
                            <span>ShopMe</span>
                        </h1>
                        <p className='text-gray-400 text-sm leading-6'>
                            Your one-stop shop for the latest trends and best deals. Quality products delivered fast to your doorstep.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3 pt-2">
                            <a href="#" aria-label="Instagram"
                                className='w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-lg transition-all duration-300 hover:bg-pink-600 hover:scale-110'>
                                <FaInstagram />
                            </a>
                            <a href="#" aria-label="Facebook"
                                className='w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-lg transition-all duration-300 hover:bg-blue-600 hover:scale-110'>
                                <FaFacebook />
                            </a>
                            <a href="#" aria-label="LinkedIn"
                                className='w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-lg transition-all duration-300 hover:bg-blue-500 hover:scale-110'>
                                <FaLinkedin />
                            </a>
                            <a href="#" aria-label="Twitter"
                                className='w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-lg transition-all duration-300 hover:bg-black hover:scale-110'>
                                <FaXTwitter />
                            </a>
                        </div>
                    </div>

                    {/* Column 2 - Quick Links */}
                    <div className="space-y-4">
                        <h1 className='text-lg font-bold border-b-2 border-primary pb-2 w-fit'>
                            Quick Links
                        </h1>
                        <ul className='flex flex-col gap-2'>
                            {FooterLinks.map((link) => (
                                <li key={link.title}>
                                    <a href={link.link}
                                        className='text-gray-400 hover:text-primary hover:translate-x-2 duration-300 inline-flex items-center gap-2 group text-sm'>
                                        <span className='w-0 group-hover:w-3 h-[2px] bg-primary transition-all duration-300'></span>
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 - Support */}
                    <div className="space-y-4">
                        <h1 className='text-lg font-bold border-b-2 border-primary pb-2 w-fit'>
                            Support
                        </h1>
                        <ul className='flex flex-col gap-2'>
                            {FooterLinks2.map((link) => (
                                <li key={link.title}>
                                    <a href={link.link}
                                        className='text-gray-400 hover:text-primary hover:translate-x-2 duration-300 inline-flex items-center gap-2 group text-sm'>
                                        <span className='w-0 group-hover:w-3 h-[2px] bg-primary transition-all duration-300'></span>
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4 - Newsletter & Contact */}
                    <div className="space-y-4">
                        <h1 className='text-lg font-bold border-b-2 border-primary pb-2 w-fit'>
                            Newsletter
                        </h1>
                        <p className='text-gray-400 text-sm'>
                            Subscribe to get the latest deals and offers.
                        </p>

                        {/* Subscribe Input */}
                        <div className='flex flex-col gap-2'>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='Your email address'
                                className='w-full p-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary border border-gray-600'
                            />
                            <button
                                onClick={handleSubscribe}
                                className='w-full py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:scale-105 duration-200'>
                                {subscribed ? '✅ Subscribed!' : 'Subscribe'}
                            </button>
                        </div>

                        {/* Contact Info */}
                        <div className='flex flex-col gap-3 pt-2'>
                            <div className="flex items-center gap-3 text-gray-400 hover:text-primary duration-200 cursor-pointer text-sm">
                                <FaMapLocationDot className='text-primary shrink-0' />
                                <p>Islamabad, Pakistan</p>
                            </div>
                            <div className='flex items-center gap-3 text-gray-400 hover:text-primary duration-200 cursor-pointer text-sm'>
                                <IoCall className='text-primary shrink-0' />
                                <p>+92 03315525004</p>
                            </div>
                            <div className='flex items-center gap-3 text-gray-400 hover:text-primary duration-200 cursor-pointer text-sm'>
                                <IoMail className='text-primary shrink-0' />
                                <p>support@shopme.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className='border-t border-gray-700' />

                {/* Bottom Bar */}
                <div className='flex flex-col sm:flex-row justify-between items-center py-4 gap-2 text-gray-500 text-sm'>
                    <p>© {new Date().getFullYear()} <span className='text-primary font-semibold'>ShopMe</span>. All rights reserved.</p>
                    <p>Made with ❤️ in Pakistan</p>
                </div>

            </div>
        </div>
    )
}

export default Footer;