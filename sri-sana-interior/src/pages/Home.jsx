import React from 'react';
import HeroSection from '@components/sections/HeroSection';
import AboutSection from '@components/sections/AboutSection';
import ProjectsSection from '@components/sections/ProjectsSection';
import ThreeDToRealitySection from '@components/sections/ThreeDToRealitySection';
import ServicesSection from '@components/sections/ServicesSection';
import WhyChooseUsSection from '@components/sections/WhyChooseUsSection';
import WhyChooseUs from '@components/sections/WhyChooseUs';
import InsightsSection from '@components/sections/InsightsSection';
import LocationSection from '@components/sections/LocationSection';
import ContactSection from '@components/sections/ContactSection';

export default function Home() {
  return (
    <div className="page-enter">
      {/* 1. Powerful Cinematic Hero Section with Official Identity */}
      <HeroSection />

      {/* 2. Clear Headline & Short Business Introduction */}
      <AboutSection />

      {/* 3. Featured Interior Design Projects (Digital Showroom) */}
      <ProjectsSection />

      {/* 4. Services Overview (All Seven Architectural Disciplines) */}
      <ServicesSection />

      {/* 5. Our Design-to-Execution Process (3D to Reality & Approval Gate) */}
      <ThreeDToRealitySection />

      {/* 6. Material and Craftsmanship Highlights */}
      <WhyChooseUsSection />

      {/* 7. Client Perspectives (Verified Google Maps Reviews) */}
      <WhyChooseUs />

      {/* 8. Studio Journal & Design Perspectives */}
      <InsightsSection />

      {/* 9. Studio Location, Google Map & Directions */}
      <LocationSection />

      {/* 10. Consultation Booking & Lead Generation Platform */}
      <ContactSection />
    </div>
  );
}
