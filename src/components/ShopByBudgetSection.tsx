import React from 'react';
import {
  BudgetGroupItem,
  PROPOSED_BUDGET_GROUPS,
} from '../data/homepageDiscovery';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import {
  buildBudgetEnquiryMessage,
  getLocalizedWhatsAppMessages,
} from '../utils/whatsapp';

interface ShopByBudgetSectionProps {
  budgetGroups?: BudgetGroupItem[];
}

export const ShopByBudgetSection: React.FC<ShopByBudgetSectionProps> = ({
  budgetGroups = PROPOSED_BUDGET_GROUPS,
}) => {
  const { language, t } = useLanguage();
  const guidanceCopy = t.home.budgetGuidance;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const verifiedGroups = budgetGroups.filter(
    (group) => group.hasVerifiedInventory
  );

  // Keep fixed Shop by Budget price tiers hidden until backed by verified inventory;
  // show optional conversational WhatsApp budget assistance instead.
  if (verifiedGroups.length === 0) {
    return (
      <section
        aria-labelledby="budget-assistance-heading"
        className="py-4 md:py-5 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 px-4 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                {guidanceCopy.eyebrow}
              </p>
              <h2
                id="budget-assistance-heading"
                className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]"
              >
                {guidanceCopy.heading}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {guidanceCopy.description}
              </p>
            </div>

            <WhatsAppButton
              label={guidanceCopy.ctaLabel}
              ariaLabel={guidanceCopy.ctaAriaLabel}
              message={localizedMessages.budgetAssistance}
              enquiryType="budget_assistance"
              buttonPlacement="budget_assistance"
              variant="secondary"
              className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
            />
          </div>
        </div>
      </section>
    );
  }

  const kurtiBudgets = verifiedGroups.filter((g) => g.categoryGroup === 'kurtis');
  const sareeBudgets = verifiedGroups.filter((g) => g.categoryGroup === 'sarees');

  const renderGroupRow = (title: string, items: BudgetGroupItem[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-3">
        <h3 className="font-serif text-xl font-bold text-[#0F2C27]">{title}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/30 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-gray-600">{item.categoryLabel}</p>
                <p className="font-serif text-2xl font-bold text-[#0F2C27] mt-0.5 tabular-nums">
                  {item.budgetLabel}
                </p>
              </div>
              <WhatsAppButton
                label={`Explore ${item.budgetLabel}`}
                ariaLabel={`Enquire about ${item.categoryLabel} ${item.budgetLabel} on WhatsApp`}
                message={buildBudgetEnquiryMessage({
                  categoryLabel: item.categoryLabel,
                  budgetLabel: item.budgetLabel,
                })}
                enquiryType="budget_enquiry"
                buttonPlacement="shop_by_budget"
                categoryId={
                  item.categoryGroup === 'sarees'
                    ? 'traditional_indian_sarees'
                    : 'daily-wear-kurtis'
                }
                categoryName={item.categoryLabel}
                variant="secondary"
                className="w-full px-4 py-2.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-labelledby="shop-by-budget-heading"
      className="py-12 md:py-16 bg-white border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            Thoughtful Choices
          </p>
          <h2
            id="shop-by-budget-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27] mt-1.5 text-balance"
          >
            Shop by Budget
          </h2>
        </div>

        <div className="space-y-8">
          {renderGroupRow('Kurtis', kurtiBudgets)}
          {renderGroupRow('Sarees', sareeBudgets)}
        </div>
      </div>
    </section>
  );
};
