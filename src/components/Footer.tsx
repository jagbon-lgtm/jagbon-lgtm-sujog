import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../config';
import { PrivacyModal } from './PrivacyModal';

export const Footer: React.FC = () => {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0B201B] text-[#FAF7F2] border-t-4 border-[#C5A059] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#C5A059]/30">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-auto flex items-center justify-center">
                <img 
                  src={siteConfig.logoUrl} 
                  alt="SUJOG Boutique Official Logo" 
                  className="h-10 w-auto object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-cinzel text-3xl font-bold tracking-wider text-[#FAF7F2]">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="font-bengali text-base text-[#C5A059]">
              {siteConfig.bengaliTagline}
            </p>
            <p className="text-xs text-gray-300 italic font-light">
              "{siteConfig.englishTagline}"
            </p>
          </div>

          {/* Store Address */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1.5">
              Boutique Address
            </h4>
            <a 
              href={siteConfig.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start space-x-2 text-xs text-gray-300 leading-relaxed hover:text-[#C5A059] transition-colors group"
            >
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span>{siteConfig.address.fullText}</span>
            </a>
            <p className="text-xs text-gray-400">
              <strong className="text-gray-200">Hours:</strong> {siteConfig.openingHours}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1.5">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <Link to="/" className="hover:text-[#C5A059] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#C5A059] transition-colors">
                  Our Collection
                </Link>
              </li>
              <li>
                <Link to="/our-inspiration" className="hover:text-[#C5A059] transition-colors">
                  Inspiration
                </Link>
              </li>
              <li>
                <Link to="/visit-us" className="hover:text-[#C5A059] transition-colors">
                  Visit Us
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-[#C5A059] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => setIsPrivacyOpen(true)}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-gray-400 underline decoration-dotted"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Socials */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C5A059] tracking-wide border-b border-[#C5A059]/20 pb-1.5">
              Get in Touch
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <a href={`tel:${siteConfig.phoneRaw}`} className="flex items-center space-x-2 hover:text-[#C5A059]">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Phone: {siteConfig.phone}</span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center space-x-2 hover:text-[#C5A059]">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
            
            <div className="pt-2 flex items-center space-x-3">
              <a 
                href={siteConfig.socials.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#6B1224] hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={siteConfig.socials.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 bg-[#2D2A26] rounded-full text-[#C5A059] hover:bg-[#6B1224] hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© 2026 <span className="font-cinzel font-semibold">SUJOG</span>. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 italic text-gray-500">
            Bengali Colony, Mahavir Enclave Part-1, New Delhi
          </p>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </footer>
  );
};
