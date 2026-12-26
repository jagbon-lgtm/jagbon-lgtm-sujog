import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Send, Youtube } from 'lucide-react';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { FeaturedVideoThumbnail } from './FeaturedVideoThumbnail';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { isAnalyticsCollectionActive } from '../analytics/ga4Adapter';
import { subscribeConsentChange } from '../analytics/consent';
import {
  createPreviewFallbackResponse,
  fetchYouTubeFeed,
  selectDeduplicatedHomepageShowcase,
  VERIFIED_CHANNEL_URL,
  YouTubeFeedVideo,
} from '../data/youtubeVideos';

const YouTubePlayerModal = lazy(() => import('./YouTubePlayerModal'));

const INITIAL_FALLBACK_FEED = createPreviewFallbackResponse();

export const StyleWithSutapaSection: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.chrome.videos.styleWithSutapa;
  const stylePageTarget = localizeHref('/style-with-sutapa');
  const contactPageTarget = localizeHref('/contact-us');
  const stylingWhatsAppMsg = getLocalizedWhatsAppMessages(language).stylingAssistance;

  const sectionRef = useRef<HTMLElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const hasTriggeredFetchRef = useRef(false);
  const hasTrackedGalleryViewRef = useRef(false);

  const [featuredVideo, setFeaturedVideo] = useState<YouTubeFeedVideo | null>(
    () => INITIAL_FALLBACK_FEED.styleVideos[0] || null
  );
  const [isVerifiedLive, setIsVerifiedLive] = useState(false);
  const [hasResolvedFeed, setHasResolvedFeed] = useState(false);
  const [consentRevision, setConsentRevision] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{
    video: YouTubeFeedVideo;
    position: number;
  } | null>(null);

  useEffect(() => {
    return subscribeConsentChange((status) => {
      if (status === 'declined') {
        hasTrackedGalleryViewRef.current = false;
      }
      setConsentRevision((prev) => prev + 1);
    });
  }, []);

  const loadFeedOnce = useCallback(async () => {
    if (hasTriggeredFetchRef.current) return;
    hasTriggeredFetchRef.current = true;
    const feed = await fetchYouTubeFeed();
    const { styleShowcase } = selectDeduplicatedHomepageShowcase(feed, 3);
    const chosen = styleShowcase[0] || feed.styleVideos[0] || null;
    if (chosen) {
      setFeaturedVideo(chosen);
      setIsVerifiedLive(chosen.feedOrigin === 'live');
    }
    setHasResolvedFeed(true);
  }, []);

  // Fetch live feed as Style with Sutapa approaches the viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      void loadFeedOnce();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            void loadFeedOnce();
            break;
          }
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [loadFeedOnce]);

  // Measure video_gallery_view once when genuine live video is visible & analytics is active
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !hasResolvedFeed ||
      !isVerifiedLive ||
      !featuredVideo ||
      hasTrackedGalleryViewRef.current ||
      !isAnalyticsCollectionActive()
    ) {
      return;
    }

    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!isAnalyticsCollectionActive()) return;
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTrackedGalleryViewRef.current) {
            hasTrackedGalleryViewRef.current = true;
            observer.disconnect();
            trackConversionEvent('video_gallery_view', {
              page_path: location.pathname,
              button_placement: 'style_with_sutapa',
              playlist_type: 'style_with_sutapa',
              link_destination: 'youtube',
            });
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasResolvedFeed, isVerifiedLive, featuredVideo, consentRevision, location.pathname]);

  const handleOpenVideo = (
    video: YouTubeFeedVideo,
    position: number,
    triggerEl: HTMLElement | null
  ) => {
    activeTriggerRef.current = triggerEl;
    setActiveVideo({ video, position });
    trackConversionEvent('video_play_click', {
      page_path: location.pathname,
      button_placement: 'style_with_sutapa',
      video_id: video.videoId,
      video_title: video.title,
      playlist_type: 'style_with_sutapa',
      video_position: position,
      link_destination: 'youtube',
    });
  };

  const handleCloseModal = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="style-with-sutapa"
      aria-labelledby="style-with-sutapa-heading"
      className="scroll-mt-32 py-8 md:py-11 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white rounded-2xl border border-[#C5A059]/35 p-5 sm:p-8 lg:p-10 shadow-xs">
          {/* Desktop: tight vertically centered editorial column (left) + 9:16 video card (right)
              Mobile:  Heading & tagline -> 9:16 Video -> Body & benefits -> CTAs */}
          <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:items-center gap-5 lg:gap-12">
            {/* Editorial Left Stack — `contents` on mobile preserves Heading -> Video -> Body -> CTAs without duplicating DOM */}
            <div className="contents lg:flex lg:flex-col lg:justify-center lg:gap-4">
              {/* Eyebrow, Heading & Tagline */}
              <div className="order-1 text-center lg:text-left space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                  {copy.eyebrowSuffix}
                </p>
                <h2
                  id="style-with-sutapa-heading"
                  className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
                >
                  {copy.heading}
                </h2>
                <p className="font-serif text-base sm:text-lg font-semibold text-[#85621E] pt-0.5">
                  {copy.tagline}
                </p>
              </div>

              {/* Body Copy & 4 Key Benefits */}
              <div className="order-3 space-y-4 max-w-xl mx-auto lg:mx-0">
                <p className="text-center lg:text-left text-sm sm:text-base text-gray-700 leading-relaxed">
                  {copy.subtitle}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-left">
                  {copy.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#0F2C27] leading-snug"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="order-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to={stylePageTarget.to}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/50 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <span>
                    {copy.exploreAllBtn}
                    {stylePageTarget.isEnglishOnlyDestination &&
                    !copy.exploreAllBtn.includes(t.brand.englishNoteTag)
                      ? ` (${t.brand.englishNoteTag})`
                      : ''}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href={VERIFIED_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('youtube_subscribe_click', {
                      page_path: location.pathname,
                      button_placement: 'style_with_sutapa',
                      social_platform: 'youtube',
                      link_destination: 'youtube',
                    })
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <Youtube className="w-4 h-4 text-[#0F2C27] shrink-0" aria-hidden="true" />
                  <span>{copy.subscribeYouTubeBtn}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Featured / Latest 9:16 Video Thumbnail */}
            {featuredVideo && (
              <div className="order-2 lg:order-none flex justify-center lg:justify-end">
                <FeaturedVideoThumbnail
                  video={featuredVideo}
                  playlistType="style_with_sutapa"
                  isVerifiedLatest={isVerifiedLive}
                  onPlay={handleOpenVideo}
                  position={1}
                />
              </div>
            )}
          </div>
        </div>

        {/* Concise Personal Styling Assistance strip */}
        <div className="w-full max-w-4xl mx-auto bg-white rounded-xl border border-[#C5A059]/35 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="font-serif text-base sm:text-lg font-bold text-[#0F2C27]">
              {copy.personalStylingTitle}
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              {copy.personalStylingSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 shrink-0">
            <WhatsAppButton
              label={copy.askSutapaBtn}
              ariaLabel={`${copy.askSutapaBtn} (WhatsApp)`}
              message={stylingWhatsAppMsg}
              enquiryType="styling"
              buttonPlacement="styling_section"
              variant="primary"
              className="w-full sm:w-auto px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
            />
            <Link
              to={contactPageTarget.to}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 px-2 py-2 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
              <span>
                {copy.enquiryFormLink}
                {contactPageTarget.isEnglishOnlyDestination &&
                !copy.enquiryFormLink.includes(t.brand.englishNoteTag)
                  ? ` (${t.brand.englishNoteTag})`
                  : ''}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Lazy-loaded Video Player Modal (only fetched/mounted when customer initiates Play) */}
      {activeVideo && (
        <Suspense fallback={null}>
          <YouTubePlayerModal
            video={activeVideo.video}
            videoPosition={activeVideo.position}
            playlistType="style_with_sutapa"
            buttonPlacement="style_with_sutapa_modal"
            onClose={handleCloseModal}
            restoreFocusTo={activeTriggerRef.current}
          />
        </Suspense>
      )}
    </section>
  );
};
