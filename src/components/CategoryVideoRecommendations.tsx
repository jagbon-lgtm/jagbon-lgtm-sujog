import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchYouTubeFeed, YouTubeFeedVideo } from '../data/youtubeVideos';
import {
  selectCategoryRecommendedVideos,
  VideoRecommendationTopic,
} from '../data/videoRecommendations';
import { useLanguage } from '../i18n';
import { VideoShowcaseCard } from './VideoShowcaseCard';
import { trackConversionEvent } from '../utils/conversionEvents';
import { isAnalyticsCollectionActive } from '../analytics/ga4Adapter';
import { subscribeConsentChange } from '../analytics/consent';

const YouTubePlayerModal = lazy(() => import('./YouTubePlayerModal'));

interface CategoryVideoRecommendationsProps {
  categoryId: VideoRecommendationTopic;
  categoryName: string;
  routePath: string;
  prioritizePlaylist?: 'collection' | 'style_with_sutapa';
  sectionId?: string;
  onResolutionChange?: (hasVideos: boolean) => void;
}

export const CategoryVideoRecommendations: React.FC<
  CategoryVideoRecommendationsProps
> = ({
  categoryId,
  categoryName,
  routePath,
  prioritizePlaylist = 'collection',
  sectionId,
  onResolutionChange,
}) => {
  const { t, localizeHref } = useLanguage();
  const copy = t.chrome.videos.categoryRecommendations;
  const uniqueTarget = localizeHref('/unique-collection');
  const styleTarget = localizeHref('/style-with-sutapa');

  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const activeTriggerRef = useRef<HTMLElement | null>(null);
  const hasTrackedGalleryViewRef = useRef(false);

  const [matchedVideos, setMatchedVideos] = useState<YouTubeFeedVideo[]>([]);
  const [hasResolved, setHasResolved] = useState(false);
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

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let active = true;
    hasTrackedGalleryViewRef.current = false;

    void fetchYouTubeFeed().then((feed) => {
      if (!active) return;
      const matches = selectCategoryRecommendedVideos(
        feed,
        categoryId,
        3,
        prioritizePlaylist === 'style_with_sutapa'
          ? 'style_with_sutapa'
          : 'collection'
      );
      setMatchedVideos(matches);
      setHasResolved(true);
      onResolutionChange?.(matches.length > 0);
    });

    return () => {
      active = false;
    };
  }, [categoryId, prioritizePlaylist, onResolutionChange]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !hasResolved ||
      matchedVideos.length === 0 ||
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
              page_path: routePath,
              button_placement: 'category_video_recommendations',
              category_id: categoryId,
              category_name: categoryName,
              playlist_type: matchedVideos[0]?.playlistType,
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
  }, [hasResolved, matchedVideos, categoryId, categoryName, routePath, consentRevision]);

  const handleOpenVideo = (
    video: YouTubeFeedVideo,
    position: number,
    triggerEl: HTMLElement | null
  ) => {
    activeTriggerRef.current = triggerEl;
    setActiveVideo({ video, position });
    trackConversionEvent('video_play_click', {
      page_path: routePath,
      button_placement: 'category_video_recommendations',
      category_id: categoryId,
      category_name: categoryName,
      video_id: video.videoId,
      video_title: video.title,
      playlist_type: video.playlistType,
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

  // Strictly hide section when zero confident video recommendations match.
  if (!hasResolved || matchedVideos.length === 0) {
    return null;
  }

  const desktopGridClass =
    matchedVideos.length === 1
      ? 'md:grid md:grid-cols-1 md:max-w-[290px] md:mx-auto'
      : matchedVideos.length === 2
        ? 'md:grid md:grid-cols-2 md:max-w-[610px] md:mx-auto md:gap-6'
        : 'md:grid md:grid-cols-2 lg:grid-cols-3 md:max-w-[610px] lg:max-w-[940px] md:mx-auto md:gap-6';

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      aria-labelledby="category-video-recommendations-heading"
      className="scroll-mt-36 py-10 md:py-14 bg-[#FAF7F2] border-b border-[#C5A059]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#85621E]">
            {copy.eyebrow}
          </p>
          <h2
            id="category-video-recommendations-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2C27] text-balance"
          >
            {copy.headingTemplate.replace(/\{category(?:Name)?\}/g, categoryName)}
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
            {copy.subtitleTemplate.replace(/\{category(?:Name)?\}/g, categoryName)}
          </p>
        </div>

        {matchedVideos.length > 1 && (
          <div className="flex md:hidden items-center justify-between gap-2">
            <span className="text-xs font-medium text-gray-600">
              {copy.swipeHint}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollGallery('prev')}
                aria-label={copy.prevAria}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md bg-white border border-[#C5A059]/50 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery('next')}
                aria-label={copy.nextAria}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md bg-white border border-[#C5A059]/50 text-[#0F2C27] hover:bg-[#F5EFE6] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <div
          ref={carouselRef}
          role="region"
          aria-label={copy.headingTemplate.replace(/\{category(?:Name)?\}/g, categoryName)}
          className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 scroll-smooth ${desktopGridClass} md:overflow-visible md:pb-0`}
        >
          {matchedVideos.map((video, idx) => (
            <VideoShowcaseCard
              key={video.videoId}
              video={video}
              position={idx + 1}
              playlistType={video.playlistType}
              buttonPlacement="category_video_recommendations"
              layout="carousel"
              isSingle={matchedVideos.length === 1}
              onPlay={handleOpenVideo}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            to={uniqueTarget.to}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
          >
            <span>
              {copy.exploreUniqueLink}
              {uniqueTarget.isEnglishOnlyDestination &&
              !copy.exploreUniqueLink.includes(t.brand.englishNoteTag)
                ? ` (${t.brand.englishNoteTag})`
                : ''}
            </span>
            <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
          </Link>
          <span aria-hidden="true" className="text-[#85621E]">
            ·
          </span>
          <Link
            to={styleTarget.to}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C27] hover:text-[#133830] underline decoration-[#C5A059] underline-offset-4"
          >
            <span>
              {copy.exploreStylingLink}
              {styleTarget.isEnglishOnlyDestination &&
              !copy.exploreStylingLink.includes(t.brand.englishNoteTag)
                ? ` (${t.brand.englishNoteTag})`
                : ''}
            </span>
            <ChevronRight className="w-4 h-4 text-[#85621E]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {activeVideo && (
        <Suspense fallback={null}>
          <YouTubePlayerModal
            video={activeVideo.video}
            videoPosition={activeVideo.position}
            playlistType={activeVideo.video.playlistType}
            buttonPlacement="category_video_recommendations"
            onClose={handleCloseModal}
            restoreFocusTo={activeTriggerRef.current}
          />
        </Suspense>
      )}
    </section>
  );
};
