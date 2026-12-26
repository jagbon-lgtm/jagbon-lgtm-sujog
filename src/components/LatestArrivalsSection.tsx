import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Youtube } from 'lucide-react';
import {
  createPreviewFallbackResponse,
  fetchYouTubeFeed,
  getYouTubePlaylistUrl,
  selectDeduplicatedHomepageShowcase,
  YouTubeFeedVideo,
} from '../data/youtubeVideos';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import { FeaturedVideoThumbnail } from './FeaturedVideoThumbnail';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { isAnalyticsCollectionActive } from '../analytics/ga4Adapter';
import { subscribeConsentChange } from '../analytics/consent';

const YouTubePlayerModal = lazy(() => import('./YouTubePlayerModal'));

const INITIAL_FALLBACK_FEED = createPreviewFallbackResponse();

/**
 * Unique Collection video showcase section (separated from the New Arrivals
 * product gallery so the gallery can appear immediately below the hero).
 */
export const LatestArrivalsSection: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const copy = t.chrome.videos.latestArrivals;
  const cardCopy = t.chrome.videos.videoCard;
  const uniqueCollectionTarget = localizeHref('/unique-collection');
  const localizedMessages = getLocalizedWhatsAppMessages(language);
  const latestDesignsMsg = localizedMessages.latestDesigns;
  const whatsappUpdatesMsg = localizedMessages.whatsappUpdatesRequest;

  const sectionRef = useRef<HTMLElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const hasTriggeredFetchRef = useRef(false);
  const hasTrackedGalleryViewRef = useRef(false);

  const [featuredVideo, setFeaturedVideo] = useState<YouTubeFeedVideo | null>(
    () => INITIAL_FALLBACK_FEED.collectionVideos[0] || null
  );
  const [isVerifiedLive, setIsVerifiedLive] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState(() =>
    getYouTubePlaylistUrl('unique_collection')
  );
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
    const { collectionShowcase } = selectDeduplicatedHomepageShowcase(feed, 3);
    const chosen = collectionShowcase[0] || feed.collectionVideos[0] || null;
    if (chosen) {
      setFeaturedVideo(chosen);
      setIsVerifiedLive(chosen.feedOrigin === 'live');
    }
    setPlaylistUrl(
      getYouTubePlaylistUrl(
        'unique_collection',
        feed.playlists.uniqueCollection.playlistId
      )
    );
    setHasResolvedFeed(true);
  }, []);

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
              button_placement: 'unique_collection_showcase',
              playlist_type: 'unique_collection',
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
      button_placement: 'unique_collection_showcase',
      video_id: video.videoId,
      video_title: video.title,
      playlist_type: 'unique_collection',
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
      aria-labelledby="latest-arrivals-heading"
      className="py-8 md:py-11 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-unique-collection-showcase="true"
          className="bg-white rounded-2xl border border-[#C5A059]/35 p-5 sm:p-8 lg:p-10 shadow-xs space-y-6"
        >
          {/* Desktop: Left (Heading, Description, CTAs) | Right (Featured Thumbnail)
              Mobile:  Heading -> Featured Thumbnail -> Description -> CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:grid-rows-[auto_auto_auto] gap-y-5 lg:gap-x-10 lg:gap-y-4 items-center">
            {/* Heading */}
            <div className="order-1 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                <span className="font-cinzel">SUJOG</span> Unique Collection
              </p>
              <h2
                id="latest-arrivals-heading"
                className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
              >
                {copy.headingPrefix} <span className="font-cinzel">SUJOG</span>
                {copy.headingSuffix ? ` ${copy.headingSuffix}` : ''}
              </h2>
            </div>

            {/* Featured Video Thumbnail */}
            {featuredVideo && (
              <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-3 flex justify-center lg:justify-end">
                <FeaturedVideoThumbnail
                  video={featuredVideo}
                  playlistType="unique_collection"
                  isVerifiedLatest={isVerifiedLive}
                  onPlay={handleOpenVideo}
                  position={1}
                />
              </div>
            )}

            {/* Description */}
            <div className="order-3 lg:col-start-1 lg:row-start-2 text-center lg:text-left space-y-2 max-w-xl mx-auto lg:mx-0">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                {copy.subtitle}
              </p>
              <p className="text-xs text-gray-600">{copy.evolvingNote}</p>
            </div>

            {/* CTA Buttons */}
            <div className="order-4 lg:col-start-1 lg:row-start-3 lg:self-start flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to={uniqueCollectionTarget.to}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/50 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <span>
                  {copy.exploreMoreBtn}
                  {uniqueCollectionTarget.isEnglishOnlyDestination &&
                  !copy.exploreMoreBtn.includes(t.brand.englishNoteTag)
                    ? ` (${t.brand.englishNoteTag})`
                    : ''}
                </span>
                <ChevronRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                label={copy.fallbackWhatsAppBtn}
                ariaLabel={`${copy.fallbackWhatsAppBtn} (WhatsApp)`}
                message={latestDesignsMsg}
                enquiryType="latest_designs"
                buttonPlacement="latest_arrivals"
                categoryId="new-arrivals"
                categoryName="New Arrivals"
                variant="primary"
                className="w-full sm:w-auto px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
              />

              <a
                href={playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('youtube_click', {
                    page_path: location.pathname,
                    button_placement: 'unique_collection_showcase',
                    social_platform: 'youtube',
                    link_destination: 'youtube',
                  })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <Youtube className="w-4 h-4 text-[#0F2C27] shrink-0" aria-hidden="true" />
                <span>{cardCopy.viewAllVideosBtn}</span>
              </a>
            </div>
          </div>

          <div className="pt-5 border-t border-[#C5A059]/25 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
                {copy.updatesInvite.eyebrow}
              </p>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#0F2C27]">
                {copy.updatesInvite.heading}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {copy.updatesInvite.description}
              </p>
              <p className="text-xs text-gray-600">
                {copy.updatesInvite.permissionNote}
              </p>
            </div>

            <WhatsAppButton
              label={copy.updatesInvite.ctaLabel}
              ariaLabel={`${copy.updatesInvite.ctaLabel} (WhatsApp)`}
              message={whatsappUpdatesMsg}
              enquiryType="whatsapp_updates_request"
              buttonPlacement="whatsapp_updates"
              categoryId="new-arrivals"
              categoryName="New Arrivals"
              variant="secondary"
              className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
            />
          </div>
        </div>
      </div>

      {activeVideo && (
        <Suspense fallback={null}>
          <YouTubePlayerModal
            video={activeVideo.video}
            videoPosition={activeVideo.position}
            playlistType="unique_collection"
            buttonPlacement="unique_collection_modal"
            onClose={handleCloseModal}
            restoreFocusTo={activeTriggerRef.current}
          />
        </Suspense>
      )}
    </section>
  );
};
