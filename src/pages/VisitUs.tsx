import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Clock, Phone, MessageSquare, ExternalLink, 
  Store, CheckCircle2, ChevronRight, HeartHandshake, Sparkles 
} from 'lucide-react';
import { siteConfig } from '../config';
import { AlpanaDivider } from '../components/AlpanaDivider';

export const VisitUs: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      
      {/* HERO / HEADER SECTION */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-14 md:py-20 border-b border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] inline-block px-3.5 py-1 bg-white rounded-full border border-[#C5A059]/30 shadow-2xs mb-3">
            Neighbourhood Boutique • Mahavir Enclave
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B1224] tracking-tight">
            Visit <span className="font-cinzel font-bold">SUJOG</span>
          </h1>

          <p className="mt-3 text-base sm:text-lg text-gray-700 max-w-2xl mx-auto font-light leading-relaxed">
            We warmly welcome you to visit our store in Bengali Colony, Mahavir Enclave to feel the fabrics, try on styles, and receive personal assistance.
          </p>

          <AlpanaDivider variant="ornate" />

          {/* Quick Info Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-gray-700">
            <span className="inline-flex items-center space-x-1.5 bg-white px-3 py-1.5 rounded-md border border-[#C5A059]/30 shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#6B1224]" />
              <span>{siteConfig.address.locality}, {siteConfig.address.cityPin}</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 bg-white px-3 py-1.5 rounded-md border border-[#C5A059]/30 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{siteConfig.openingHours}</span>
            </span>
          </div>

        </div>
      </section>

      {/* MAIN LOCATION & STORE DETAILS SECTION */}
      <section className="py-12 md:py-16 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Address & Contact Information Card */}
            <div className="lg:col-span-5 bg-[#FAF7F2] p-6 sm:p-8 rounded-xl border border-[#C5A059]/40 shadow-xs space-y-6">
              
              <div>
                <h2 className="font-serif text-xl font-bold text-[#6B1224] mb-3 flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-[#C5A059]" />
                  <span>Store Location</span>
                </h2>
                <address className="not-italic text-sm text-gray-800 leading-relaxed space-y-1 font-medium bg-white p-4 rounded-lg border border-[#C5A059]/20">
                  <p className="font-bold text-[#6B1224] text-base">{siteConfig.address.street}</p>
                  <p>{siteConfig.address.landmark}</p>
                  <p>{siteConfig.address.locality}</p>
                  <p className="text-gray-600">{siteConfig.address.cityPin}</p>
                </address>
              </div>

              {/* Get Directions Button */}
              <div>
                <a
                  href={siteConfig.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#6B1224] hover:bg-[#800020] text-white py-3.5 rounded-md text-sm font-semibold transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-80" />
                </a>
              </div>

              {/* Opening Hours */}
              <div className="border-t border-[#C5A059]/30 pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-2 flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>Opening Days & Timings</span>
                </h3>
                <p className="text-sm text-gray-800 bg-white p-3.5 rounded-md border border-[#C5A059]/20 font-medium">
                  {siteConfig.openingHours}
                </p>
              </div>

              {/* Call & WhatsApp buttons */}
              <div className="border-t border-[#C5A059]/30 pt-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B1224]">
                  Call / WhatsApp Store directly
                </h3>
                
                <a 
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-center justify-between text-xs bg-white p-3.5 rounded-md border border-[#C5A059]/20 hover:border-[#6B1224] transition-colors"
                >
                  <span className="flex items-center space-x-2 text-gray-700 font-medium">
                    <Phone className="w-4 h-4 text-[#6B1224]" />
                    <span>Phone Call:</span>
                  </span>
                  <span className="text-[#6B1224] font-bold">{siteConfig.phone}</span>
                </a>

                <a 
                  href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent("Hi SUJOG Boutique, I am planning to visit your store. Please confirm if you are open today.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs bg-white p-3.5 rounded-md border border-[#C5A059]/20 hover:border-green-600 transition-colors"
                >
                  <span className="flex items-center space-x-2 text-gray-700 font-medium">
                    <MessageSquare className="w-4 h-4 text-green-600" />
                    <span>WhatsApp Enquiry:</span>
                  </span>
                  <span className="text-green-700 font-bold">{siteConfig.whatsapp}</span>
                </a>
              </div>

            </div>

            {/* Google Maps Embed Frame */}
            <div className="lg:col-span-7 bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#C5A059]/40 shadow-xs h-[480px] relative flex flex-col">
              <div className="bg-[#6B1224] text-white px-4 py-2.5 text-xs font-medium flex items-center justify-between">
                <span>Google Maps Location Preview</span>
                <a 
                  href={siteConfig.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A059] hover:underline flex items-center space-x-1 font-semibold"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                title="SUJOG Boutique Location Map"
                src={siteConfig.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full flex-1"
              ></iframe>
            </div>

          </div>

        </div>
      </section>

      {/* STOREFRONT & WHAT TO EXPECT SECTION */}
      <section className="py-16 md:py-20 bg-[#FAF7F2] border-b border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Store Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/40 shadow-xl bg-[#F5EFE6]">
                <img 
                  src={siteConfig.storefrontImageUrl || '/images/store-front.jpg'} 
                  alt="SUJOG Boutique Storefront & Collection Display" 
                  className="w-full h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C27]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-bengali text-lg text-[#C5A059] font-bold block">
                    {siteConfig.bengaliTagline}
                  </span>
                  <p className="text-xs text-gray-200 mt-1">
                    Your neighbourhood destination for sarees, kurtis & accessories
                  </p>
                </div>
              </div>
            </div>

            {/* What to expect text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                In-Store Shopping Experience
              </span>

              <h2 className="font-serif text-3xl font-bold text-[#0F2C27]">
                What to Expect When You Visit <span className="font-cinzel">SUJOG</span>
              </h2>

              <p className="text-base text-gray-700 font-light leading-relaxed">
                We believe that finding the right attire should be a pleasant and relaxed experience. When you visit our boutique in Mahavir Enclave:
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-[#C5A059]/30 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-[#6B1224] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#0F2C27]">Feel & Compare Authentic Fabrics</h3>
                    <p className="text-xs text-gray-600 mt-1">Examine genuine Bengali handlooms, cotton sarees, festive silk weaves and everyday soft kurtis up close.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-[#C5A059]/30 shadow-2xs">
                  <HeartHandshake className="w-5 h-5 text-[#6B1224] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#0F2C27]">Personal Styling Guidance</h3>
                    <p className="text-xs text-gray-600 mt-1">Founder Sutapa Sanyal provides attentive assistance to help you choose colors, draping styles, and matching jewellery for any occasion.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-[#C5A059]/30 shadow-2xs">
                  <Sparkles className="w-5 h-5 text-[#6B1224] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#0F2C27]">Complete Matching Accessories</h3>
                    <p className="text-xs text-gray-600 mt-1">Find artificial jewelry, neckpieces, earrings, bangles and matching accessories right under one roof.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/collections"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-6 py-3 rounded-md text-sm font-semibold shadow-xs border border-[#C5A059]/40"
                >
                  <span>Explore Collections Online First</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                </Link>

                <Link
                  to="/contact-us"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white hover:bg-[#FAF7F2] text-[#6B1224] border border-[#6B1224] px-6 py-3 rounded-md text-sm font-semibold shadow-2xs"
                >
                  <span>Send an Enquiry</span>
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
