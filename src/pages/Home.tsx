import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Clock, Send,
  Store, ChevronRight, MessageSquare
} from 'lucide-react';
import { siteConfig } from '../config';
import { AlpanaDivider } from '../components/AlpanaDivider';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748]">
      
      {/* ==========================================
          SECTION 1: HERO
          ========================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] pt-12 pb-20 md:py-24 border-b border-[#C5A059]/20">
        {/* Subtle background ornamentation */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#6B1224]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Logo Prominently Displayed */}
          <div className="inline-block mb-6">
            <div className="h-36 sm:h-44 md:h-52 w-auto mx-auto flex items-center justify-center drop-shadow-md">
              <img 
                src={siteConfig.logoUrl} 
                alt={`${siteConfig.brandName} Gold Emblem Logo`} 
                className="h-full w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bengali Brand Line */}
          <div className="mb-4">
            <span className="font-bengali text-2xl md:text-3xl text-[#0F2C27] font-bold tracking-wide inline-block px-5 py-1.5 bg-[#0F2C27]/5 rounded-full border border-[#C5A059]/40 shadow-xs">
              “{siteConfig.bengaliTagline}”
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F2C27] tracking-tight leading-tight max-w-4xl mx-auto mt-2">
            Style Rooted in Tradition, Chosen for Everyday Life
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
            Discover Bengali sarees, comfortable kurtis and thoughtfully selected accessories—all brought together in a warm and welcoming neighbourhood boutique.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[#C5A059] font-semibold tracking-widest uppercase">
            {siteConfig.address.locality} • {siteConfig.address.cityPin}
          </p>

          {/* Call-To-Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collections"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-8 py-3.5 rounded-md text-base font-semibold shadow-md hover:shadow-lg transition-all border border-[#C5A059]/50 group cursor-pointer"
            >
              <span>Explore Our Collections</span>
              <ChevronRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/visit-us"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white hover:bg-[#FAF7F2] text-[#0F2C27] border-2 border-[#0F2C27] px-8 py-3.5 rounded-md text-base font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Store className="w-4 h-4 text-[#C5A059]" />
              <span>Visit Our Store</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 2: THE SUJOG CONCEPT
          ========================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-[#C5A059]/20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            Our Meaning & Purpose
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27] mt-2 mb-4">
            What Is <span className="font-cinzel">SUJOG</span>?
          </h2>

          <AlpanaDivider variant="ornate" />

          <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto font-light">
            In Bengali, <strong className="text-[#0F2C27] font-cinzel font-bold">SUJOG</strong> means an opportunity. For us, it represents an opportunity to discover beautiful, wearable and thoughtfully selected fashion close to home. Whether you are looking for a saree for a celebration, a comfortable kurti for everyday life or the right ornament to complete your look, <span className="font-cinzel font-semibold">SUJOG</span> brings these choices together under one roof.
          </p>

          {/* Subtle Bengali Textile Pattern Element */}
          <div className="mt-8 pt-6 border-t border-dashed border-[#C5A059]/40 flex justify-center items-center space-x-6 text-[#C5A059]">
            <span className="text-xs uppercase tracking-widest font-medium text-gray-500">
              Bengali Handlooms • North Indian Kurtis • Fine Ornaments
            </span>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 3: WHAT WE OFFER
          ========================================== */}
      <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Curated Collections
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27] mt-2">
              Thoughtfully Selected for You
            </h2>
            <p className="mt-3 text-sm md:text-base text-gray-600">
              Explore our core categories crafted for comfort, heritage, and celebration.
            </p>
            <AlpanaDivider variant="simple" />
          </div>

          {/* 4 Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {siteConfig.homepageCategories.map((cat, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-xl overflow-hidden border border-[#C5A059]/30 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image Container / Placeholder */}
                <div className="relative h-60 w-full overflow-hidden bg-[#F5EFE6]">
                  <img 
                    src={cat.imageUrl} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
                  <span className="absolute bottom-3 left-3 bg-[#0F2C27] text-[#C5A059] text-[11px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider border border-[#C5A059]/40">
                    Boutique Special
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2C27] group-hover:text-[#133830] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link
                      to={cat.categoryRoute}
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0F2C27] hover:text-[#133830] group-hover:translate-x-1 transition-all"
                    >
                      <span>Explore Collection</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/collections"
              className="inline-flex items-center space-x-2 bg-[#0F2C27] text-[#C5A059] px-6 py-3 rounded-md text-sm font-semibold hover:bg-[#133830] transition-colors shadow-xs border border-[#C5A059]/40"
            >
              <span>View Full Catalog in Our Collections</span>
              <ChevronRight className="w-4 h-4 text-[#C5A059]" />
            </Link>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 4: WHY SUJOG
          ========================================== */}
      <section className="py-16 md:py-24 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                Our Philosophy
              </span>

              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27]">
                Why We Started <span className="font-cinzel">SUJOG</span>
              </h2>

              <div className="space-y-4 text-base text-gray-700 leading-relaxed font-light">
                <p>
                  Finding the right clothing is not simply about buying a product. It is about seeing the fabric, understanding how it feels, comparing different options, and receiving personal guidance based on your style, comfort, and requirements.
                </p>
                <p>
                  <span className="font-cinzel font-bold">SUJOG</span> is being created as a friendly neighbourhood fashion destination where you can visit, take your time, and comfortably discuss your fashion needs. Whether you are looking for a saree for a special occasion, an elegant everyday kurti, or matching jewellery and accessories, we aim to help you make the right choice without feeling hurried or pressured.
                </p>
                <p>
                  We also believe in promoting women’s entrepreneurship and creating opportunities for women to participate, contribute, and grow through the world of fashion and retail.
                </p>
                <p>
                  For customers who cannot visit us in person, <span className="font-cinzel font-bold">SUJOG</span> also offers online assistance and shopping services. You can explore our collections, discuss your requirements, and place orders from the comfort of your home.
                </p>
                <p className="font-medium text-[#0F2C27] pt-1">
                  Our purpose is to bring together style, comfort, value, personal attention, and convenience in a familiar and welcoming environment.
                </p>
              </div>

              {/* 3 Supporting Points */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#FAF7F2] p-4 rounded-lg border border-[#C5A059]/30">
                  <div className="w-8 h-8 rounded-full bg-[#0F2C27]/10 flex items-center justify-center text-[#0F2C27] font-bold text-sm mb-2">
                    ✓
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#0F2C27]">
                    Carefully selected products
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Authentic weaves and durable fabrics curated for every taste.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] p-4 rounded-lg border border-[#C5A059]/30">
                  <div className="w-8 h-8 rounded-full bg-[#0F2C27]/10 flex items-center justify-center text-[#0F2C27] font-bold text-sm mb-2">
                    ✓
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#0F2C27]">
                    Personal and friendly guidance
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Attentive assistance to help you find and match the perfect style.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] p-4 rounded-lg border border-[#C5A059]/30">
                  <div className="w-8 h-8 rounded-full bg-[#0F2C27]/10 flex items-center justify-center text-[#0F2C27] font-bold text-sm mb-2">
                    ✓
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#0F2C27]">
                    Convenient neighbourhood shopping
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Located right in Mahavir Enclave, saving you market trips.
                  </p>
                </div>
              </div>
            </div>

            {/* Storefront Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/40 shadow-xl bg-[#F5EFE6]">
                <img 
                  src={siteConfig.storefrontImageUrl || '/images/store-front.jpg'} 
                  alt="SUJOG Boutique Storefront & Collection Display" 
                  className="w-full h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6B1224]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="font-bengali text-lg text-[#FAF7F2] font-semibold block">
                    {siteConfig.bengaliTagline}
                  </span>
                  <p className="text-xs text-gray-200 mt-1">
                    Bengali Colony, Mahavir Enclave Part-1, New Delhi
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: ABOUT THE FOUNDER
          ========================================== */}
      <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#C5A059]/40 shadow-sm relative overflow-hidden">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Sutapa Sanyal Photograph Section */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative group w-full max-w-[280px] sm:max-w-[320px] flex flex-col items-center">
                  <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border-4 border-[#C5A059] shadow-lg bg-[#F5EFE6] relative">
                    <img 
                      src={siteConfig.founder.photoUrl} 
                      alt={`Sutapa Sanyal, Founder of ${siteConfig.brandName} Boutique seated at store counter`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none"></div>
                  </div>
                  <div className="mt-4 text-center">
                    <span className="font-serif text-xl font-bold text-[#6B1224] block">
                      {siteConfig.founder.name}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold block mt-0.5">
                      Founder & Curator, <span className="font-cinzel font-bold">SUJOG</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Founder Text */}
              <div className="md:col-span-7 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                  Leadership & Vision
                </span>

                <h2 className="font-serif text-3xl font-bold text-[#6B1224]">
                  Meet the Founder
                </h2>

                <AlpanaDivider variant="subtle" className="my-2" />

                <div className="space-y-3 text-sm md:text-base text-gray-700 leading-relaxed font-light">
                  {siteConfig.founder.bioParagraphs.map((paragraph, i) => (
                    <p key={i}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-2">
                  <div className="inline-block p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-xs text-gray-600 italic">
                    “Understanding what each customer is looking for and helping them explore suitable choices with genuine warmth.”
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 5: VISIT OUR STORE TEASER
          ========================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-[#FAF7F2] rounded-2xl p-8 md:p-12 border border-[#C5A059]/40 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                Neighbourhood Boutique
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]">
                Visit <span className="font-cinzel">SUJOG</span> in Mahavir Enclave
              </h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
                We welcome you to visit our warm neighbourhood store in Bengali Colony to feel the fabrics, try on kurtis, and explore our full collection in person.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-800">
                <span className="flex items-center space-x-1.5 bg-white px-3 py-1.5 rounded-md border border-[#C5A059]/30">
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                  <span>Bengali Colony, Mahavir Enclave Part-1</span>
                </span>
                <span className="flex items-center space-x-1.5 bg-white px-3 py-1.5 rounded-md border border-[#C5A059]/30">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>10:30 AM – 8:30 PM (Weekly Off Tuesday)</span>
                </span>
              </div>

              <div className="pt-4">
                <Link
                  to="/visit-us"
                  className="inline-flex items-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-6 py-3 rounded-md text-sm font-semibold shadow-xs transition-all cursor-pointer border border-[#C5A059]/50"
                >
                  <Store className="w-4 h-4 text-[#C5A059]" />
                  <span>View Location, Directions & Store Hours</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#C5A059]/40 shadow-md h-64 lg:h-full min-h-[220px]">
              <img 
                src={siteConfig.storefrontImageUrl} 
                alt="SUJOG Boutique Storefront in Mahavir Enclave"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C27]/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs text-white font-medium">
                  H3/92, Ground Floor, Near Kali Mandir
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 6: CONTACT & ENQUIRY TEASER
          ========================================== */}
      <section className="py-16 md:py-20 bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-[#C5A059]/40 shadow-sm space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] block">
              Reach Out To Us
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]">
              Have Questions or Looking for Something Specific?
            </h2>
            <p className="text-base text-gray-700 max-w-xl mx-auto font-medium">
              If you have any queries, please reach out to us.
            </p>

            <AlpanaDivider variant="simple" />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/contact-us"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-8 py-3.5 rounded-md text-sm font-semibold shadow-md transition-all cursor-pointer border border-[#C5A059]/50"
              >
                <Send className="w-4 h-4 text-[#C5A059]" />
                <span>Send Us an Enquiry</span>
              </Link>

              <a
                href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent("Hi SUJOG Boutique, I have a query regarding sarees and kurtis.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-green-50 hover:bg-green-100 text-green-800 border border-green-300 px-6 py-3.5 rounded-md text-sm font-semibold transition-all"
              >
                <MessageSquare className="w-4 h-4 text-green-600" />
                <span>Chat on WhatsApp ({siteConfig.whatsapp})</span>
              </a>
            </div>

            <p className="text-xs text-gray-500 italic pt-2">
              Your contact information will only be used to respond to your enquiry.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
