import React from 'react';
import HeroSection from '@components/sections/HeroSection';
import AboutSection from '@components/sections/AboutSection';
import ServicesSection from '@components/sections/ServicesSection';
import ProjectsSection from '@components/sections/ProjectsSection';
import WhyChooseUs from '@components/sections/WhyChooseUs';
import ProcessSection from '@components/sections/ProcessSection';
import InsightsSection from '@components/sections/InsightsSection';
import LocationSection from '@components/sections/LocationSection';
import ContactSection from '@components/sections/ContactSection';

export default function Home() {
  return (
    <div className="page-enter">
      {/* 1. Full-screen Luxury Apartment Hero */}
      <HeroSection />

      {/* 2. About the Studio */}
      <AboutSection />

      {/* 3. Seven Signature Design Services */}
      <ServicesSection />

      {/* 4. Featured Portfolio Projects Gallery */}
      <ProjectsSection />

      {/* 5. Client Perspectives · Verified Google Reviews */}
      <WhyChooseUs />

      {/* 6. Design Process Timeline */}
      <ProcessSection />

      {/* 7. Interior Design Insights & Blog */}
      <InsightsSection />

      {/* 8. Studio Location, Google Map & Directions */}
      <LocationSection />

      {/* 9. Booking Consultation Form */}
      <ContactSection />
    </div>
  );
}
