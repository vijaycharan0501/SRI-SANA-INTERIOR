import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@context/AppContext';
import Layout from '@components/layout/Layout';
import BrandIntroSplash from '@components/ui/BrandIntroSplash';

// Pages
import Home           from '@pages/Home';
import About          from '@pages/About';
import Services       from '@pages/Services';
import ServiceDetail  from '@pages/ServiceDetail';
import Projects       from '@pages/Projects';
import ProjectDetail  from '@pages/ProjectDetail';
import DesignToReality from '@pages/DesignToReality';
import Showcase3D     from '@pages/Showcase3D';
import Process        from '@pages/Process';
import Testimonials   from '@pages/Testimonials';
import Blog           from '@pages/Blog';
import BlogPost       from '@pages/BlogPost';
import Contact        from '@pages/Contact';
import AdminDashboard from '@pages/admin/AdminDashboard';
import NotFound       from '@pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <BrandIntroSplash />
      <Router>
        <Layout>
          <Routes>
            <Route path="/"                  element={<Home />} />
            <Route path="/about"             element={<About />} />
            <Route path="/services"          element={<Services />} />
            <Route path="/services/:id"      element={<ServiceDetail />} />
            <Route path="/projects"          element={<Projects />} />
            <Route path="/projects/:slug"    element={<ProjectDetail />} />
            <Route path="/design-to-reality" element={<DesignToReality />} />
            <Route path="/showcase-3d"       element={<Showcase3D />} />
            <Route path="/process"           element={<Process />} />
            <Route path="/testimonials"      element={<Testimonials />} />
            <Route path="/blog"              element={<Blog />} />
            <Route path="/blog/:slug"        element={<BlogPost />} />
            <Route path="/contact"           element={<Contact />} />
            <Route path="/admin"             element={<AdminDashboard />} />
            <Route path="*"                  element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}
