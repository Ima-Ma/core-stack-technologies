import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

// Imports
import Navbar from './components/Navbar'; 
import HeroSection from './pages/HeroSection';
import ServicesSection from './pages/ServicesSection';
import WorkSection from './pages/WorkSection';
import ContactSection from './pages/ContactSection';
import BlogSection from './pages/BlogSection'; // Create this file
import TechMarquee from './components/TechMarquee';

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState('Home');
  const { scrollYProgress } = useScroll();

  // Simple intersection logic for Navbar highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'work', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for better timing

      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            // Capitalize first letter to match your Navbar props
            setActiveSection(id.charAt(0).toUpperCase() + id.slice(1));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-white transition-colors duration-500">
      {/* Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Hero Section */}
      <section id="home" className="min-h-screen">
        <HeroSection />
      </section>


      {/* Services Section */}
      <section id="services" className="min-h-screen bg-[#f8f9fa]">
        <TechMarquee/>
        <ServicesSection />
      </section>

      {/* Work Section */}
      <section id="work" className="min-h-screen bg-[#030712]">
        <WorkSection />
      </section>
<section id="blog" className="min-h-screen bg-white">
  <BlogSection />
</section>
      {/* Contact Section */}
      <section id="contact" className="min-h-screen bg-black text-white">
        <ContactSection />
      </section>

      {/* Simple Progress Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-xs px-6">
        <div className="h-1 w-full bg-black/10 rounded-full overflow-hidden">
          <motion.div 
            style={{ scaleX: scrollYProgress }} 
            className="h-full bg-blue-500 origin-left" 
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;