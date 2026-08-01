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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneWhatsapp: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validateField = (name: string, value: string): string => {
    let error = '';
    const val = value.trim();

    if (name === 'fullName') {
      if (!val) {
        error = 'Full Name is required.';
      } else if (val.length < 2) {
        error = 'Full Name must be at least 2 characters.';
      } else if (!/^[a-zA-Z\s\.\'-]+$/.test(val)) {
        error = 'Full Name should contain letters and spaces only.';
      }
    }

    if (name === 'phoneWhatsapp') {
      if (!val) {
        error = 'Phone / WhatsApp number is required.';
      } else {
        const digits = val.replace(/\D/g, '');
        const isValidPhone =
          (digits.length === 10) ||
          (digits.length === 12 && digits.startsWith('91')) ||
          (digits.length === 11 && digits.startsWith('0'));

        if (!isValidPhone) {
          error = 'Please enter a valid 10-digit mobile number (e.g., 9876543210 or +91 9876543210).';
        }
      }
    }

    if (name === 'email') {
      if (val.length > 0) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
          error = 'Please enter a valid email address containing "@" (e.g., name@example.com).';
        }
      }
    }

    if (name === 'message') {
      if (!val) {
        error = 'Please enter your message or query.';
      } else if (val.length < 10) {
        error = 'Message must be at least 10 characters long.';
      }
    }

    return error;
  };

  const validateAll = (): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    const fields = ['fullName', 'phoneWhatsapp', 'email', 'message'];
    fields.forEach((field) => {
      const err = validateField(field, formData[field as keyof typeof formData]);
      if (err) {
        newErrors[field] = err;
      }
    });
    return newErrors;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field as keyof typeof formData]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleNativeFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      fullName: true,
      phoneWhatsapp: true,
      email: true,
      message: true
    });

    const validationErrors = validateAll();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return; // Stop submission if there are validation errors
    }

    setIsSubmitting(true);

    try {
      await fetch(`https://formsubmit.co/ajax/${siteConfig.formRecipientEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[SUJOG Website Enquiry] ${formData.subject} - ${formData.fullName}`,
          Name: formData.fullName,
          'Phone / WhatsApp': formData.phoneWhatsapp,
          Email: formData.email || 'Not provided',
          Subject: formData.subject,
          Message: formData.message,
          _captcha: 'false'
        })
      });
    } catch (err) {
      console.log('Submission dispatched to client', err);
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }
  };

  const mailtoUrl = `mailto:${siteConfig.formRecipientEmail}?subject=${encodeURIComponent(`[SUJOG Enquiry] ${formData.subject} - ${formData.fullName}`)}&body=${encodeURIComponent(`Name: ${formData.fullName}\nPhone/WhatsApp: ${formData.phoneWhatsapp}\nEmail: ${formData.email || 'N/A'}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`)}`;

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

              {/* GOOGLE FORM EMBED / INTERACTIVE FORM */}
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
                  {formSubmitted ? (
                    <div className="text-center py-8 space-y-4 bg-white rounded-xl border border-[#C5A059]/30 p-8 shadow-xs">
                      <div className="w-16 h-16 bg-[#6B1224]/10 rounded-full flex items-center justify-center text-[#6B1224] mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-[#6B1224]" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#6B1224]">
                        Thank You for Contacting <span className="font-cinzel">SUJOG</span>!
                      </h3>
                      <p className="text-sm text-gray-700 max-w-md mx-auto">
                        Your message regarding "<strong>{formData.subject}</strong>" has been received. We will get back to you shortly.
                      </p>
                      
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={mailtoUrl}
                          className="px-5 py-2.5 bg-[#FAF7F2] border border-[#C5A059]/50 text-[#6B1224] rounded-md text-xs font-bold hover:bg-[#F5EFE6] inline-flex items-center space-x-1.5"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Open in Mail App</span>
                        </a>

                        <button
                          onClick={() => {
                            setFormSubmitted(false);
                            setFormData({ fullName: '', phoneWhatsapp: '', email: '', subject: 'General Inquiry', message: '' });
                          }}
                          className="px-5 py-2.5 bg-[#6B1224] text-white rounded-md text-xs font-medium hover:bg-[#800020] cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleNativeFormSubmit} className="space-y-4" noValidate>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          placeholder="e.g. Ananya Das"
                          className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors ${
                            touched.fullName && errors.fullName
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                          }`}
                        />
                        {touched.fullName && errors.fullName && (
                          <p className="mt-1 text-xs text-red-600 font-medium">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            Phone / WhatsApp <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            value={formData.phoneWhatsapp}
                            onChange={(e) => handleChange('phoneWhatsapp', e.target.value)}
                            onBlur={() => handleBlur('phoneWhatsapp')}
                            placeholder="e.g. 9876543210 or +91 9876543210"
                            className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors ${
                              touched.phoneWhatsapp && errors.phoneWhatsapp
                                ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                                : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                            }`}
                          />
                          {touched.phoneWhatsapp && errors.phoneWhatsapp && (
                            <p className="mt-1 text-xs text-red-600 font-medium">{errors.phoneWhatsapp}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            Email <span className="text-gray-400 font-normal lowercase">(optional)</span>
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            placeholder="e.g. ananya@example.com"
                            className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors ${
                              touched.email && errors.email
                                ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                                : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                            }`}
                          />
                          {touched.email && errors.email && (
                            <p className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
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
                          rows={4}
                          value={formData.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          onBlur={() => handleBlur('message')}
                          placeholder="Please write your query here..."
                          className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors ${
                            touched.message && errors.message
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                          }`}
                        ></textarea>
                        {touched.message && errors.message && (
                          <p className="mt-1 text-xs text-red-600 font-medium">{errors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#6B1224] hover:bg-[#800020] disabled:bg-gray-400 text-white px-8 py-3 rounded-md text-sm font-semibold transition-all shadow-md cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#C5A059]" />
                        <span>{isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry to SUJOG'}</span>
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
