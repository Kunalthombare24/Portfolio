"use client";
import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const Navbar = () => {

    const sideMenuRef = useRef();
    const [isScroll, setIsScroll] = useState(false);

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    const closeMene = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    useEffect(() => {
        window.addEventListener('scroll', () => {
            if(scroll > 50){
                setIsScroll(setIsScroll(true))
            }else{
                setIsScroll(false)
            }
        })
    },[]);

    return (
        <>
            <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]'>
                <Image src={assets.header_bg_color} alt='' className='w-full' />
            </div>
            <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] mt-[-19] flex items-center justify-between z-501 ${isScroll ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm" : ""}`}>
                <a href="#top">
                    <Image src={assets.logo2} className='w-28 cursor-pointer mr-14' alt='' />
                </a>
                <ul className='hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50'>
                    <li><a href='#top'>Home</a></li>
                    <li><a href='#about'>About me</a></li>
                    <li><a href='#services'>Services</a></li>
                    <li><a href='#work'>My Work</a></li>
                    <li><a href='#contact'>Contact me</a></li>
                </ul>
                <div className='flex items-center gap-2'>
                    <button>
                        <Image src={assets.moon_icon} alt='' className='w-5' />
                    </button>
                    <a href="#contact" className='hidden lg:flex itmes-center gap-2 px-5 py-1 border border-gray-500 rounded-full ml-4' >Contact <Image src={assets.arrow_icon} alt='' className='w-3 h-3 mt-2' /> </a>
                    <button onClick={openMenu} className='block md:hidden ml-3'>
                      <Image src={assets.menu_black} alt='' className='w-5' />
                    </button>

                    {/* Mobile Menue */}

                    <ul ref={sideMenuRef} className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom w-64 z-50 h-screen bg-rose-50 transition duration-500'>
                        <div onClick={closeMene} className='absolute right-6 top-6'>
                            <Image src={assets.close_black} alt='' className='w-4 cursor-pointer' />
                        </div>
                        <li><a onClick={closeMene} href='#top'>Home</a></li>
                        <li><a onClick={closeMene} href='#about'>About me</a></li>
                        <li><a onClick={closeMene} href='#services'>Services</a></li>
                        <li><a onClick={closeMene} href='#work'>My Work</a></li>
                        <li><a onClick={closeMene} href='#contact'>Contact me</a></li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default Navbar