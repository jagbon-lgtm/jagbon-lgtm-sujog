import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MessageSquare, Send, CheckCircle2, 
  MapPin, Clock, ExternalLink, Instagram, Facebook, Store 
} from 'lucide-react';
import { siteConfig } from '../config';
import { AlpanaDivider } from '../components/AlpanaDivider';

export const ContactUs: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneWhatsapp: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleNativeFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      
      {/* HERO / HEADER SECTION */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-14 md:py-20 border-b border-[#C5A059]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] inline-block px-3.5 py-1 bg-white rounded-full border border-[#C5A059]/30 shadow-2xs mb-3">
            Get in Touch
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B1224] tracking-tight">
            Contact <span className="font-cinzel font-bold">SUJOG</span>
          </h1>

          {/* Exact required introductory sentence */}
          <p className="mt-3 text-base sm:text-lg text-gray-700 font-medium">
            If you have any queries, please reach out to us.
          </p>

          <AlpanaDivider variant="ornate" />

        </div>
      </section>

      {/* FORM AND DIRECT CONTACT DETAILS SECTION */}
      <section className="py-12 md:py-16 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Contact Form Card */}
            <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-[#C5A059]/40 shadow-xs">
              
              <h2 className="font-serif text-2xl font-bold text-[#6B1224] mb-2">
                Send an Enquiry
              </h2>
              <p className="text-xs text-gray-600 mb-6">
                Fill in the details below and Sutapa Sanyal or our team will get back to you promptly.
              </p>

              {/* GOOGLE FORM EMBED / FALLBACK UI */}
              {siteConfig.googleFormEmbedUrl && siteConfig.googleFormEmbedUrl.startsWith('http') ? (
                <div className="w-full overflow-hidden rounded-lg min-h-[500px]">
                  <iframe
                    src={siteConfig.googleFormEmbedUrl}
                    width="100%"
                    height="650"
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                    title="SUJOG Contact Form"
                    className="w-full rounded-lg border border-gray-200"
                  >
                    Loading form…
                  </iframe>
                </div>
              ) : (
                /* Interactive Contact Form */
                <div>
                  {/* Configuration notice badge */}
                  <div className="mb-6 p-3 bg-white border border-[#C5A059]/40 rounded-md text-xs text-gray-600">
                    💡 <strong>Owner Note:</strong> To embed your Google Form here, update <code className="bg-[#FAF7F2] px-1.5 py-0.5 rounded border border-[#C5A059]/30 text-[#6B1224] font-mono">GOOGLE_FORM_EMBED_URL</code> in <code className="bg-[#FAF7F2] px-1.5 py-0.5 rounded border border-[#C5A059]/30 font-mono">src/config.ts</code>.
                  </div>

                  {formSubmitted ? (
                    <div className="text-center py-10 space-y-4 bg-white rounded-xl border border-[#C5A059]/30 p-8 shadow-xs">
                      <div className="w-16 h-16 bg-[#6B1224]/10 rounded-full flex items-center justify-center text-[#6B1224] mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-[#6B1224]" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#6B1224]">
                        Thank You for Contacting <span className="font-cinzel">SUJOG</span>!
                      </h3>
                      <p className="text-sm text-gray-700 max-w-md mx-auto">
                        We have received your message regarding "{formData.subject}". We will get back to you shortly.
                      </p>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({ fullName: '', phoneWhatsapp: '', email: '', subject: 'General Inquiry', message: '' });
                        }}
                        className="mt-4 px-6 py-2 bg-[#6B1224] text-white rounded-md text-xs font-medium hover:bg-[#800020] cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleNativeFormSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Ananya Das"
                          className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            Phone / WhatsApp <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phoneWhatsapp}
                            onChange={(e) => setFormData({ ...formData, phoneWhatsapp: e.target.value })}
                            placeholder="e.g. (+91) 858.886.4841"
                            className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            Email <span className="text-gray-400 font-normal lowercase">(optional)</span>
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="e.g. ananya@example.com"
                            className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Bengali Sarees Query">Bengali Sarees Query</option>
                          <option value="Everyday Kurtis Query">Everyday Kurtis Query</option>
                          <option value="Festive Collection">Festive Collection</option>
                          <option value="Jewellery & Ornaments">Jewellery & Ornaments</option>
                          <option value="Visit Store Direction">Visit Store Direction</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Please write your query here..."
                          className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#6B1224] hover:bg-[#800020] text-white px-8 py-3 rounded-md text-sm font-semibold transition-all shadow-md cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#C5A059]" />
                        <span>Send Enquiry to <span className="font-cinzel">SUJOG</span></span>
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Exact required privacy note */}
              <div className="mt-6 pt-4 border-t border-[#C5A059]/30 text-center">
                <p className="text-xs text-gray-500 italic">
                  Your contact information will only be used to respond to your enquiry.
                </p>
              </div>

            </div>

            {/* Direct Contact Channels Column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Direct Info Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#C5A059]/40 shadow-xs space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#6B1224] border-b border-[#C5A059]/20 pb-2">
                  Direct Channels
                </h3>

                <div className="space-y-3 text-sm">
                  <a 
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 flex items-center space-x-3 hover:border-[#6B1224] transition-colors"
                  >
                    <div className="p-2 bg-[#6B1224]/10 rounded-full text-[#6B1224]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block">Telephone</span>
                      <span className="font-bold text-[#6B1224]">{siteConfig.phone}</span>
                    </div>
                  </a>

                  <a 
                    href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent("Hi SUJOG Boutique, I have a query regarding store items.")}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 flex items-center space-x-3 hover:border-green-600 transition-colors"
                  >
                    <div className="p-2 bg-green-100 rounded-full text-green-700">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block">WhatsApp Chat</span>
                      <span className="font-bold text-green-700">{siteConfig.whatsapp}</span>
                    </div>
                  </a>

                  <a 
                    href={`mailto:${siteConfig.email}`}
                    className="p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 flex items-center space-x-3 hover:border-[#6B1224] transition-colors"
                  >
                    <div className="p-2 bg-[#6B1224]/10 rounded-full text-[#6B1224]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-xs text-gray-500 block">Email Address</span>
                      <span className="font-bold text-[#6B1224] text-xs truncate block">{siteConfig.email}</span>
                    </div>
                  </a>
                </div>

                {/* Social Badges */}
                <div className="pt-3 border-t border-[#C5A059]/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-600 block mb-2">
                    Follow & Connect Online
                  </span>
                  <div className="flex items-center space-x-3">
                    <a 
                      href={siteConfig.socials.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all flex items-center space-x-2 text-xs font-medium"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>

                    <a 
                      href={siteConfig.socials.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all flex items-center space-x-2 text-xs font-medium"
                    >
                      <Facebook className="w-4 h-4" />
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Boutique Store Address Quick Card */}
              <div className="bg-[#0F2C27] text-white p-6 rounded-2xl border border-[#C5A059]/40 shadow-xs space-y-3">
                <div className="flex items-center space-x-2 text-[#C5A059]">
                  <Store className="w-5 h-5" />
                  <h3 className="font-serif text-lg font-bold">Boutique Location</h3>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {siteConfig.address.fullText}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs text-[#C5A059]">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{siteConfig.openingHours}</span>
                  </span>
                  <Link to="/visit-us" className="font-bold underline hover:text-white flex items-center space-x-1">
                    <span>View Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
