  import React from 'react';
  import PageSection from './PageSection';
  import ServicesIllustration from '../assets/services-illustration-full.png'; 
  const ServiceCard = ({ title, description, colorClass }) => { 
    const titleColor = colorClass || 'text-gray-900'; 
    return (
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center 
          transition duration-300 transform hover:scale-[1.03] hover:shadow-2xl">
            <h3 className={`text-3xl font-bold mb-4 ${titleColor}`}>
                {title}
            </h3>
            <p className="text-lg text-gray-700">
                {description}
            </p>
      </div>
    );
};
const ServicesSection = () => {
  //(Custom Colors)
    const neonBlue = "text-[#22cff1]";
    const indigo = "text-indigo-600";
    const neonPurple = "text-[#d231d6]";
  //(Custom Colors)
  return (
    <PageSection id="services" className="bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#192476]">
          Our Core Focus
        </h2>
        <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
          We turn complexity into clarity through three main pillars.
        </p>
      </div>
    <div className="mb-12 rounded-xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
    <img 
    src={ServicesIllustration} 
    alt="Simplify, Collaborate, Innovate Icons" 
    className="w-full h-auto object-cover" 
    />
    </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
        <ServiceCard 
          title="Simplify" 
          description="Consolidate complex workflows into intuitive, single-view dashboards, reducing clutter and decision fatigue."
          colorClass={neonBlue}/>
        <ServiceCard 
          title="Collaborate" 
          description="Enable seamless real-time communication and document sharing across your team, regardless of location."
          colorClass={indigo}/>
        <ServiceCard 
          title="Innovate" 
          description="Foster a culture of creativity with tools designed for rapid prototyping, feedback loops, and idea generation."
          colorClass={neonPurple}/>
      </div>
    </PageSection>
  );
};
export default ServicesSection;