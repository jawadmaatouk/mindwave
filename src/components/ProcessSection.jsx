  import React from 'react';
  import PageSection from './PageSection';
  const ProcessSection = () => {
    // Custom Collors
    const neonBlueClass = "text-[#22cff1] border-[#22cff1]";
    const neonPurpleClass = "text-[#d231d6] border-[#d231d6]";
    const shadowBlueClass = "shadow-lg shadow-[#22cff1]/40";
    const shadowPurpleClass = "shadow-lg shadow-[#d231d6]/40";
    const textDark = "text-gray-900";
    const textMedium = "text-gray-600";
    // Custom Collors
    return (
      <PageSection id="process" className="bg-gray-100 py-20">
        <div className="text-center mb-16">
          <h2 className={`text-5xl font-extrabold text-[#192476]`}>
            Our 4-Step Process
          </h2>
                <p className={`mt-4 text-xl ${textMedium} max-w-3xl mx-auto`}>
                    We turn complex challenges into clear, actionable steps for guaranteed results.
                </p>
            </div>
            <div className="max-w-4xl mx-auto">
                <div className="flex relative items-start pb-12">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full border-4 bg-white shadow-lg 
                    font-bold text-lg flex items-center justify-center relative z-10 
                    ${neonBlueClass} ${shadowBlueClass}`}>
                        1
                    </div>
                    <div className="flex-grow pl-6 pt-1">
                        <h3 className={`text-3xl font-bold mb-2 ${textDark}`}>1. Discover & Map</h3>
                        <p className={`text-lg max-w-2xl ${textMedium}`}>
                        We start by deeply understanding your current workflows, identifying friction points, and mapping out the ideal simplified process.
                        </p>
                    </div>
                </div>
                <div className="flex relative items-start pb-12">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full border-4 bg-white shadow-lg 
                      font-bold text-lg flex items-center justify-center relative z-10 
                      ${neonPurpleClass} ${shadowPurpleClass}`}>
                        2
                    </div>
                    <div className="flex-grow pl-6 pt-1">
                        <h3 className={`text-3xl font-bold mb-2 ${textDark}`}>2. Prototype & Align</h3>
                        <p className={`text-lg max-w-2xl ${textMedium}`}>
                            We rapidly build a functioning prototype and align with your team through focused feedback loops, ensuring perfect fit and consensus.
                        </p>
                    </div>
                </div>
                <div className="flex relative items-start pb-12">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full border-4 bg-white shadow-lg 
                    font-bold text-lg flex items-center justify-center relative z-10 
                    ${neonBlueClass} ${shadowBlueClass}`}>
                        3
                    </div>
                    <div className="flex-grow pl-6 pt-1">
                        <h3 className={`text-3xl font-bold mb-2 ${textDark}`}>3. Integrate & Deploy</h3>
                        <p className={`text-lg max-w-2xl ${textMedium}`}>
                            The solution is seamlessly integrated with existing tools, followed by controlled deployment and comprehensive team training.
                        </p>
                    </div>
                </div>
                <div className="flex relative items-start pb-12">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full border-4 bg-white shadow-lg 
                    font-bold text-lg flex items-center justify-center relative z-10 
                    ${neonPurpleClass} ${shadowPurpleClass}`}>
                        4
                    </div>
                    <div className="flex-grow pl-6 pt-1">
                        <h3 className={`text-3xl font-bold mb-2 ${textDark}`}>4. Evolve & Scale</h3>
                        <p className={`text-lg max-w-2xl ${textMedium}`}>
                            Our partnership doesn't end at launch. We continuously monitor performance, gather metrics, and scale the solution based on your evolving needs.
                        </p>
                    </div>
                </div>
            </div>
        </PageSection>
    );
};
export default ProcessSection;