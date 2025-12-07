  import React from 'react';
  import PageSection from './PageSection';
  import Lottie from "react-lottie-player";
  import teamAnimationData from '../assets/Businessteam.json'; 
    const AboutSection = () => {
    return (
      <PageSection id="about" className="bg-gray-50">
      <div className="text-center mb-16">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-[#192476]">
      Who We Are
      </h2>
      <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
      We are the architects of simplification, focused on delivering clarity.
      </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          <div className="md:w-6/12 w-full order-1 md:order-2">
              {/* Animation */}
            <div className="mx-auto max-w-sm md:max-w-md">
                <Lottie 
                animationData={teamAnimationData}
                loop
                play
                style={{ height: 400 }}
                />
            </div>
              {/* Animation */}
            </div>
            <div className="md:w-6/12 w-full order-2 md:order-1 text-center md:text-left space-y-6">
            <h3 className="text-3xl font-bold text-[#95ade0]">
                Our Vision: Technology Made Human
            </h3>
            <p className="text-lg text-slate-700">
                We started Mindwave with one goal: to eliminate the friction between innovative ideas and execution. We believe the best technology should disappear into the background, allowing teams to focus entirely on their creative output.
            </p>
            <p className="text-lg text-slate-700">
                Our platform is built on the principles of **clarity**, **simplicity**, and **seamless integration**. We empower teams across all industries to move faster, communicate better, and ultimately, achieve more together.
            </p>
            <a href="#contact" className="inline-block mt-4 text-lg font-semibold text-indigo-600 hover:text-indigo-800 transition">
                Join Our Mission →
            </a>
            </div>
        </div>
        </PageSection>
    );
    };
export default AboutSection;