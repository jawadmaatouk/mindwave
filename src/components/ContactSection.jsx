  import React from 'react';
  import PageSection from './PageSection';
  const ContactSection = () => {
    // Custom Colors
    const neonBlueClass = "text-[#22cff1]"; 
    const neonPurpleHover = "hover:bg-[#d231d6]";
    // Custom Colors
    return (
        <PageSection id="contact" className="bg-white py-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-[#192476]">
            Ready to Start?
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          Let's discuss how Mindwave can simplify your next project. Send us a quick note!
          </p>
            </div>
              <div className="max-w-xl mx-auto p-8 sm:p-12 rounded-xl bg-gray-50 shadow-lg border border-gray-200">
                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                        <input 
                            type="text" 
                            id="name"
                            placeholder="Full Name" 
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:border-[#22cff1] focus:ring-1 focus:ring-[#22cff1] focus:outline-none transition duration-300"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input 
                            type="email" 
                            id="email"
                            placeholder="your.email@example.com" 
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:border-[#22cff1] focus:ring-1 focus:ring-[#22cff1] focus:outline-none transition duration-300"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                        <textarea 
                            id="message"
                            placeholder="I'm interested in..." 
                            rows="4"
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:border-[#22cff1] focus:ring-1 focus:ring-[#22cff1] focus:outline-none transition duration-300 resize-none"
                        ></textarea>
                    </div>
                    <button 
                        type="submit" 
                        className={`w-full py-3 mt-4 text-lg font-bold rounded-lg transition duration-300 
                        bg-[#22cff1] text-gray-950 shadow-md shadow-[#22cff1]/30 
                        ${neonPurpleHover} hover:text-white`}>
                        Send Message
                    </button>
                    <div className="text-center pt-4 border-t border-gray-200">
                        <p className="text-sm text-gray-500">
                            Or reach us directly via email: 
                            <a href="mailto:contact@mindwave.com" className={`font-semibold ml-1 ${neonBlueClass} hover:text-[#d231d6] transition`}>
                                contact@mindwave.com
                            </a>
                        </p>
                    </div>
                </form>
            </div>
        </PageSection>
    );
};

export default ContactSection;