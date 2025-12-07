  import React from 'react';
  import PageSection from './PageSection';
    const Footer = () => {
    const neonBlue = "#22cff1";
    const neonPurple = "#d231d6";
    return (
        <PageSection className="bg-gray-800 text-white py-10 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="text-center md:text-left">
            <h1 className='text-2xl font-bold mb-2'>
                <span style={{color: neonBlue}}>Mind</span>
                <span style={{color: neonPurple}}>wave</span>
            </h1>
            <p className="text-sm text-gray-400">
                &copy; {new Date().getFullYear()} Mindwave Inc. All rights reserved.
            </p>
            </div>
            <ul className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm text-gray-400">
            <li>
                <a href="#services" className="hover:text-white transition">Services</a>
            </li>
            <li>
                <a href="#about" className="hover:text-white transition">About</a>
            </li>
            <li>
                <a href="#" className="hover:text-white transition">Process</a>
            </li>
            <li>
                <a href="#" className="hover:text-white transition">Contact</a>
            </li>
            </ul>
        </div>
        </PageSection>
    );
    };
export default Footer;