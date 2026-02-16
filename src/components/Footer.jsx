import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* Left Section */}
            <div>
                <img className='mb-5 w-40' src={assets.logo} alt="" />
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>Healify makes booking doctor appointments simple, fast, and reliable. Browse verified specialists, check availability, and schedule visits with ease. We are committed to connecting patients with quality healthcare while ensuring convenience, security, and a seamless experience for everyone, anytime and anywhere.</p>
            </div>
            {/* Middle Section */}
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact us</li>
                    <li>Privacy Policy</li> 
                </ul>
            </div>
            {/* Right Section */}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+91-8010225577</li>
                    <li>labhesh.bhandari@gmail.com</li>
                </ul>
            </div>
        </div>
        <div>
            {/* Copyright */}
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2026@ Healify - All Rights Reserved</p>
            </div>
        </div>
    </div>
  )
}

export default Footer