/**
 * Centralised commercial policy configuration for SUJOG Boutique.
 *
 * Single source of truth for owner-approved shipping, payment, and
 * enquiry-handling policies consumed across UI components, WhatsApp
 * templates, and structured data.
 *
 * IMPORTANT:
 * - Do NOT invent international shipping rates, eligible countries, customs
 *   terms, courier partners, or guaranteed delivery timelines here.
 * - Return, exchange, refund, cancellation, and damaged-item policies remain
 *   pending separate owner approval and are NOT published on the storefront.
 */

export const COMMERCIAL_POLICIES = {
  businessModel: 'digital_showroom_and_physical_boutique' as const,
  primaryEnquiryChannel: 'whatsapp' as const,
  contactEmail: 'info@sujog.in',
  formProviderName: 'FormSubmit.co',

  shipping: {
    coverage: 'pan_india' as const,
    freeShippingThresholdsInr: {
      delhiNcr: 1000,
      restOfIndia: 5000,
    },
    calculationBasis: 'final_merchandise_value_after_applicable_discounts' as const,
    belowThresholdCharges: 'confirmed_via_whatsapp_by_pincode' as const,
    dispatchAndDeliveryEstimates: 'confirmed_individually_via_whatsapp' as const,
    internationalEnquiriesWelcome: true,
    internationalTerms: 'subject_to_individual_confirmation' as const,
  },

  payments: {
    onlineMethods: ['UPI'] as const,
    upiOnly: true,
    cashOnDeliveryAvailable: false,
  },

  /**
   * Explicitly tracked as unapproved so they are never accidentally invented
   * or rendered as active boutique policy terms.
   */
  pendingOwnerApproval: [
    'returns',
    'exchanges',
    'refunds',
    'order_cancellations',
    'damaged_or_defective_products',
  ] as const,
} as const;

export function formatInrThreshold(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
