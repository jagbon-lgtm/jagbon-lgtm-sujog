import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Store, MessageSquare, MapPin, ChevronRight, Sparkles, Phone } from 'lucide-react';
import { siteConfig } from '../config';
import { AlpanaDivider } from '../components/AlpanaDivider';

export const Collections: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to hash element if specified (e.g. /collections#bengali-sarees)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  const handleVisitStoreClick = () => {
    navigate('/#visit-us');
    setTimeout(() => {
      const el = document.getElementById('visit-us');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleContactUsClick = () => {
    navigate('/#contact-us');
    setTimeout(() => {
      const el = document.getElementById('contact-us');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const createWhatsAppLink = (categoryTitle: string, itemTitle?: string) => {
    const text = itemTitle 
      ? `Hi SUJOG Boutique, I am interested in "${itemTitle}" from your ${categoryTitle} collection. Please let me know if I can visit the store to see it.`
      : `Hi SUJOG Boutique, I would like to inquire about your ${categoryTitle} collection.`;
    return `https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      
      {/* ==========================================
          COLLECTIONS HERO SECTION
          ========================================== */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-14 md:py-20 border-b border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] inline-block px-3 py-1 bg-white rounded-full border border-[#C5A059]/30 shadow-2xs mb-3">
            Handpicked Ethnic & Everyday Fashion
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2C27] tracking-tight">
            Discover the <span className="font-cinzel">SUJOG</span> Collection
          </h1>

          <AlpanaDivider variant="ornate" />

          <p className="mt-4 text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
            Our collections bring together tradition, everyday comfort and thoughtful coordination. Visit our store to explore the latest products, feel the fabrics and receive personalised assistance.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-[#0F2C27] font-semibold">
            <a href="#bengali-sarees" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              Bengali Sarees
            </a>
            <a href="#daily-wear-kurtis" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              Daily-Wear Kurtis
            </a>
            <a href="#festive-wear" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              Festive & Occasion Wear
            </a>
            <a href="#artificial-jewellery" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              Artificial Jewellery
            </a>
            <a href="#matching-ornaments" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              Matching Ornaments
            </a>
            <a href="#new-arrivals" className="px-4 py-2 bg-white rounded-full border border-[#C5A059]/40 hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all shadow-2xs">
              New Arrivals
            </a>
          </div>

        </div>
      </section>

      {/* ==========================================
          COLLECTION CATEGORIES (6 SECTIONS)
          ========================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        
        {siteConfig.collections.map((category) => (
          <section 
            key={category.id} 
            id={category.id}
            className="scroll-mt-24 bg-white rounded-2xl p-6 sm:p-10 border border-[#C5A059]/30 shadow-sm relative overflow-hidden"
          >
            
            {/* Category Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#C5A059]/20 gap-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1224]">
                  {category.title}
                </h2>
                <p className="mt-2 text-sm text-gray-600 max-w-2xl leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Action buttons for entire section */}
              <div className="flex items-center space-x-3 shrink-0">
                <button
                  onClick={handleVisitStoreClick}
                  className="inline-flex items-center space-x-2 bg-[#6B1224] hover:bg-[#800020] text-white px-4 py-2 rounded-md text-xs font-medium transition-all shadow-2xs cursor-pointer"
                >
                  <Store className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Visit the Store</span>
                </button>

                <a
                  href={createWhatsAppLink(category.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-green-50 hover:bg-green-100 text-green-800 border border-green-300 px-4 py-2 rounded-md text-xs font-medium transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Product Grid (3 or 4 Product Placeholders per section) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {category.items.map((item) => (
                <div 
                  key={item.id}
                  className="bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#C5A059]/30 hover:border-[#6B1224]/50 transition-all duration-300 flex flex-col group shadow-2xs hover:shadow-md"
                >
                  {/* Image Placeholder */}
                  <div className="relative h-64 w-full overflow-hidden bg-gray-200">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-[#6B1224] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-sm uppercase tracking-wider border border-[#C5A059]/30">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-medium text-[#C5A059] uppercase tracking-wider block">
                        {item.tagline}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#6B1224] mt-1 group-hover:text-[#800020] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Per-item Action Buttons */}
                    <div className="mt-5 pt-3 border-t border-[#C5A059]/20 flex items-center justify-between gap-2">
                      <button
                        onClick={handleVisitStoreClick}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-[#6B1224] hover:text-[#800020] cursor-pointer"
                      >
                        <Store className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Visit Store</span>
                      </button>

                      <a
                        href={createWhatsAppLink(category.title, item.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-green-700 hover:text-green-800"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Ask on WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Bottom Section Note */}
            <div className="mt-8 pt-4 border-t border-dashed border-[#C5A059]/30 text-center">
              <p className="text-xs text-gray-500 italic">
                Note: Stock and fabric colors vary continuously as we refresh our collection every week. Visit our store in Bengali Colony to see the complete live range.
              </p>
            </div>

          </section>
        ))}

      </div>

      {/* ==========================================
          FINAL CALL-TO-ACTION SECTION
          ========================================== */}
      <section className="bg-gradient-to-r from-[#6B1224] to-[#800020] text-white py-16 md:py-20 my-12 border-y-4 border-[#C5A059]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <span className="font-bengali text-2xl text-[#FAF7F2]">
            “{siteConfig.bengaliTagline}”
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white">
            See, Feel and Find the Right Choice
          </h2>

          <p className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto leading-relaxed font-light">
            Visit <span className="font-cinzel font-semibold">SUJOG</span> to explore our collections in person and receive friendly assistance in selecting styles that suit your preferences, occasion and budget.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#C5A059] hover:bg-[#b58f45] text-[#1C1A17] font-semibold px-8 py-3.5 rounded-md text-sm shadow-md transition-all cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              <span>Get Directions</span>
            </a>

            <button
              onClick={handleContactUsClick}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-white border-2 border-white/80 px-8 py-3.5 rounded-md text-sm font-semibold transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
              <span>Contact Us</span>
            </button>
          </div>

          <p className="text-xs text-white/70 pt-2">
            H3/92, Ground Floor, Bengali Colony, Near Kali Mandir, Mahavir Enclave Part-1, New Delhi – 110045
          </p>

        </div>
      </section>

    </div>
  );
};
