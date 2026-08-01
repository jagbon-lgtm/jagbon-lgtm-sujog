import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Quote, ArrowRight, Compass } from 'lucide-react';
import { siteConfig } from '../config';

import thakurImg from '../assets/images/Sree Sree Thakur Anukulchandra.jpg';
import acharyadevImg from '../assets/images/Sree Sree Acharyadev.jpeg';

export const OurInspiration: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#2D3748]">
      
      {/* Hero Header Banner */}
      <section className="relative bg-[#0F2C27] text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b-4 border-[#C5A059]">
        {/* Subtle Background Ornamentation */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>Guiding Ideals & Spiritual Blessing</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            Our Inspiration
          </h1>

          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            Rooted in the ideology of Kutir Udyog and blessed by divine affection, <span className="font-cinzel font-semibold text-[#C5A059]">SUJOG</span> is a humble tribute to self-reliance, craftsmanship, and purpose.
          </p>
        </div>
      </section>

      {/* Main Inspiration Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">

        {/* SECTION 1: Inspired by Sree Sree Thakur Anukulchandra */}
        <section className="bg-white rounded-3xl border border-[#C5A059]/30 p-6 sm:p-10 lg:p-12 shadow-md hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Image Box */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group w-full max-w-sm">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C5A059] to-[#0F2C27] rounded-2xl blur-xs opacity-40 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative bg-[#FAF7F2] p-3 rounded-2xl border border-[#C5A059]/40 shadow-md">
                  <img
                    src={thakurImg}
                    alt="Param Premamay Sree Sree Thakur Anukulchandra"
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-sm"
                    loading="eager"
                  />
                  <div className="mt-3 text-center">
                    <span className="font-serif text-sm font-bold text-[#0F2C27] block">
                      Param Premamay Sree Sree Thakur Anukulchandra
                    </span>
                    <span className="text-[11px] text-[#C5A059] font-medium block">
                      Eternal Divine Light & Inspirer of Being and Becoming
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                <Heart className="w-4 h-4 text-[#6B1224]" />
                <span>Foundational Ideology</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] leading-tight border-b border-[#C5A059]/20 pb-3">
                Inspired by Sree Sree Thakur Anukulchandra
              </h2>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span> draws its inspiration from the life-affirming ideology of Param Premamay Sree Sree Thakur Anukulchandra, who emphasised the dignity of purposeful work, self-reliance and service to society. His vision of <em className="font-serif text-[#0F2C27] font-semibold">Kutir Udyog</em> encouraged productive enterprise rooted in the home and the community, while <em className="font-serif text-[#0F2C27] font-semibold">Shilpa-Brata</em> regarded women’s creative and constructive work as a meaningful commitment to both their families and society.
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed bg-[#FAF7F2] p-4 rounded-xl border-l-4 border-[#C5A059]">
                Inspired by these ideals, <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span> seeks to provide women with opportunities to express their skills, build confidence and move towards greater economic independence through clothing, embroidery, craftsmanship and other forms of creative work, while remaining true to their innate instincts, values and responsibilities.
              </p>
            </div>

          </div>
        </section>


        {/* SECTION 2: A Blessing That Became Our Guiding Light */}
        <section className="bg-white rounded-3xl border border-[#C5A059]/30 p-6 sm:p-10 lg:p-12 shadow-md hover:shadow-lg transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Text Content (Left on desktop) */}
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#C5A059] uppercase tracking-widest">
                <Compass className="w-4 h-4 text-[#0F2C27]" />
                <span>The Origin & Divine Grace</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] leading-tight border-b border-[#C5A059]/20 pb-3">
                A Blessing That Became Our Guiding Light
              </h2>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                The inspiration behind <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span> is also deeply connected with the loving guidance of Pujyapad Sree Sree Acharyadev, Satsang Deoghar. In 2006, Sutapa Sanyal embroidered a saree and had the privilege of showing her work to Pujyapad Acharyadev, lovingly known as Puj. Babai Da. Delighted by her craftsmanship, he affectionately encouraged and blessed her, saying:
              </p>

              {/* Quote Highlight Box */}
              <div className="relative bg-[#0F2C27] text-white p-5 sm:p-6 rounded-2xl border-l-4 border-[#C5A059] shadow-inner my-4">
                <Quote className="w-8 h-8 text-[#C5A059]/40 absolute top-3 right-3" />
                <p className="font-serif text-lg sm:text-xl text-[#C5A059] italic font-semibold leading-snug">
                  “Someday, you can open your own saree boutique.”
                </p>
              </div>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                His words remained in her heart through the years, quietly nurturing a dream that would eventually take shape as <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span>.
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                On 14 July 2026, when the plan to establish <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span> was shared with Pujyapad Acharyadev, he was very happy to learn about the initiative and graciously blessed the endeavour.
              </p>

              <p className="text-sm sm:text-base text-gray-800 leading-relaxed bg-[#FAF7F2] p-4 rounded-xl border border-[#C5A059]/30 font-medium">
                <span className="font-cinzel font-bold text-[#0F2C27]">SUJOG</span> is, therefore, more than a boutique. It is the fulfilment of a long-cherished aspiration, guided by his affection, encouragement and blessings. We begin this journey with profound gratitude, seeking to serve every customer with sincerity, warmth and care while creating meaningful opportunities for women, their families and the wider community.
              </p>
            </div>

            {/* Image Box (Right on desktop) */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative group w-full max-w-sm">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-[#0F2C27] to-[#C5A059] rounded-2xl blur-xs opacity-40 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative bg-[#FAF7F2] p-3 rounded-2xl border border-[#C5A059]/40 shadow-md">
                  <img
                    src={acharyadevImg}
                    alt="Pujyapad Sree Sree Acharyadev, Satsang Deoghar"
                    className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-sm"
                    loading="eager"
                  />
                  <div className="mt-3 text-center">
                    <span className="font-serif text-sm font-bold text-[#0F2C27] block">
                      Pujyapad Sree Sree Acharyadev
                    </span>
                    <span className="text-[11px] text-[#C5A059] font-medium block">
                      Satsang Deoghar • Guiding Light
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* Bottom Call to Action */}
        <div className="bg-[#0F2C27] text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 border-2 border-[#C5A059]/40 shadow-xl">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A059]">
            Experience the Craft at <span className="font-cinzel font-bold text-white">SUJOG</span>
          </h3>
          <p className="text-sm text-gray-200 max-w-xl mx-auto font-light">
            Discover our curated collections of authentic Bengali Sarees, daily-wear Kurtis, Festive Clothing, and Handcrafted Accessories.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/collections"
              className="inline-flex items-center space-x-2 bg-[#C5A059] hover:bg-[#B08C45] text-[#0F2C27] px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/visit-us"
              className="inline-flex items-center space-x-2 bg-transparent hover:bg-white/10 text-white border border-white/40 px-6 py-3 rounded-xl font-medium text-sm tracking-wide transition-all"
            >
              <span>Visit Boutique Store</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
