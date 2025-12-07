  import React from 'react';
  import HeroIllustration from '../assets/Mindwave-Illustration.jpg';
  import CustomButton from './CustomButton';
    const HeroSection = () => {
        const scrollHandler = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
        };
    return (
    <section className="bg-white rounded-2xl shadow-xl overflow-hidden 
    px-6 py-12 md:px-16  max-w-7xl mx-auto my-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
        <div className="md:w-1/2 w-full text-center md:text-left">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-4xl lg:text-6xl font-extrabold leading-tight mb-4 text-[#192476]">
          UNLOCK YOUR <span className='text-[#22cff1]'>CREATIVE</span> <span className='text-[#d231d6]'>FLOW</span>
          </h1>
          {/* Main Headline */}
          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg md:max-w-none mx-auto md:mx-0">
          Simplify your projects, collaborate effortlessly, and bring 
          ideas to life with our intuitive platform
          </p>
          {/* Sub-headline */}
          {/* CTA Buttons */}
            <div className="flex flex-col space-y-3 md:flex-row md:space-x-4 md:space-y-0 
              justify-center md:justify-start">
              <CustomButton className="text-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600
            hover:from-blue-700 hover:to-indigo-700 " onClick={scrollHandler}>
              Get Started
              </CustomButton>
              <CustomButton className="text-lg text-indigo-600 
            bg-white border-2 border-indigo-500
            hover:bg-indigo-50">
              Watch Demo
              </CustomButton>
            </div>
            {/* CTA Buttons */}
        </div>
            {/*Right Column*/}
            <div className="md:w-1/2 w-full flex justify-center md:justify-end">
            <img 
                src={HeroIllustration} 
                alt="Mindwave Project Management Illustration"
                className="w-full max-w-md md:max-w-none h-auto object-contain
                rounded-xl shadow-2xl transition-transform duration-500 hover:scale-[1.01]"/>
            </div>
            {/*Right Column*/}
      </div>
    </section>
    );
    };
export default HeroSection;