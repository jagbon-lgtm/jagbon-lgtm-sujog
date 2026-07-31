import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin, Store, Phone, MessageSquare, Clock, ChevronRight, Home as HomeIcon, ShoppingBag, Send, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../config';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#C5A059]/30 shadow-xs">
      {/* Top Banner Tagline with Deep Emerald Green background */}
      <div className="bg-[#0F2C27] text-white py-2 px-4 text-center text-xs tracking-wider font-medium flex items-center justify-center space-x-2 border-b border-[#C5A059]/30">
        <span className="font-bengali text-sm text-[#C5A059]">{siteConfig.bengaliTagline}</span>
        <span className="hidden sm:inline text-[#C5A059]/60">•</span>
        <span className="hidden sm:inline italic text-white/90">{siteConfig.englishTagline}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group py-2">
            <div className="relative h-12 w-auto group-hover:scale-105 transition-transform flex items-center justify-center">
              <img 
                src={siteConfig.logoUrl} 
                alt={`${siteConfig.brandName} Official Emblem`}
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-widest text-[#0F2C27] group-hover:text-[#133830] transition-colors leading-none">
                {siteConfig.brandName}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-semibold mt-0.5">
                Boutique • Sarees | Kurtis | Ornamentals
              </span>
            </div>
          </Link>

          {/* Desktop Direct Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-[#0F2C27] font-semibold border-b-2 border-[#C5A059] pb-1' : 'text-gray-700 hover:text-[#0F2C27]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/collections"
              className={`text-sm font-medium transition-colors ${
                isActive('/collections') ? 'text-[#0F2C27] font-semibold border-b-2 border-[#C5A059] pb-1' : 'text-gray-700 hover:text-[#0F2C27]'
              }`}
            >
              Our Collection
            </Link>

            <Link
              to="/visit-us"
              className={`text-sm font-medium transition-colors ${
                isActive('/visit-us') ? 'text-[#0F2C27] font-semibold border-b-2 border-[#C5A059] pb-1' : 'text-gray-700 hover:text-[#0F2C27]'
              }`}
            >
              Visit Us
            </Link>

            <Link
              to="/contact-us"
              className={`text-sm font-medium transition-colors ${
                isActive('/contact-us') ? 'text-[#0F2C27] font-semibold border-b-2 border-[#C5A059] pb-1' : 'text-gray-700 hover:text-[#0F2C27]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Hamburger Menu Toggle Button (Visible on all screens) */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/visit-us')}
              className="hidden sm:inline-flex items-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-4 py-2.5 rounded-md text-xs font-semibold tracking-wide shadow-xs border border-[#C5A059]/50 transition-all cursor-pointer"
            >
              <Store className="w-4 h-4 text-[#C5A059]" />
              <span>Visit Store</span>
            </button>

            {/* Prominent Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center space-x-2 bg-white hover:bg-[#FAF7F2] text-[#6B1224] border border-[#6B1224]/30 px-3.5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              aria-label="Open Hamburger Navigation Menu"
            >
              <Menu className="w-5 h-5 text-[#6B1224]" />
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>

        </div>
      </div>

      {/* Slide-Over Hamburger Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsMenuOpen(false)}
          ></div>

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#C5A059]/40 shadow-2xl flex flex-col justify-between">
              
              {/* Drawer Top Header */}
              <div className="p-6 bg-[#0F2C27] text-white flex items-center justify-between border-b border-[#C5A059]/30">
                <div className="flex items-center space-x-3">
                  <img 
                    src={siteConfig.logoUrl} 
                    alt={siteConfig.brandName} 
                    className="h-9 w-auto object-contain"
                  />
                  <div>
                    <span className="font-cinzel text-xl font-bold tracking-widest text-[#C5A059] block leading-none">
                      {siteConfig.brandName}
                    </span>
                    <span className="text-[10px] text-gray-300 tracking-wider uppercase block mt-1">
                      Navigation Menu
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Main Page Navigation */}
              <div className="p-6 space-y-3 overflow-y-auto flex-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059] block mb-2">
                  Main Pages
                </span>

                {/* Page 1: Home */}
                <button
                  onClick={() => handleNavClick('/')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                    isActive('/') 
                      ? 'bg-[#0F2C27] text-white border-[#C5A059]' 
                      : 'bg-white text-gray-800 border-[#C5A059]/20 hover:border-[#6B1224]/50 hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${isActive('/') ? 'bg-white/10 text-[#C5A059]' : 'bg-[#6B1224]/10 text-[#6B1224]'}`}>
                      <HomeIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-serif text-base font-bold block">Home</span>
                      <span className={`text-xs ${isActive('/') ? 'text-gray-300' : 'text-gray-500'}`}>Welcome, brand concept & highlights</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isActive('/') ? 'text-[#C5A059]' : 'text-gray-400'}`} />
                </button>

                {/* Page 2: Our Collection */}
                <button
                  onClick={() => handleNavClick('/collections')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                    isActive('/collections') 
                      ? 'bg-[#0F2C27] text-white border-[#C5A059]' 
                      : 'bg-white text-gray-800 border-[#C5A059]/20 hover:border-[#6B1224]/50 hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${isActive('/collections') ? 'bg-white/10 text-[#C5A059]' : 'bg-[#6B1224]/10 text-[#6B1224]'}`}>
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-serif text-base font-bold block">Our Collection</span>
                      <span className={`text-xs ${isActive('/collections') ? 'text-gray-300' : 'text-gray-500'}`}>Bengali sarees, kurtis, festive & jewellery</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isActive('/collections') ? 'text-[#C5A059]' : 'text-gray-400'}`} />
                </button>

                {/* Page 3: Visit Us */}
                <button
                  onClick={() => handleNavClick('/visit-us')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                    isActive('/visit-us') 
                      ? 'bg-[#0F2C27] text-white border-[#C5A059]' 
                      : 'bg-white text-gray-800 border-[#C5A059]/20 hover:border-[#6B1224]/50 hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${isActive('/visit-us') ? 'bg-white/10 text-[#C5A059]' : 'bg-[#6B1224]/10 text-[#6B1224]'}`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-serif text-base font-bold block">Visit Us</span>
                      <span className={`text-xs ${isActive('/visit-us') ? 'text-gray-300' : 'text-gray-500'}`}>Store location, Google map & timings</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isActive('/visit-us') ? 'text-[#C5A059]' : 'text-gray-400'}`} />
                </button>

                {/* Page 4: Contact Us */}
                <button
                  onClick={() => handleNavClick('/contact-us')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                    isActive('/contact-us') 
                      ? 'bg-[#0F2C27] text-white border-[#C5A059]' 
                      : 'bg-white text-gray-800 border-[#C5A059]/20 hover:border-[#6B1224]/50 hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${isActive('/contact-us') ? 'bg-white/10 text-[#C5A059]' : 'bg-[#6B1224]/10 text-[#6B1224]'}`}>
                      <Send className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-serif text-base font-bold block">Contact Us</span>
                      <span className={`text-xs ${isActive('/contact-us') ? 'text-gray-300' : 'text-gray-500'}`}>Enquiry form, phone, WhatsApp & email</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isActive('/contact-us') ? 'text-[#C5A059]' : 'text-gray-400'}`} />
                </button>

                {/* Direct Contact Cards in Drawer */}
                <div className="pt-4 space-y-2 border-t border-[#C5A059]/20">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                    Quick Store Contact
                  </span>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-[#C5A059]/20 text-xs text-gray-800 hover:border-[#6B1224]"
                  >
                    <Phone className="w-4 h-4 text-[#6B1224]" />
                    <span>Call: <strong className="text-[#6B1224]">{siteConfig.phone}</strong></span>
                  </a>

                  <a
                    href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent("Hi SUJOG Boutique, I have a query regarding products.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-[#C5A059]/20 text-xs text-gray-800 hover:border-green-600"
                  >
                    <MessageSquare className="w-4 h-4 text-green-600" />
                    <span>WhatsApp: <strong className="text-green-700">{siteConfig.whatsapp}</strong></span>
                  </a>
                </div>

              </div>

              {/* Drawer Footer */}
              <div className="p-6 bg-white border-t border-[#C5A059]/30 text-center space-y-3">
                <p className="text-xs text-gray-600 flex items-center justify-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{siteConfig.openingHours}</span>
                </p>

                <div className="flex items-center justify-center space-x-4 pt-1">
                  <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2] rounded-full text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#FAF7F2] rounded-full text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all">
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </header>
  );
};
