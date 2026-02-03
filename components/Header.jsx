import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-3 mt-[32]'>
        <div>
            <Image src={assets.codding} alt='' className='rounded-full w-32' />
        </div>

        <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo'>Hi! I'm Kunal Thombare <Image src={assets.hand_icon} alt='' className='w-6' /> </h3>
        <h1 className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo'>Full Stack Developer</h1>
        <p className='max-w-2xl max-auto font-Ovo'>I am Full Stack Developer from India</p>

        <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
            <a href="#contact" className='px-6 py-2 border border-white rounded-full bg-black text-white flex items-center gap-2' >contact me <Image src={assets.right_arrow_white} alt='' className='w-4'/> </a>
            <a href="/sample-resume.pdf" download className='px-6 py-2 border rounded-full border-gray-500 flex items-center gap-2' >my resume <Image src={assets.download_icon} alt='' className='w-4'/> </a>
        </div>
    </div>
  )
}

export default Header