import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection";
import ProcessSection from "./components/ProcessSection";
import ContactSection from "./components/ContactSection";
function App() {
  return(
<div className="">
  <Navbar />
  <HeroSection/>
  <ServicesSection/>
  <AboutSection/>
  <ProcessSection/>
  <ContactSection/>
  <Footer/>
</div>
  )
}
export default App;