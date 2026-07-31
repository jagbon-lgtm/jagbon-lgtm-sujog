import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-[#FAF7F2] border border-[#C5A059]/40 rounded-xl shadow-2xl overflow-hidden p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/20">
          <div className="flex items-center space-x-2 text-[#6B1224]">
            <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
            <h3 className="font-serif text-2xl font-semibold tracking-wide">Privacy Notice</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-[#6B1224] transition-colors rounded-lg hover:bg-[#6B1224]/5"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-4 space-y-4 text-[#2D3748] text-sm leading-relaxed">
          <p className="font-medium text-[#6B1224]">
            At {siteConfig.brandName}, we value your privacy and trust.
          </p>
          <p>
            When you reach out to us via our contact form, phone, or WhatsApp, we collect only the personal information you explicitly provide (such as your name, phone number, email address, and inquiry message).
          </p>
          <div className="bg-white/80 p-4 rounded-lg border border-[#C5A059]/30 space-y-2">
            <h4 className="font-semibold text-xs uppercase tracking-wider text-[#6B1224]">How We Use Your Information</h4>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
              <li>To answer product inquiries, check stock, or assist with boutique visits.</li>
              <li>To contact you regarding your requested fashion or jewelry preferences.</li>
              <li>We <strong>never</strong> sell, share, or rent your personal data to third parties.</li>
              <li>We do not send unsolicited marketing spams or store credit card data.</li>
            </ul>
          </div>
          <p className="text-xs text-gray-600">
            If you wish to update or remove your contact history from our store records, simply reach out to us directly at <span className="text-[#6B1224] font-medium">{siteConfig.email}</span> or visit our store in Bengali Colony, Mahavir Enclave Part-1, New Delhi.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#C5A059]/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#6B1224] hover:bg-[#800020] text-white text-sm font-medium rounded-md transition-all shadow-xs"
          >
            Understand & Close
          </button>
        </div>
      </div>
    </div>
  );
};
