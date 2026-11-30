import React from 'react';
import HeroSection from '@components/sections/HeroSection';
import AboutSection from '@components/sections/AboutSection';
import ProjectsSection from '@components/sections/ProjectsSection';
import ServicesSection from '@components/sections/ServicesSection';
import DesignJourneySection from '@components/sections/DesignJourneySection';
import ThreeDToRealitySection from '@components/sections/ThreeDToRealitySection';
import WhyChooseUs from '@components/sections/WhyChooseUs';
import LocationSection from '@components/sections/LocationSection';
import ContactSection from '@components/sections/ContactSection';

export default function Home() {
  return (
    <div className="page-enter">
      {/* 1. Powerful Cinematic Hero Section (Official Villa Video Unchanged) */}
      <HeroSection />

      {/* 2. Updated Company Introduction (Split Image/Text, Verified Google Rating) */}
      <AboutSection />

      {/* 3. Featured Interior Design Projects (Digital Showroom) */}
      <ProjectsSection />

      {/* 4. Provided Services (7 Verified Disciplines) */}
      <ServicesSection />

      {/* 5. The SRI SANA Design Journey (New Interactive 6-Stage Roadmap) */}
      <DesignJourneySection />

      {/* 6. Section Immediately After Specialized Interior (Kept Unchanged) */}
      <ThreeDToRealitySection />

      {/* 7. Simplified Customer Reviews (Genuine Verified Google Reviews) */}
      <WhyChooseUs />

      {/* 8. Studio Location, Google Map & Directions (Kept Unchanged) */}
      <LocationSection />

      {/* 9. Consultation Booking & Lead Generation Platform (Kept Unchanged) */}
      <ContactSection />
    </div>
  );
}
