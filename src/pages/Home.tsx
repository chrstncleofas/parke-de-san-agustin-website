import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import SiteMapSection from '../components/SiteMapSection';
import ContactSection from '../components/ContactSection';

const Home: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      {/* Visual separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-park-gold/20 to-transparent" />
      <ServicesSection />
      {/* Visual separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-park-gold/20 to-transparent" />
      <SiteMapSection />
      {/* Visual separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-park-gold/20 to-transparent" />
      <ContactSection />
    </main>
  );
};

export default Home;
