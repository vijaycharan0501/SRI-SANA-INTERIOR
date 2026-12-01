import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from '@components/ui/FloatingWhatsApp';
import { useScrollToTop, usePageSEO } from '@hooks/index';

export default function Layout({ children }) {
  useScrollToTop();
  usePageSEO();
  const { pathname } = useLocation();
  const isServices = pathname === '/services';

  return (
    <div className={`flex flex-col min-h-screen ${isServices ? 'bg-[#292724] text-[#F5F1E9]' : 'bg-[#F5F0E8] text-[#242424]'}`}>
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
