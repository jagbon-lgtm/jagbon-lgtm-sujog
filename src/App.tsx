import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Collections } from './pages/Collections';
import { OurInspiration } from './pages/OurInspiration';
import { VisitUs } from './pages/VisitUs';
import { ContactUs } from './pages/ContactUs';

// SEO Manager Component to dynamically set Title & Meta Description on Route Change
const SEOManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    let title = "SUJOG | Bengali Sarees, Kurtis and Accessories in Mahavir Enclave";
    let description = "Visit SUJOG in Bengali Colony, Mahavir Enclave, New Delhi, for Bengali sarees, daily-wear kurtis, festive collections, artificial jewellery and matching accessories.";

    if (location.pathname === '/collections') {
      title = "Our Collections | SUJOG";
      description = "Explore Bengali sarees, kurtis, festive wear, artificial jewelry and matching accessories available at SUJOG in Mahavir Enclave, New Delhi.";
    } else if (location.pathname === '/our-inspiration') {
      title = "Our Inspiration | SUJOG Boutique";
      description = "Inspired by Sree Sree Thakur Anukulchandra and blessed by Pujyapad Sree Sree Acharyadev, Satsang Deoghar. Learn about the guiding light behind SUJOG.";
    } else if (location.pathname === '/visit-us') {
      title = "Visit Us | SUJOG Boutique";
      description = "Find location, directions, opening hours and contact details for SUJOG Boutique in Bengali Colony, Mahavir Enclave Part-1, New Delhi.";
    } else if (location.pathname === '/contact-us') {
      title = "Contact Us | SUJOG Boutique";
      description = "Get in touch with SUJOG Boutique for inquiries about Bengali sarees, kurtis, festive wear and accessories.";
    }

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', description);
      document.head.appendChild(metaDesc);
    }
  }, [location]);

  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <SEOManager />
      <div className="flex flex-col min-h-screen bg-[#FAF7F2] font-sans antialiased text-[#2D3748]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/our-inspiration" element={<OurInspiration />} />
            <Route path="/visit-us" element={<VisitUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
