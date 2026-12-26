import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  BOUTIQUE_GALLERY_PHOTOS,
  BoutiqueGalleryPhotoId,
} from '../data/boutiqueAssets';
import { getResponsiveSrcSetWith1200 } from '../utils/responsiveImages';

export interface BoutiqueGalleryCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  viewLarger: string;
  viewShort: string;
  prevAria: string;
  nextAria: string;
  lightboxSubtitle: string;
  lightboxCloseAria: string;
  items: Record<
    BoutiqueGalleryPhotoId,
    {
      title: string;
      caption: string;
      alt: string;
    }
  >;
}

interface BoutiqueGalleryProps {
  copy: BoutiqueGalleryCopy;
}

export const BoutiqueGallery: React.FC<BoutiqueGalleryProps> = ({ copy }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const swipeStartXRef = useRef<number | null>(null);

  const photos = BOUTIQUE_GALLERY_PHOTOS;
  const activePhoto = activeIndex !== null ? photos[activeIndex] || null : null;
  const activeCopy = activePhoto ? copy.items[activePhoto.id] : null;
  const isOpen = activePhoto !== null;

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus();
        previousFocusRef.current = null;
      }
      return undefined;
    }

    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, photos.length]);

  return (
    <section
      aria-labelledby="boutique-gallery-heading"
      className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            {copy.eyebrow}
          </p>
          <h2
            id="boutique-gallery-heading"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
          >
            {copy.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {photos.map((photo, index) => {
            const itemCopy = copy.items[photo.id];
            return (
              <figure
                key={photo.id}
                id={photo.id}
                className="scroll-mt-28 group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative aspect-square w-full bg-[#FAF7F2] p-2 border-b border-[#C5A059]/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`${copy.viewLarger}: ${itemCopy.title}`}
                    className="block w-full h-full rounded-lg overflow-hidden bg-white cursor-zoom-in focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
                  >
                    <img
                      src={photo.imageUrl}
                      srcSet={getResponsiveSrcSetWith1200(photo.imageUrl)}
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 360px"
                      alt={itemCopy.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-md bg-[#0F2C27]/85 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                      <Expand
                        className="w-3.5 h-3.5 text-[#C5A059]"
                        aria-hidden="true"
                      />
                      <span>{copy.viewShort}</span>
                    </span>
                  </button>
                </div>

                <figcaption className="p-4 space-y-1">
                  <p className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-snug">
                    {itemCopy.title}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {itemCopy.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Click-to-Enlarge Lightbox with Keyboard & Swipe Navigation */}
      {isOpen && activePhoto && activeCopy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="boutique-lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#C5A059]/60 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-[#0F2C27] text-white px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                  <span className="font-cinzel">SUJOG</span>{' '}
                  {copy.lightboxSubtitle} · {(activeIndex ?? 0) + 1} /{' '}
                  {photos.length}
                </p>
                <h3
                  id="boutique-lightbox-title"
                  className="font-serif text-base sm:text-lg font-bold text-white truncate"
                >
                  {activeCopy.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={copy.lightboxCloseAria}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative bg-[#FAF7F2] flex items-center justify-center max-h-[68vh] overflow-hidden p-2 sm:p-4"
              onTouchStart={(event) => {
                swipeStartXRef.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (swipeStartXRef.current === null) return;
                const deltaX =
                  (event.changedTouches[0]?.clientX ?? swipeStartXRef.current) -
                  swipeStartXRef.current;
                swipeStartXRef.current = null;
                if (Math.abs(deltaX) > 36) {
                  setActiveIndex((prev) =>
                    prev === null
                      ? null
                      : (prev + (deltaX < 0 ? 1 : -1) + photos.length) %
                        photos.length
                  );
                }
              }}
            >
              <img
                src={activePhoto.imageUrl}
                alt={activeCopy.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full object-contain rounded-md"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + photos.length) % photos.length
                  )
                }
                aria-label={copy.prevAria}
                className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#0F2C27]/80 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % photos.length
                  )
                }
                aria-label={copy.nextAria}
                className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-[#0F2C27]/80 hover:bg-[#0F2C27] text-white inline-flex items-center justify-center cursor-pointer shadow-md"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:px-6 bg-[#FAF7F2] border-t border-[#C5A059]/30">
              <p className="text-sm text-[#0F2C27]">{activeCopy.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
