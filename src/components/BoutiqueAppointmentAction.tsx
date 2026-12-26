import React from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { buildAppointmentRequestMessage } from '../utils/whatsapp';
import { ButtonPlacement } from '../utils/conversionEvents';

interface BoutiqueAppointmentActionProps {
  categoryId?: string;
  categoryName?: string;
  label?: string;
  variant?: 'card' | 'dark' | 'compact';
  buttonPlacement?: ButtonPlacement;
  className?: string;
}

export const BoutiqueAppointmentAction: React.FC<
  BoutiqueAppointmentActionProps
> = ({
  categoryId,
  categoryName,
  label,
  variant = 'card',
  buttonPlacement = 'appointment_card',
  className = '',
}) => {
  const { language, t } = useLanguage();
  const copy = t.chrome.appointment;
  const resolvedLabel = label || copy.defaultLabel;
  const message = buildAppointmentRequestMessage(categoryName, language);
  const compactHoursLine = copy.compactHours;

  if (variant === 'compact') {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <WhatsAppButton
          label={resolvedLabel}
          ariaLabel={`${resolvedLabel} (WhatsApp)`}
          message={message}
          enquiryType="appointment_request"
          buttonPlacement={buttonPlacement}
          categoryId={categoryId}
          categoryName={categoryName}
          variant="primary"
          className="w-full sm:w-auto px-5 py-2.5 text-sm sm:whitespace-nowrap text-center leading-tight"
        />
        <p className="text-[11px] text-gray-600">{copy.compactNote}</p>
      </div>
    );
  }

  const isDark = variant === 'dark';

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
        isDark
          ? 'bg-white/10 border-[#C5A059]/45 text-white'
          : 'bg-[#FAF7F2] border-[#C5A059]/40 text-[#0F2C27]'
      } ${className}`}
    >
      <div className="space-y-1">
        <p
          className={`text-[11px] font-semibold uppercase tracking-[0.18em] flex items-center gap-1.5 ${
            isDark ? 'text-[#C5A059]' : 'text-[#85621E]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </p>
        <p
          className={`font-serif text-base sm:text-lg font-bold ${
            isDark ? 'text-white' : 'text-[#0F2C27]'
          }`}
        >
          <span className="font-cinzel">SUJOG</span> {copy.headingSuffix}
        </p>
        <p
          className={`text-xs leading-relaxed tabular-nums ${
            isDark ? 'text-gray-200' : 'text-gray-600'
          }`}
        >
          {compactHoursLine}
        </p>
      </div>

      <WhatsAppButton
        label={resolvedLabel}
        ariaLabel={`${resolvedLabel} (WhatsApp)`}
        message={message}
        enquiryType="appointment_request"
        buttonPlacement={buttonPlacement}
        categoryId={categoryId}
        categoryName={categoryName}
        variant="primary"
        className="w-full px-4 py-3 text-sm sm:whitespace-nowrap text-center leading-tight"
      />

      <p
        className={`text-[11px] leading-snug ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}
      >
        {copy.cardNote}
      </p>
    </div>
  );
};
