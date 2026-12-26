import React from 'react';
import {
  CustomerReviewItem,
  VERIFIED_CUSTOMER_REVIEWS,
} from '../data/homepageDiscovery';

interface CustomerReviewsSectionProps {
  reviews?: CustomerReviewItem[];
}

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  reviews = VERIFIED_CUSTOMER_REVIEWS,
}) => {
  // Remain completely hidden until genuine customer reviews are provided.
  if (reviews.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="py-12 md:py-16 bg-white border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            Community Trust
          </p>
          <h2
            id="customer-reviews-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0F2C27] mt-1.5 text-balance"
          >
            From Our Visitors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/30 p-6 flex flex-col justify-between gap-4"
            >
              <p className="text-sm text-gray-700 leading-relaxed">
                “{review.reviewText}”
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-[#C5A059]/20">
                {review.customerPhotoUrl && (
                  <img
                    src={review.customerPhotoUrl}
                    alt={`${review.customerName} — SUJOG Boutique customer`}
                    width={40}
                    height={40}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#C5A059]/40"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F2C27] truncate">
                    {review.customerName}
                  </p>
                  <p className="text-xs text-gray-600">
                    {review.verifiedSource} · {review.reviewDate}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
