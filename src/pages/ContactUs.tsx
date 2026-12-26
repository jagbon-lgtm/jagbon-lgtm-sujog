import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail, Phone, Send, CheckCircle2,
  Clock, ExternalLink, Instagram, Facebook, Youtube, Store, MapPin,
  AlertCircle, Loader2, Copy, Check
} from 'lucide-react';
import {
  getResolvedGoogleMapsDirectionsUrl,
  siteConfig,
} from '../config';
import { useLanguage } from '../i18n';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BoutiqueAppointmentAction } from '../components/BoutiqueAppointmentAction';
import { GoogleReviewCta } from '../components/GoogleReviewCta';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ShippingInfoCard } from '../components/ShippingInfoCard';
import { getRouteSEO } from '../seo/seoConfig';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';
import { BOUTIQUE_STREET_SIGN_PHOTO } from '../data/boutiqueAssets';

const SUBMISSION_TIMEOUT_MS = 12000;
const UNICODE_NAME_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;

function renderWithSujogCinzel(text: string): React.ReactNode {
  const parts = text.split(/\b(SUJOG)\b/);
  return parts.map((part, idx) =>
    part === 'SUJOG' ? (
      <span key={idx} className="font-cinzel">
        SUJOG
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export const ContactUs: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const pageCopy = t.contactUs;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copyFallbackNotice, setCopyFallbackNotice] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneWhatsapp: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const routeSeo = getRouteSEO(location.pathname) || getRouteSEO('/contact-us');
  const visitTarget = localizeHref('/visit-us');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const validateField = (name: string, value: string): string => {
    let error = '';
    const val = value.trim();

    if (name === 'fullName') {
      if (!val) {
        error = pageCopy.form.validation.fullNameRequired;
      } else if (val.length < 2) {
        error = pageCopy.form.validation.fullNameMinLength;
      } else if (!UNICODE_NAME_REGEX.test(val)) {
        error = pageCopy.form.validation.fullNameInvalidChars;
      }
    }

    if (name === 'phoneWhatsapp') {
      if (!val) {
        error = pageCopy.form.validation.phoneRequired;
      } else {
        const digits = val.replace(/\D/g, '');
        const isValidPhone =
          (digits.length === 10) ||
          (digits.length === 12 && digits.startsWith('91')) ||
          (digits.length === 11 && digits.startsWith('0'));

        if (!isValidPhone) {
          error = pageCopy.form.validation.phoneInvalid;
        }
      }
    }

    if (name === 'email') {
      if (val.length > 0) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
          error = pageCopy.form.validation.emailInvalid;
        }
      }
    }

    if (name === 'message') {
      if (!val) {
        error = pageCopy.form.validation.messageRequired;
      } else if (val.length < 10) {
        error = pageCopy.form.validation.messageMinLength;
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

  useEffect(() => {
    const updated: Record<string, string> = {};
    for (const field of ['fullName', 'phoneWhatsapp', 'email', 'message']) {
      if (touched[field]) {
        const err = validateField(field, formData[field as keyof typeof formData]);
        if (err) updated[field] = err;
      }
    }
    setErrors(updated);
    // Re-localize active error messages when switching UI language
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const handleCopyAddress = async () => {
    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(siteConfig.address.fullText);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = siteConfig.address.fullText;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        textArea.style.pointerEvents = 'none';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    trackConversionEvent('copy_address_click', {
      page_path: location.pathname,
      page_language: language,
      button_placement: 'contact_page',
      link_destination: 'copy_address',
    });

    if (copied) {
      setCopyFallbackNotice(false);
      setCopiedAddress(true);
    } else {
      setCopiedAddress(false);
      setCopyFallbackNotice(true);
    }

    window.setTimeout(() => {
      setCopiedAddress(false);
      setCopyFallbackNotice(false);
    }, 3500);
  };

  const handleNativeFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmissionError(false);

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

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSubmissionError(true);
      trackConversionEvent('contact_form_error', {
        page_path: location.pathname,
        page_language: language,
        button_placement: 'contact_page',
        error_category: 'offline',
        link_destination: 'contact_form',
      });
      return;
    }

    const recipient = siteConfig.email;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `[SUJOG Website Enquiry] ${formData.subject} - ${formData.fullName}`,
          Name: formData.fullName.trim(),
          'Phone / WhatsApp': formData.phoneWhatsapp.trim(),
          Email: formData.email.trim() || 'Not provided',
          Subject: formData.subject,
          Language: language,
          Message: formData.message.trim()
        })
      });

      if (!response.ok) {
        setSubmissionError(true);
        trackConversionEvent('contact_form_error', {
          page_path: location.pathname,
          page_language: language,
          button_placement: 'contact_page',
          error_category: response.status >= 500 ? 'server_error' : 'provider_rejection',
          link_destination: 'contact_form',
        });
        return;
      }

      let data: unknown = null;
      try {
        data = await response.json();
      } catch {
        setSubmissionError(true);
        trackConversionEvent('contact_form_error', {
          page_path: location.pathname,
          page_language: language,
          button_placement: 'contact_page',
          error_category: 'invalid_response',
          link_destination: 'contact_form',
        });
        return;
      }

      const isAccepted =
        data !== null &&
        typeof data === 'object' &&
        'success' in data &&
        ((data as { success: unknown }).success === true ||
          (data as { success: unknown }).success === 'true');

      if (!isAccepted) {
        setSubmissionError(true);
        trackConversionEvent('contact_form_error', {
          page_path: location.pathname,
          page_language: language,
          button_placement: 'contact_page',
          error_category: 'provider_rejection',
          link_destination: 'contact_form',
        });
        return;
      }

      setFormSubmitted(true);
      trackConversionEvent('contact_form_success', {
        page_path: location.pathname,
        page_language: language,
        button_placement: 'contact_page',
        link_destination: 'contact_form',
      });
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setSubmissionError(true);
      trackConversionEvent('contact_form_error', {
        page_path: location.pathname,
        page_language: language,
        button_placement: 'contact_page',
        error_category: isTimeout ? 'timeout' : 'network_error',
        link_destination: 'contact_form',
      });
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl({
    language,
    enquiryType: 'general',
    buttonPlacement: 'contact_page',
    customMessage: localizedMessages.contactPage,
  });

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">

      {/* HERO / HEADER SECTION */}
      <section className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-14 md:py-20 border-b border-[#C5A059]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs
            items={routeSeo?.breadcrumbs || []}
            className="mb-4"
          />

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] inline-block px-3.5 py-1 bg-white rounded-full border border-[#C5A059]/30 shadow-2xs mb-3">
            {pageCopy.hero.badge}
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#6B1224] tracking-tight">
            {pageCopy.hero.h1Prefix ? `${pageCopy.hero.h1Prefix} ` : ''}
            <span className="font-cinzel font-bold">SUJOG</span>
            {pageCopy.hero.h1Suffix ? ` ${pageCopy.hero.h1Suffix}` : ''}
          </h1>

          {/* Introductory sentence */}
          <p className="mt-3 text-base sm:text-lg text-gray-700 font-medium">
            {pageCopy.hero.subtitle}
          </p>

          <AlpanaDivider variant="ornate" />

        </div>
      </section>

      {/* FORM AND DIRECT CONTACT DETAILS SECTION */}
      <section className="py-12 md:py-16 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Left Column: Prominent WhatsApp Card + Alternative Contact Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Primary WhatsApp Card */}
              <div className="bg-[#0F2C27] text-white rounded-2xl p-6 sm:p-8 border border-[#C5A059]/50 shadow-sm space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059] block">
                  {pageCopy.whatsappCard.eyebrow}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {pageCopy.whatsappCard.heading}
                </h2>
                <p className="text-sm text-gray-200 leading-relaxed font-light">
                  {pageCopy.whatsappCard.subtitle}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    label={pageCopy.whatsappCard.buttonLabel}
                    ariaLabel={pageCopy.whatsappCard.buttonAria}
                    message={localizedMessages.contactPage}
                    enquiryType="general"
                    buttonPlacement="contact_page"
                    variant="primary"
                    className="w-full sm:w-auto px-7 py-3.5 text-sm border-[#C5A059]/60"
                    iconClassName="w-5 h-5 shrink-0"
                  />
                  <span className="text-xs text-[#C5A059] font-medium">
                    {pageCopy.whatsappCard.numberPrefix} {siteConfig.whatsapp}
                  </span>
                </div>
              </div>

              {/* Contact Form Card (Alternative Contact Method) */}
              <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-[#C5A059]/40 shadow-xs">

                <h2 className="font-serif text-2xl font-bold text-[#6B1224] mb-2">
                  {pageCopy.form.heading}
                </h2>
                <p className="text-xs text-gray-600 mb-6">
                  {pageCopy.form.subtitle}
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
                    title={pageCopy.form.iframeTitle}
                    className="w-full rounded-lg border border-gray-200"
                  >
                    {pageCopy.form.iframeLoading}
                  </iframe>
                </div>
              ) : (
                /* Interactive Contact Form */
                <div>
                  {formSubmitted ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="text-center py-8 space-y-4 bg-white rounded-xl border border-[#C5A059]/30 p-8 shadow-xs"
                    >
                      <div className="w-16 h-16 bg-[#0F2C27]/10 rounded-full flex items-center justify-center text-[#0F2C27] mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-[#0F2C27]" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-[#0F2C27]">
                        {pageCopy.form.successHeadingPrefix}{' '}
                        <span className="font-cinzel">SUJOG</span>{' '}
                        {pageCopy.form.successHeadingSuffix}
                      </h3>
                      <p className="text-sm text-gray-700 max-w-md mx-auto leading-relaxed">
                        {pageCopy.form.successBody}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setFormSubmitted(false);
                            setSubmissionError(false);
                            setTouched({});
                            setErrors({});
                            setFormData({ fullName: '', phoneWhatsapp: '', email: '', subject: 'General Inquiry', message: '' });
                          }}
                          className="px-5 py-2.5 bg-[#6B1224] text-white rounded-md text-xs font-medium hover:bg-[#800020] cursor-pointer"
                        >
                          {pageCopy.form.sendAnotherBtn}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleNativeFormSubmit} className="space-y-4" noValidate>
                      {submissionError && (
                        <div
                          role="alert"
                          aria-live="assertive"
                          className="p-4 sm:p-5 bg-red-50 border border-red-200 rounded-xl space-y-3 text-left"
                        >
                          <div className="flex items-start space-x-2.5 text-red-800">
                            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                            <div className="space-y-1 text-sm">
                              <p className="font-semibold text-red-900">
                                {pageCopy.form.errorHeading}
                              </p>
                              <p className="text-xs text-red-800">
                                {pageCopy.form.errorBody}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                            <WhatsAppButton
                              label={pageCopy.form.errorWhatsAppBtn}
                              ariaLabel={pageCopy.form.errorWhatsAppAria}
                              message={localizedMessages.contactFallback}
                              enquiryType="contact_fallback"
                              buttonPlacement="contact_form_fallback"
                              variant="primary"
                              className="px-5 py-2.5 text-xs"
                            />

                            <a
                              href={`mailto:${siteConfig.email}`}
                              className="inline-flex items-center justify-center space-x-1.5 min-h-[44px] bg-white hover:bg-[#FAF7F2] text-[#6B1224] border border-[#C5A059]/50 px-4 py-2.5 rounded-md text-xs font-semibold transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                              <span>
                                {pageCopy.form.errorEmailPrefix} {siteConfig.email}
                              </span>
                            </a>
                          </div>
                        </div>
                      )}

                      <div>
                        <label htmlFor="contact-fullName" className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          {pageCopy.form.labels.fullName} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(touched.fullName && errors.fullName)}
                          aria-describedby={touched.fullName && errors.fullName ? 'contact-fullName-error' : undefined}
                          placeholder={pageCopy.form.placeholders.fullName}
                          className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors disabled:opacity-60 ${
                            touched.fullName && errors.fullName
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                          }`}
                        />
                        {touched.fullName && errors.fullName && (
                          <p id="contact-fullName-error" role="alert" className="mt-1 text-xs text-red-600 font-medium">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-phoneWhatsapp" className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            {pageCopy.form.labels.phoneWhatsapp} <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-phoneWhatsapp"
                            type="tel"
                            value={formData.phoneWhatsapp}
                            onChange={(e) => handleChange('phoneWhatsapp', e.target.value)}
                            onBlur={() => handleBlur('phoneWhatsapp')}
                            disabled={isSubmitting}
                            aria-invalid={Boolean(touched.phoneWhatsapp && errors.phoneWhatsapp)}
                            aria-describedby={touched.phoneWhatsapp && errors.phoneWhatsapp ? 'contact-phoneWhatsapp-error' : undefined}
                            placeholder={pageCopy.form.placeholders.phoneWhatsapp}
                            className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors disabled:opacity-60 ${
                              touched.phoneWhatsapp && errors.phoneWhatsapp
                                ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                                : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                            }`}
                          />
                          {touched.phoneWhatsapp && errors.phoneWhatsapp && (
                            <p id="contact-phoneWhatsapp-error" role="alert" className="mt-1 text-xs text-red-600 font-medium">{errors.phoneWhatsapp}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                            {pageCopy.form.labels.email}{' '}
                            <span className="text-gray-600 font-normal lowercase">
                              ({pageCopy.form.labels.optionalTag})
                            </span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            disabled={isSubmitting}
                            aria-invalid={Boolean(touched.email && errors.email)}
                            aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                            placeholder={pageCopy.form.placeholders.email}
                            className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors disabled:opacity-60 ${
                              touched.email && errors.email
                                ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                                : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                            }`}
                          />
                          {touched.email && errors.email && (
                            <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          {pageCopy.form.labels.subject} <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="contact-subject"
                          value={formData.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
                          disabled={isSubmitting}
                          className="w-full px-4 py-2.5 bg-white border border-[#C5A059]/40 rounded-md text-sm text-gray-800 focus:outline-hidden focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224] disabled:opacity-60"
                        >
                          {pageCopy.form.subjects.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#6B1224] mb-1">
                          {pageCopy.form.labels.message} <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          onBlur={() => handleBlur('message')}
                          disabled={isSubmitting}
                          aria-invalid={Boolean(touched.message && errors.message)}
                          aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                          placeholder={pageCopy.form.placeholders.message}
                          className={`w-full px-4 py-2.5 bg-white border rounded-md text-sm text-gray-800 focus:outline-hidden transition-colors disabled:opacity-60 ${
                            touched.message && errors.message
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-[#C5A059]/40 focus:border-[#6B1224] focus:ring-1 focus:ring-[#6B1224]'
                          }`}
                        ></textarea>
                        {touched.message && errors.message && (
                          <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-600 font-medium">{errors.message}</p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#6B1224] hover:bg-[#800020] disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-8 py-3 rounded-md text-sm font-semibold transition-all shadow-md cursor-pointer"
                        >
                          {isSubmitting ? (
                            <Loader2 className="w-4 h-4 text-[#C5A059] animate-spin" />
                          ) : (
                            <Send className="w-4 h-4 text-[#C5A059]" />
                          )}
                          <span>
                            {isSubmitting
                              ? renderWithSujogCinzel(pageCopy.form.submittingBtn)
                              : renderWithSujogCinzel(pageCopy.form.submitBtn)}
                          </span>
                        </button>

                        {isSubmitting && (
                          <span role="status" aria-live="polite" className="text-xs text-gray-600 font-medium">
                            {pageCopy.form.submittingStatus}
                          </span>
                        )}
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* Privacy note */}
              <div className="mt-6 pt-4 border-t border-[#C5A059]/30 text-center">
                <p className="text-xs text-gray-600 italic">
                  {pageCopy.form.privacyNote}
                </p>
              </div>

              </div>

              <ShippingInfoCard variant="compact" />
            </div>

            {/* Direct Contact Channels Column */}
            <div className="lg:col-span-5 space-y-6">

              {/* Direct Info Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#C5A059]/40 shadow-xs space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#6B1224] border-b border-[#C5A059]/20 pb-2">
                  {pageCopy.directChannels.heading}
                </h2>

                <div className="space-y-3 text-sm">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${pageCopy.directChannels.whatsappAriaPrefix} ${siteConfig.whatsapp}`}
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        page_path: location.pathname,
                        page_language: language,
                        button_placement: 'contact_page',
                        enquiry_type: 'general',
                        link_destination: 'whatsapp',
                      })
                    }
                    className="p-3 bg-[#F0FDF4] rounded-lg border border-[#16A34A]/40 flex items-center space-x-3 hover:border-[#117A3E] transition-colors min-h-[44px]"
                  >
                    <div className="p-2 bg-[#117A3E] rounded-full text-white">
                      <WhatsAppIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-600 block">
                        {pageCopy.directChannels.whatsappTitle}
                      </span>
                      <span className="font-bold text-[#14532D]">{siteConfig.whatsapp}</span>
                    </div>
                  </a>

                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    aria-label={`${pageCopy.directChannels.telephoneAriaPrefix} ${siteConfig.phone}`}
                    onClick={() =>
                      trackConversionEvent('phone_click', {
                        page_path: location.pathname,
                        page_language: language,
                        button_placement: 'contact_page',
                        link_destination: 'telephone',
                      })
                    }
                    className="p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 flex items-center space-x-3 hover:border-[#6B1224] transition-colors min-h-[44px]"
                  >
                    <div className="p-2 bg-[#6B1224]/10 rounded-full text-[#6B1224]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-600 block">
                        {pageCopy.directChannels.telephoneTitle}
                      </span>
                      <span className="font-bold text-[#6B1224]">{siteConfig.phone}</span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="p-3 bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 flex items-center space-x-3 hover:border-[#6B1224] transition-colors min-h-[44px]"
                  >
                    <div className="p-2 bg-[#6B1224]/10 rounded-full text-[#6B1224]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-xs text-gray-600 block">
                        {pageCopy.directChannels.emailTitle}
                      </span>
                      <span className="font-bold text-[#6B1224] text-xs truncate block">{siteConfig.email}</span>
                    </div>
                  </a>
                </div>

                {/* Social Badges */}
                <div className="pt-3 border-t border-[#C5A059]/20">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-600 block mb-2">
                    {pageCopy.directChannels.followHeading}
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={siteConfig.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="SUJOG Boutique on YouTube"
                      onClick={() =>
                        trackConversionEvent('youtube_click', {
                          page_path: location.pathname,
                          page_language: language,
                          button_placement: 'contact_page',
                          social_platform: 'youtube',
                          link_destination: 'youtube',
                        })
                      }
                      className="p-2.5 min-h-[44px] bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all flex items-center space-x-2 text-xs font-medium"
                    >
                      <Youtube className="w-4 h-4" />
                      <span>YouTube</span>
                    </a>

                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="SUJOG Boutique on Instagram"
                      onClick={() =>
                        trackConversionEvent('instagram_click', {
                          page_path: location.pathname,
                          page_language: language,
                          button_placement: 'contact_page',
                          social_platform: 'instagram',
                          link_destination: 'instagram',
                        })
                      }
                      className="p-2.5 min-h-[44px] bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all flex items-center space-x-2 text-xs font-medium"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>

                    <a
                      href={siteConfig.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="SUJOG Boutique on Facebook"
                      onClick={() =>
                        trackConversionEvent('facebook_click', {
                          page_path: location.pathname,
                          page_language: language,
                          button_placement: 'contact_page',
                          social_platform: 'facebook',
                          link_destination: 'facebook',
                        })
                      }
                      className="p-2.5 min-h-[44px] bg-[#FAF7F2] rounded-lg border border-[#C5A059]/30 text-[#6B1224] hover:bg-[#6B1224] hover:text-white transition-all flex items-center space-x-2 text-xs font-medium"
                    >
                      <Facebook className="w-4 h-4" />
                      <span>Facebook</span>
                    </a>

                    <a
                      href={siteConfig.socials.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.chrome.whatsappChannel.ariaLabel}
                      onClick={() =>
                        trackConversionEvent('whatsapp_channel_click', {
                          page_path: location.pathname,
                          page_language: language,
                          button_placement: 'contact_page',
                          social_platform: 'whatsapp_channel',
                          link_destination: 'whatsapp_channel',
                        })
                      }
                      className="p-2.5 min-h-[44px] bg-[#FAF7F2] rounded-lg border border-[#0F2C27]/35 text-[#0F2C27] hover:bg-[#0F2C27] hover:text-white transition-all flex items-center space-x-2 text-xs font-semibold"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {t.chrome.whatsappChannel.followPrefix}{' '}
                        <span className="font-cinzel font-semibold">SUJOG</span>{' '}
                        {t.chrome.whatsappChannel.followSuffix}
                      </span>
                    </a>
                  </div>
                  <p className="mt-2.5 text-[11px] text-gray-600 leading-relaxed">
                    {t.chrome.whatsappChannel.helperNote}
                  </p>
                </div>

              </div>

              {/* Boutique Store Address Quick Card & Appointment Request */}
              <div className="bg-[#0F2C27] text-white p-6 rounded-2xl border border-[#C5A059]/40 shadow-xs space-y-4">
                <div className="flex items-center space-x-2 text-[#C5A059]">
                  <Store className="w-5 h-5" />
                  <h2 className="font-serif text-lg font-bold">
                    {pageCopy.locationCard.heading}
                  </h2>
                </div>

                {/* Clearly visible Full English Postal Address for navigation accuracy */}
                <div className="bg-white/5 border border-[#C5A059]/30 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C5A059]">
                      {pageCopy.locationCard.englishAddressLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded border border-[#C5A059]/40 transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3 h-3 text-[#86EFAC]" aria-hidden="true" />
                          <span className="text-[#86EFAC]">
                            {pageCopy.locationCard.copiedAddressBtn}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#C5A059]" aria-hidden="true" />
                          <span>{pageCopy.locationCard.copyAddressBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-200 leading-relaxed font-sans">
                    {siteConfig.address.fullText}
                  </p>
                  <div
                    role="status"
                    aria-live="polite"
                    className="min-h-[1rem] text-[11px] font-medium"
                  >
                    {copiedAddress && (
                      <span className="text-[#86EFAC]">
                        {t.visitUs.details.copyConfirmMessage}
                      </span>
                    )}
                    {copyFallbackNotice && (
                      <span className="text-gray-200">
                        {t.visitUs.details.copyFallbackNote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Exterior street sign photo for easy arrival */}
                <figure className="bg-white/5 border border-[#C5A059]/30 rounded-xl p-2.5 space-y-2">
                  <div className="aspect-square w-full max-w-[260px] mx-auto overflow-hidden rounded-lg bg-white">
                    <img
                      src={BOUTIQUE_STREET_SIGN_PHOTO.imageUrl}
                      srcSet={getResponsiveSrcSetWith1200(
                        BOUTIQUE_STREET_SIGN_PHOTO.imageUrl
                      )}
                      sizes="(max-width: 1023px) 78vw, 260px"
                      alt={t.visitUs.streetSign.alt}
                      width={BOUTIQUE_STREET_SIGN_PHOTO.width}
                      height={BOUTIQUE_STREET_SIGN_PHOTO.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
                  <figcaption className="text-[11px] text-gray-200 text-center leading-snug">
                    {t.visitUs.streetSign.title}
                  </figcaption>
                </figure>

                <div className="pt-1 flex items-center justify-between gap-2 text-xs text-[#C5A059]">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.chrome.footer.openingHoursText}</span>
                  </span>
                  <Link
                    to={visitTarget.to}
                    onClick={() =>
                      trackConversionEvent('visit_store_click', {
                        page_path: location.pathname,
                        page_language: language,
                        button_placement: 'contact_page',
                        link_destination: 'visit_store',
                      })
                    }
                    className="font-bold underline hover:text-white flex items-center space-x-1 shrink-0"
                  >
                    <span>{pageCopy.locationCard.visitPageLink}</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <a
                  href={getResolvedGoogleMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('directions_click', {
                      page_path: location.pathname,
                      page_language: language,
                      button_placement: 'contact_page',
                      link_destination: 'maps',
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#C5A059] hover:bg-[#d4af63] text-[#0F2C27] px-4 py-2.5 rounded-md text-xs sm:text-sm font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{pageCopy.locationCard.directionsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <BoutiqueAppointmentAction
                  variant="dark"
                  buttonPlacement="appointment_card"
                />
              </div>

              <GoogleReviewCta buttonPlacement="google_review_card" />

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
