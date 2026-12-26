import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Send,
  Store,
  Youtube,
} from 'lucide-react';
import { useLanguage } from '../i18n';
import { getRouteSEO } from '../seo/seoConfig';
import {
  createPreviewFallbackResponse,
  fetchYouTubeFeed,
  getYouTubePlaylistUrl,
  YouTubeFeedVideo,
} from '../data/youtubeVideos';
import { AlpanaDivider } from '../components/AlpanaDivider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewArrivalsGallerySection } from '../components/NewArrivalsGallerySection';
import { FeaturedVideoThumbnail } from '../components/FeaturedVideoThumbnail';
import { VideoShowcaseCard } from '../components/VideoShowcaseCard';
import { siteConfig } from '../config';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';
import { isAnalyticsCollectionActive } from '../analytics/ga4Adapter';
import { subscribeConsentChange } from '../analytics/consent';

const YouTubePlayerModal = lazy(() => import('../components/YouTubePlayerModal'));

const INITIAL_FALLBACK_FEED = createPreviewFallbackResponse();

export const UniqueCollection: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const pageCopy = t.uniqueCollection;
  const cardCopy = t.chrome.videos.videoCard;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const hasTrackedGalleryViewRef = useRef(false);

  const [videos, setVideos] = useState<YouTubeFeedVideo[]>(
    () => INITIAL_FALLBACK_FEED.collectionVideos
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

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO('/unique-collection');

  const collectionsTarget = localizeHref('/collections');
  const styleTarget = localizeHref('/style-with-sutapa');
  const sareesTarget = localizeHref('/traditional-indian-sarees');
  const bengaliSareesTarget = localizeHref('/bengali-sarees');
  const kurtisTarget = localizeHref('/kurtis');
  const adTarget = localizeHref('/american-diamond-jewellery');
  const goldPlatedTarget = localizeHref('/gold-plated-jewellery');
  const oxidizedTarget = localizeHref('/oxidized-jewellery');
  const visitTarget = localizeHref('/visit-us');
  const contactTarget = localizeHref('/contact-us');

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.replace(/^#/, ''));
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo(0, 0);
      }, 50);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    return subscribeConsentChange((status) => {
      if (status === 'declined') {
        hasTrackedGalleryViewRef.current = false;
      }
      setConsentRevision((prev) => prev + 1);
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let active = true;
    void fetchYouTubeFeed().then((feed) => {
      if (!active) return;
      setVideos(feed.collectionVideos);
      setIsVerifiedLive(feed.playlists.uniqueCollection.origin === 'live');
      setPlaylistUrl(
        getYouTubePlaylistUrl(
          'unique_collection',
          feed.playlists.uniqueCollection.playlistId
        )
      );
      setHasResolvedFeed(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !hasResolvedFeed ||
      !isVerifiedLive ||
      videos.length === 0 ||
      hasTrackedGalleryViewRef.current ||
      !isAnalyticsCollectionActive()
    ) {
      return;
    }
    hasTrackedGalleryViewRef.current = true;
    trackConversionEvent('video_gallery_view', {
      page_path: location.pathname,
      page_language: language,
      button_placement: 'unique_collection_page',
      playlist_type: 'unique_collection',
      link_destination: 'youtube',
    });
  }, [hasResolvedFeed, isVerifiedLive, videos.length, consentRevision, location.pathname, language]);

  const handleOpenVideo = (
    video: YouTubeFeedVideo,
    position: number,
    triggerEl: HTMLElement | null
  ) => {
    activeTriggerRef.current = triggerEl;
    setActiveVideo({ video, position });
    trackConversionEvent('video_play_click', {
      page_path: location.pathname,
      page_language: language,
      button_placement: 'unique_collection_page',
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

  const scrollGallery = (direction: 'prev' | 'next') => {
    const track = carouselRef.current;
    if (!track) return;
    const step = Math.max(260, track.clientWidth * 0.8);
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const featuredVideo = videos[0] || null;
  const recentVideos = featuredVideo
    ? videos.filter((v) => v.videoId !== featuredVideo.videoId).slice(0, 3)
    : [];

  return (
    <div className="bg-[#FAF7F2] text-[#2D3748] min-h-screen">
      {/* 1. Breadcrumb and Concise Page Introduction */}
      <section
        aria-labelledby="unique-collection-heading"
        className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-8 sm:py-10 md:py-12 border-b border-[#C5A059]/25"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex justify-start">
            <Breadcrumbs
              items={routeSeo?.breadcrumbs || []}
              className="!justify-start"
            />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              <span className="font-cinzel font-bold">SUJOG</span>{' '}
              {pageCopy.hero.eyebrowSuffix}
            </p>
            <h1
              id="unique-collection-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2C27] tracking-tight leading-tight text-balance"
            >
              {pageCopy.hero.h1 ? (
                pageCopy.hero.h1.split('SUJOG').map((part, idx, arr) => (
                  <React.Fragment key={idx}>
                    {part}
                    {idx < arr.length - 1 && (
                      <span className="font-cinzel">SUJOG</span>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <>
                  {pageCopy.hero.h1Prefix ? `${pageCopy.hero.h1Prefix} ` : ''}
                  <span className="font-cinzel">SUJOG</span>
                  {pageCopy.hero.h1Suffix}
                </>
              )}
            </h1>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-light">
              {pageCopy.hero.subtitle.split('SUJOG').map((part, idx, arr) => (
                <React.Fragment key={idx}>
                  {part}
                  {idx < arr.length - 1 && (
                    <span className="font-cinzel font-semibold">SUJOG</span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div
            role="note"
            className="bg-white rounded-xl border border-[#C5A059]/45 px-4 py-3.5 sm:px-5 flex items-start gap-3 max-w-3xl mx-auto"
          >
            <Info className="w-5 h-5 text-[#85621E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#0F2C27] font-medium leading-relaxed">
              {pageCopy.hero.evolvingNotice}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 pt-1">
            <a
              href="#new-arrivals"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#E8D5A8] px-6 py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/55 transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <span>{pageCopy.hero.jumpToArrivalsBtn || 'View New Arrivals'}</span>
              <ChevronDown className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
            </a>

            <WhatsAppButton
              label={pageCopy.hero.primaryCta}
              ariaLabel={pageCopy.hero.primaryCtaAria}
              message={localizedMessages.uniqueCollectionFallback}
              enquiryType="youtube_similar_designs"
              buttonPlacement="unique_collection_page"
              playlistType="unique_collection"
              variant="primary"
              className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base whitespace-nowrap"
            />

            <Link
              to={collectionsTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap"
            >
              <span>{pageCopy.hero.browseCollectionsBtn}</span>
              <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. New Arrivals Product Gallery (5 verified products, 12 Cloudinary images) */}
      <NewArrivalsGallerySection
        sectionId="new-arrivals"
        headingId="unique-new-arrivals-heading"
        backgroundClass="bg-white"
        buttonPlacement="unique_collection_page"
        showExploreAllCta={false}
      />

      {/* 3. Unique Collection Featured YouTube Video */}
      {featuredVideo && (
        <section
          aria-labelledby="unique-featured-video-heading"
          className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-[#C5A059]/35 p-5 sm:p-8 lg:p-10 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-6 lg:gap-10 items-center">
                <div className="space-y-4 text-center lg:text-left">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                      {pageCopy.featuredVideo?.eyebrow || 'Featured Video Showcase'}
                    </p>
                    <h2
                      id="unique-featured-video-heading"
                      className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F2C27] text-balance"
                    >
                      {pageCopy.featuredVideo?.heading || 'Watch the Latest Unique Collection Video'}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
                    {pageCopy.featuredVideo?.subtitle || pageCopy.videoGallery.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                    <a
                      href={playlistUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('youtube_click', {
                          page_path: location.pathname,
                          page_language: language,
                          button_placement: 'unique_collection_page',
                          social_platform: 'youtube',
                          link_destination: 'youtube',
                        })
                      }
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-5 py-3 rounded-md text-sm font-semibold border border-[#C5A059]/50 transition-colors whitespace-nowrap"
                    >
                      <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{cardCopy.viewAllVideosBtn}</span>
                    </a>
                    <WhatsAppButton
                      label={pageCopy.hero.primaryCta}
                      ariaLabel={pageCopy.hero.primaryCtaAria}
                      message={localizedMessages.uniqueCollectionFallback}
                      enquiryType="youtube_similar_designs"
                      buttonPlacement="unique_collection_page"
                      playlistType="unique_collection"
                      variant="primary"
                      className="w-full sm:w-auto px-5 py-3 text-sm whitespace-nowrap"
                    />
                  </div>
                </div>

                <div className="flex justify-center lg:justify-end">
                  <FeaturedVideoThumbnail
                    video={featuredVideo}
                    playlistType="unique_collection"
                    isVerifiedLatest={isVerifiedLive}
                    onPlay={handleOpenVideo}
                    position={1}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. More Recent Videos */}
      <section
        aria-labelledby="unique-showcases-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.videoGallery.eyebrow}
              </p>
              <h2
                id="unique-showcases-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {recentVideos.length > 0
                  ? cardCopy.recentVideosHeading
                  : pageCopy.videoGallery.heading}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md">
              {pageCopy.videoGallery.subtitle}
            </p>
          </div>

          {recentVideos.length > 0 ? (
            <>
              {recentVideos.length > 1 && (
                <div className="flex md:hidden items-center justify-between gap-2">
                  <span className="text-xs font-medium text-gray-600">
                    {pageCopy.videoGallery.swipeHint}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollGallery('prev')}
                      aria-label={pageCopy.videoGallery.prevAria}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md bg-[#FAF7F2] border border-[#C5A059]/50 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollGallery('next')}
                      aria-label={pageCopy.videoGallery.nextAria}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md bg-[#FAF7F2] border border-[#C5A059]/50 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              <div
                ref={carouselRef}
                role="region"
                aria-label={pageCopy.videoGallery.regionAria}
                className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 scroll-smooth ${
                  recentVideos.length === 1
                    ? 'md:grid md:grid-cols-1 md:max-w-[290px] md:mx-auto'
                    : recentVideos.length === 2
                      ? 'md:grid md:grid-cols-2 md:max-w-[610px] md:mx-auto md:gap-6'
                      : 'md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6'
                } md:overflow-visible md:pb-0`}
              >
                {recentVideos.map((video, idx) => (
                  <VideoShowcaseCard
                    key={video.videoId}
                    video={video}
                    position={idx + 2}
                    playlistType="unique_collection"
                    buttonPlacement="unique_collection_page"
                    layout="carousel"
                    isSingle={recentVideos.length === 1}
                    onPlay={handleOpenVideo}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 px-6 py-7 text-center space-y-3">
              <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed font-light">
                {pageCopy.videoGallery.fallbackDescription}
              </p>
              <div className="pt-1 flex justify-center">
                <Link
                  to={styleTarget.to}
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4 px-3 py-2"
                >
                  <span>{pageCopy.hero.watchStylingBtn}</span>
                  <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center gap-2.5 pt-2">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('youtube_click', {
                    page_path: location.pathname,
                    page_language: language,
                    button_placement: 'unique_collection_page',
                    social_platform: 'youtube',
                    link_destination: 'youtube',
                  })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/50 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{cardCopy.viewAllVideosBtn}</span>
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
                    button_placement: 'unique_collection_page',
                    social_platform: 'whatsapp_channel',
                    link_destination: 'whatsapp_channel',
                  })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#0F2C27]/45 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#117A3E]" />
                <span>
                  {t.chrome.whatsappChannel.followPrefix}{' '}
                  <span className="font-cinzel">SUJOG</span>{' '}
                  {t.chrome.whatsappChannel.followSuffix}
                </span>
              </a>
            </div>
            <p className="text-xs text-gray-600 text-center max-w-xl">
              {t.chrome.whatsappChannel.helperNote}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Enquire Directly with Sutapa */}
      <section
        aria-labelledby="how-showroom-works-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {pageCopy.howItWorks.eyebrow}
            </p>
            <h2
              id="how-showroom-works-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pageCopy.howItWorks.heading}
            </h2>
            <AlpanaDivider variant="simple" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pageCopy.howItWorks.steps.map((step) => (
              <div
                key={step.stepLabel}
                className="bg-white rounded-xl border border-[#C5A059]/35 p-5 space-y-2"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#85621E]">
                  {step.stepLabel}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Existing Collection Category Links */}
      <section
        aria-labelledby="unique-categories-heading"
        className="py-10 md:py-12 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {pageCopy.categoriesSection?.eyebrow || 'Explore More Categories'}
            </p>
            <h2
              id="unique-categories-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pageCopy.categoriesSection?.heading || 'Browse Our Collections'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              to={sareesTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.traditionalSarees}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to={bengaliSareesTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.bengaliSarees}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to={kurtisTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.kurtis}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to={adTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.adJewellery}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to={goldPlatedTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.goldPlatedJewellery}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
            <Link
              to={oxidizedTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="font-serif text-base font-bold text-[#0F2C27]">
                {pageCopy.howItWorks.quickLinks.oxidizedJewellery}
              </span>
              <ChevronRight className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Digital Showroom Guide */}
      {pageCopy.showroomInfo && (
        <section
          aria-labelledby="unique-showroom-guide-heading"
          className="py-10 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-[#C5A059]/45 p-5 sm:p-6 lg:p-7 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.showroomInfo.eyebrow}
              </p>
              <h2
                id="unique-showroom-guide-heading"
                className="font-serif text-xl sm:text-2xl font-bold text-[#0F2C27]"
              >
                {pageCopy.showroomInfo.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {pageCopy.showroomInfo.body}
              </p>
              <p className="text-xs sm:text-sm text-[#0F2C27] bg-[#FAF7F2] border-l-2 border-[#C5A059] px-3.5 py-2.5 rounded-r-lg leading-relaxed">
                {pageCopy.showroomInfo.note}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 8. Frequently Asked Questions (Synced with FAQPage JSON-LD) */}
      {pageCopy.faqs && pageCopy.faqs.items.length > 0 && (
        <section
          aria-labelledby="unique-faq-heading"
          className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.faqs.eyebrow}
              </p>
              <h2
                id="unique-faq-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {pageCopy.faqs.heading}
              </h2>
            </div>

            <div className="space-y-3">
              {pageCopy.faqs.items.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 open:border-[#85621E]/70 transition-colors"
                >
                  <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#0F2C27] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-xl">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="w-4 h-4 text-[#85621E] shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 pt-3 text-sm text-gray-700 leading-relaxed border-t border-[#C5A059]/15 mt-1">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Boutique Visit CTA */}
      <section className="py-10 md:py-12 bg-[#0F2C27] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {pageCopy.bottomCta.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed font-light">
            {pageCopy.bottomCta.subtitle}
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton
              label={pageCopy.bottomCta.whatsappBtn}
              ariaLabel={pageCopy.bottomCta.whatsappAria}
              message={localizedMessages.uniqueCollectionFallback}
              enquiryType="youtube_similar_designs"
              buttonPlacement="unique_collection_page"
              playlistType="unique_collection"
              variant="primary"
              className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base border-[#C5A059]/60 whitespace-nowrap"
            />
            <Link
              to={visitTarget.to}
              onClick={() =>
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  page_language: language,
                  button_placement: 'unique_collection_page',
                  link_destination: 'visit_store',
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white/10 hover:bg-white/15 text-white px-6 py-3.5 rounded-md text-sm sm:text-base font-semibold border border-white/30 transition-colors whitespace-nowrap"
            >
              <Store className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>{pageCopy.bottomCta.visitBtn}</span>
            </Link>
            <Link
              to={contactTarget.to}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-transparent hover:bg-white/10 text-white px-6 py-3.5 rounded-md text-sm sm:text-base font-semibold border border-white/30 transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>{pageCopy.bottomCta.enquiryFormBtn}</span>
            </Link>
          </div>
        </div>
      </section>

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
    </div>
  );
};
