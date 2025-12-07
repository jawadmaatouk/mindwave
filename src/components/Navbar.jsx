  import React, { useState } from 'react';
  import CustomButton from './CustomButton'
    const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    // Define Colors
    const neonBlueText = 'hover:text-[#22cff1]';
    const neonPurpleLine = 'bg-[#d231d6]';
    // Define Colors
    const NavItem = ({ href, children }) => (
      <li className='relative group'>
        <a 
          href={href}
          className={`text-gray-700 ${neonBlueText} font-medium transition duration-300`}
        >
          {children}
        </a>
        {/* Hover UnderLine Effect*/}
        <span 
          className={`absolute bottom-0 left-0 h-[2px] ${neonPurpleLine} w-0 
          group-hover:w-full transition-all duration-300`}
        />
        {/* Hover UnderLine Effect*/}
      </li>
    );
    return (
      <nav className='bg-white shadow-md px-4 py-4'>
        <div className='container mx-auto flex justify-between items-center'>
          {/* Logo */}
          <h1 className='text-2xl font-bold'>
            <span className='text-[#22cff1]'>Mind</span>
            <span className='text-[#d231d6]'>wave</span>
          </h1>
          {/* Logo */}
          <ul className='hidden md:flex space-x-8 items-center'>
            <NavItem href="#home">Home</NavItem>
            <NavItem href="#services">Services</NavItem>
            <NavItem href="#process">Process</NavItem>
            <NavItem href="#about">About</NavItem>
            <NavItem href="#contact">Contact</NavItem>
          </ul>
          <CustomButton className='hidden md:block px-5 py-2 border-2 
            bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg'>
            Get Started
          </CustomButton>
          {/* Mobile Menu Button */}
          <div className='md:hidden'>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              ) : (
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                </svg>
              )}
            </button>
          </div>
        </div>
        {isOpen && (
          <ul className='md:hidden flex flex-col space-y-4 mt-4 px-4'>
            <li><a href="#home" className='text-gray-700 hover:text-[#22cff1]'>Home</a></li>
            <li><a href="#services" className='text-gray-700 hover:text-[#22cff1]'>Services</a></li>
            <li><a href="#process" className='text-gray-700 hover:text-[#22cff1]'>Process</a></li>
            <li><a href="#about" className='text-gray-700 hover:text-[#22cff1]'>About</a></li>
            <li><a href="#contact" className='text-gray-700 hover:text-[#22cff1]'>Contact</a></li>
            <li>
              <CustomButton className='w-full px-5 py-2 border-2 
                bg-gradient-to-r from-blue-600 to-indigo-600 text-white 
                hover:shadow-lg'>
                Get Started
              </CustomButton>
            </li>
          </ul>
        )}
          {/* Mobile Menu Button */}
      </nav>
    )
  }
export default Navbar;

