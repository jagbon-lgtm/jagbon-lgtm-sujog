import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gem,
  Layers,
  Send,
  Sparkles,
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

export const StyleWithSutapa: React.FC = () => {
  const location = useLocation();
  const { language, t, localizeHref } = useLanguage();
  const pageCopy = t.styleWithSutapa;
  const cardCopy = t.chrome.videos.videoCard;
  const localizedMessages = getLocalizedWhatsAppMessages(language);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const hasTrackedGalleryViewRef = useRef(false);

  const [videos, setVideos] = useState<YouTubeFeedVideo[]>(
    () => INITIAL_FALLBACK_FEED.styleVideos
  );
  const [isVerifiedLive, setIsVerifiedLive] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState(() =>
    getYouTubePlaylistUrl('style_with_sutapa')
  );
  const [hasResolvedFeed, setHasResolvedFeed] = useState(false);
  const [consentRevision, setConsentRevision] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{
    video: YouTubeFeedVideo;
    position: number;
  } | null>(null);

  const routeSeo =
    getRouteSEO(location.pathname) || getRouteSEO('/style-with-sutapa');

  const uniqueTarget = localizeHref('/unique-collection');
  const sareesTarget = localizeHref('/traditional-indian-sarees');
  const kurtisTarget = localizeHref('/kurtis');
  const adTarget = localizeHref('/american-diamond-jewellery');
  const visitTarget = localizeHref('/visit-us');
  const contactTarget = localizeHref('/contact-us');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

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
      setVideos(feed.styleVideos);
      setIsVerifiedLive(feed.playlists.styleWithSutapa.origin === 'live');
      setPlaylistUrl(
        getYouTubePlaylistUrl(
          'style_with_sutapa',
          feed.playlists.styleWithSutapa.playlistId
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
      button_placement: 'style_page',
      playlist_type: 'style_with_sutapa',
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
      button_placement: 'style_page',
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
      {/* Hero Header with Editorial Split Featured Video */}
      <section
        aria-labelledby="style-page-heading"
        className="bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] py-8 sm:py-12 md:py-14 border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex justify-start">
            <Breadcrumbs
              items={routeSeo?.breadcrumbs || []}
              className="!justify-start"
            />
          </div>

          {/* Desktop: Left (Heading, Description, CTAs) | Right (Featured Thumbnail)
              Mobile:  Heading -> Featured Thumbnail -> Description -> CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:grid-rows-[auto_auto_auto] gap-y-5 lg:gap-x-10 lg:gap-y-4 items-center">
            {/* Heading */}
            <div className="order-1 lg:col-start-1 lg:row-start-1 lg:self-end space-y-2.5 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                <span className="font-cinzel font-bold">SUJOG</span>{' '}
                {pageCopy.hero.eyebrowSuffix}
              </p>
              <h1
                id="style-page-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F2C27] tracking-tight leading-tight text-balance"
              >
                {pageCopy.hero.h1}
              </h1>
            </div>

            {/* Featured Video Thumbnail */}
            {featuredVideo && (
              <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-3 flex justify-center lg:justify-end">
                <FeaturedVideoThumbnail
                  video={featuredVideo}
                  playlistType="style_with_sutapa"
                  isVerifiedLatest={isVerifiedLive}
                  onPlay={handleOpenVideo}
                  position={1}
                />
              </div>
            )}

            {/* Description */}
            <p className="order-3 lg:col-start-1 lg:row-start-2 text-center lg:text-left text-base sm:text-lg text-gray-700 leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
              {pageCopy.hero.subtitle.split('SUJOG').map((part, idx, arr) => (
                <React.Fragment key={idx}>
                  {part}
                  {idx < arr.length - 1 && (
                    <span className="font-cinzel font-semibold">SUJOG</span>
                  )}
                </React.Fragment>
              ))}
            </p>

            {/* CTA Buttons */}
            <div className="order-4 lg:col-start-1 lg:row-start-3 lg:self-start flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <WhatsAppButton
                label={pageCopy.hero.primaryCta}
                ariaLabel={pageCopy.hero.primaryCtaAria}
                message={localizedMessages.styleWithSutapa}
                enquiryType="youtube_styling"
                buttonPlacement="style_page"
                playlistType="style_with_sutapa"
                variant="primary"
                className="w-full sm:w-auto px-6 py-3 text-sm sm:text-base whitespace-nowrap"
              />

              <a
                href={playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('youtube_subscribe_click', {
                    page_path: location.pathname,
                    page_language: language,
                    button_placement: 'style_page',
                    social_platform: 'youtube',
                    link_destination: 'youtube',
                  })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] px-5 py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/50 transition-colors whitespace-nowrap"
              >
                <Youtube className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{cardCopy.viewAllVideosBtn}</span>
              </a>

              <Link
                to={uniqueTarget.to}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] px-5 py-3 rounded-md text-sm sm:text-base font-semibold border border-[#C5A059]/60 transition-colors whitespace-nowrap"
              >
                <span>
                  {pageCopy.hero.uniqueCtaPrefix}{' '}
                  <span className="font-cinzel">SUJOG</span>{' '}
                  {pageCopy.hero.uniqueCtaSuffix}
                </span>
                <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Up to 3 Additional Recent Videos from "Style with Sutapa" playlist (excluding featured video) */}
      <section
        aria-labelledby="style-videos-gallery-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.videoGallery.eyebrow}
              </p>
              <h2
                id="style-videos-gallery-heading"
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
                    playlistType="style_with_sutapa"
                    buttonPlacement="style_page"
                    layout="carousel"
                    isSingle={recentVideos.length === 1}
                    onPlay={handleOpenVideo}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 px-6 py-8 text-center space-y-4">
              <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed font-light">
                {pageCopy.videoGallery.subtitle}
              </p>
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
                    button_placement: 'style_page',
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
                    button_placement: 'style_page',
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

      {/* Series Editorial Introduction (Static Crawlable Hub Context) */}
      {pageCopy.aboutSeries && (
        <section
          aria-labelledby="about-style-series-heading"
          className="py-10 md:py-12 bg-[#FAF7F2] border-b border-[#C5A059]/25"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.aboutSeries.eyebrow}
              </p>
              <h2
                id="about-style-series-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {pageCopy.aboutSeries.heading}
              </h2>
            </div>
            <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl">
              {pageCopy.aboutSeries.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {pageCopy.aboutSeries.quickLinks && pageCopy.aboutSeries.quickLinks.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-2.5">
                {pageCopy.aboutSeries.quickLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    to={localizeHref(lnk.href).to}
                    className="inline-flex items-center gap-1.5 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/55 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{lnk.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#85621E] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 1: Saree Styling Tips */}
      <section
        aria-labelledby="saree-styling-tips-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
              {pageCopy.stylingTips.eyebrow}
            </p>
            <h2
              id="saree-styling-tips-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pageCopy.stylingTips.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {pageCopy.stylingTips.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pageCopy.stylingTips.items.map((tip) => (
              <article
                key={tip.title}
                className="bg-white rounded-xl border border-[#C5A059]/35 p-5 space-y-2"
              >
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-light">
                  {tip.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Understanding Indian Fabrics */}
      <section
        aria-labelledby="understanding-fabrics-heading"
        className="py-10 md:py-14 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pageCopy.fabricGuides.eyebrow}</span>
            </p>
            <h2
              id="understanding-fabrics-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pageCopy.fabricGuides.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
              {pageCopy.fabricGuides.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pageCopy.fabricGuides.items.map((fabric) => (
              <article
                key={fabric.name}
                className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 p-5 space-y-2"
              >
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27]">
                  {fabric.name}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-light">
                  {fabric.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 & 4: Jewellery Matching Ideas + Dressing for Special Occasions */}
      <section
        aria-labelledby="jewellery-matching-heading"
        className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] flex items-center gap-1.5">
                <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pageCopy.jewelleryPairings.eyebrow}</span>
              </p>
              <h2
                id="jewellery-matching-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {pageCopy.jewelleryPairings.heading}
              </h2>
            </div>

            <div className="space-y-3">
              {pageCopy.jewelleryPairings.items.map((item) => (
                <div
                  key={item.heading}
                  className="bg-white rounded-xl border border-[#C5A059]/35 p-4 space-y-1.5"
                >
                  <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                    {item.heading}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed font-light">
                    {item.suggestion}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pageCopy.occasionGuides.eyebrow}</span>
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]">
                {pageCopy.occasionGuides.heading}
              </h2>
            </div>

            <div className="space-y-3">
              {pageCopy.occasionGuides.items.map((item) => (
                <div
                  key={item.occasion}
                  className="bg-white rounded-xl border border-[#C5A059]/35 p-4 space-y-1.5"
                >
                  <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                    {item.occasion}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed font-light">
                    {item.guidance}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to={localizeHref('/wedding-guest-sarees').to}
                className="inline-flex items-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
              >
                <span>{pageCopy.occasionGuides.weddingGuestCtaLabel}</span>
                <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
              </Link>
              <Link
                to={localizeHref('/festive-sarees').to}
                className="inline-flex items-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
              >
                <span>{pageCopy.occasionGuides.festiveSareesCtaLabel}</span>
                <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
              </Link>
              <Link
                to={localizeHref('/saree-jewellery-matching-guide').to}
                className="inline-flex items-center gap-2 min-h-[44px] bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/60 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors shadow-2xs"
              >
                <span>{pageCopy.occasionGuides.sareeJewelleryGuideCtaLabel}</span>
                <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Collections Internal Links */}
      <section
        aria-labelledby="style-collections-links-heading"
        className="py-10 md:py-12 bg-white border-b border-[#C5A059]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2
              id="style-collections-links-heading"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
            >
              {pageCopy.exploreCategories.headingPrefix}{' '}
              <span className="font-cinzel">SUJOG</span>{' '}
              {pageCopy.exploreCategories.headingSuffix}
            </h2>
            <AlpanaDivider variant="simple" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to={sareesTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {pageCopy.exploreCategories.cards.sarees.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {pageCopy.exploreCategories.cards.sarees.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2C27]">
                <span>{pageCopy.exploreCategories.cards.sarees.ctaLabel}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to={kurtisTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {pageCopy.exploreCategories.cards.kurtis.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {pageCopy.exploreCategories.cards.kurtis.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2C27]">
                <span>{pageCopy.exploreCategories.cards.kurtis.ctaLabel}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to={adTarget.to}
              className="bg-[#FAF7F2] rounded-xl border border-[#C5A059]/35 hover:border-[#0F2C27]/50 p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2C27]">
                  {pageCopy.exploreCategories.cards.adJewellery.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {pageCopy.exploreCategories.cards.adJewellery.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2C27]">
                <span>{pageCopy.exploreCategories.cards.adJewellery.ctaLabel}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#85621E]" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to={uniqueTarget.to}
              className="bg-[#0F2C27] text-white rounded-xl border border-[#C5A059]/45 hover:bg-[#133830] p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#C5A059]">
                  <span className="font-cinzel">SUJOG</span>{' '}
                  {pageCopy.exploreCategories.cards.uniqueCollection.titleSuffix}
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 mt-1 font-light">
                  {pageCopy.exploreCategories.cards.uniqueCollection.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C5A059]">
                <span>
                  {pageCopy.exploreCategories.cards.uniqueCollection.ctaLabel}
                </span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs Section (Synced with FAQPage JSON-LD) */}
      {pageCopy.faqs && pageCopy.faqs.items.length > 0 && (
        <section
          aria-labelledby="style-faq-heading"
          className="py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
                {pageCopy.faqs.eyebrow}
              </p>
              <h2
                id="style-faq-heading"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27]"
              >
                {pageCopy.faqs.heading}
              </h2>
            </div>

            <div className="space-y-3">
              {pageCopy.faqs.items.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white rounded-xl border border-[#C5A059]/35 open:border-[#85621E]/70 transition-colors"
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

      {/* Section 5: Personal Styling Assistance CTA */}
      <section
        aria-labelledby="personal-styling-assistance-heading"
        className="py-10 md:py-14 bg-[#0F2C27] text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
            {pageCopy.bottomCta.eyebrow}
          </p>
          <h2
            id="personal-styling-assistance-heading"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white"
          >
            {pageCopy.bottomCta.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed font-light">
            {pageCopy.bottomCta.subtitle}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton
              label={pageCopy.bottomCta.whatsappBtn}
              ariaLabel={pageCopy.bottomCta.whatsappAria}
              message={localizedMessages.stylingAssistance}
              enquiryType="youtube_styling"
              buttonPlacement="style_page"
              playlistType="style_with_sutapa"
              variant="primary"
              className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base border-[#C5A059]/60 whitespace-nowrap"
            />
            <Link
              to={visitTarget.to}
              onClick={() =>
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  page_language: language,
                  button_placement: 'style_page',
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
            playlistType="style_with_sutapa"
            buttonPlacement="style_page_modal"
            onClose={handleCloseModal}
            restoreFocusTo={activeTriggerRef.current}
          />
        </Suspense>
      )}
    </div>
  );
};
