import React from 'react';
import HeroSection from '@components/sections/HeroSection';
import AboutSection from '@components/sections/AboutSection';
import ProjectsSection from '@components/sections/ProjectsSection';
import InstagramReelsSection from '@components/sections/InstagramReelsSection';
import BeforeAfterSection from '@components/sections/BeforeAfterSection';
import DesignJourneySection from '@components/sections/DesignJourneySection';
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

      {/* 4. Behind The Designs — Watch Our Latest Creations (Instagram Reels Showcase) */}
      <InstagramReelsSection />

      {/* 5. From Ordinary to Extraordinary (Before & After Interior Transformation) */}
      <BeforeAfterSection />

      {/* 5. The SRI SANA Design Journey (New Interactive 6-Stage Roadmap) */}
      <DesignJourneySection />

      {/* 6. Simplified Customer Reviews (Genuine Verified Google Reviews) */}
      <WhyChooseUs />

      {/* 7. Studio Location, Google Map & Directions (Kept Unchanged) */}
      <LocationSection />

      {/* 8. Consultation Booking & Lead Generation Platform (Kept Unchanged) */}
      <ContactSection />
    </div>
  );
}
