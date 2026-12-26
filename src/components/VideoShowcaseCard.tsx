import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Play } from 'lucide-react';
import { siteConfig } from '../config';
import {
  formatYouTubeDisplayTitle,
  getYouTubeThumbnailCandidates,
  inferIsShortVideo,
  YouTubeFeedVideo,
} from '../data/youtubeVideos';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import {
  buildStyleWithSutapaEnquiryMessage,
  buildUniqueCollectionEnquiryMessage,
} from '../utils/whatsapp';
import {
  ButtonPlacement,
  YouTubePlaylistType,
} from '../utils/conversionEvents';
import { doesVideoMatchCategory } from '../data/videoRecommendations';

export interface VideoShowcaseCardProps {
  video: YouTubeFeedVideo;
  position: number;
  playlistType?: YouTubePlaylistType;
  buttonPlacement: ButtonPlacement;
  layout?: 'carousel' | 'grid';
  isSingle?: boolean;
  onPlay: (
    video: YouTubeFeedVideo,
    position: number,
    triggerEl: HTMLElement | null
  ) => void;
}

export const VideoShowcaseCard: React.FC<VideoShowcaseCardProps> = ({
  video,
  position,
  playlistType,
  buttonPlacement,
  layout = 'carousel',
  isSingle = false,
  onPlay,
}) => {
  const { language, t, localizeHref } = useLanguage();
  const cardCopy = t.chrome.videos.videoCard;

  const candidates = useMemo(() => getYouTubeThumbnailCandidates(video), [video]);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [detectedOrientation, setDetectedOrientation] = useState<'portrait' | 'landscape'>(
    inferIsShortVideo(video) ? 'portrait' : 'landscape'
  );
  const playBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeKeyRef = useRef(video.videoId);
  if (activeKeyRef.current !== video.videoId) {
    activeKeyRef.current = video.videoId;
    setCandidateIdx(0);
    setDetectedOrientation(inferIsShortVideo(video) ? 'portrait' : 'landscape');
  }

  const currentSrc = candidates[candidateIdx];
  const thumbFailed = !currentSrc;
  const isPortrait = detectedOrientation === 'portrait';
  const displayTitle = formatYouTubeDisplayTitle(video.title);

  const resolvedPlaylistType: YouTubePlaylistType =
    playlistType || video.playlistType || 'style_with_sutapa';
  const isProductShowcase = resolvedPlaylistType === 'unique_collection';

  const isKnownShort = inferIsShortVideo(video);

  const handleThumbLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      if (img.naturalWidth <= 120 && candidateIdx < candidates.length - 1) {
        setCandidateIdx((prev) => prev + 1);
        return;
      }
      if (img.naturalHeight > img.naturalWidth || isKnownShort) {
        setDetectedOrientation('portrait');
      } else {
        setDetectedOrientation('landscape');
      }
    }
  };

  const handleThumbError = () => {
    if (candidateIdx < candidates.length - 1) {
      setCandidateIdx((prev) => prev + 1);
    } else {
      setCandidateIdx(candidates.length);
    }
  };

  const whatsappMessage = isProductShowcase
    ? buildUniqueCollectionEnquiryMessage({
        videoId: video.videoId,
        videoTitle: video.title,
        watchUrl: video.watchUrl,
        language,
      })
    : buildStyleWithSutapaEnquiryMessage({
        videoId: video.videoId,
        videoTitle: video.title,
        watchUrl: video.watchUrl,
        language,
      });

  const ctaLabel = isProductShowcase
    ? cardCopy.checkAvailabilityBtn
    : cardCopy.askSutapaBtn;
  const ctaAriaLabel = `${ctaLabel}: ${video.title}`;
  const enquiryType = isProductShowcase ? 'youtube_product' : 'youtube_styling';

  const containerSizeClass =
    layout === 'grid'
      ? 'w-full max-w-[300px] mx-auto'
      : `${
          isSingle ? 'mx-auto' : ''
        } w-[78vw] max-w-[280px] md:w-full md:max-w-[290px] md:mx-auto shrink-0 snap-start`;

  return (
    <article
      className={`${containerSizeClass} bg-white rounded-xl border border-[#C5A059]/40 overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow duration-300`}
    >
      {/* Proportional click-to-play facade (9:16 for Shorts, 16:9 for horizontal videos; no iframe on load) */}
      <button
        ref={playBtnRef}
        type="button"
        onClick={() => onPlay(video, position, playBtnRef.current)}
        aria-label={`${cardCopy.playAriaPrefix}: ${video.title}`}
        className={`group relative ${
          isPortrait ? 'aspect-[9/16]' : 'aspect-video'
        } w-full bg-[#0F2C27] overflow-hidden cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]`}
      >
        {!thumbFailed ? (
          <img
            src={currentSrc}
            alt={video.title}
            width={
              /\/oar\d*\.jpg/i.test(currentSrc)
                ? 720
                : /\/sddefault\.jpg/i.test(currentSrc)
                  ? 640
                  : /\/hqdefault\.jpg/i.test(currentSrc)
                    ? 480
                    : 1280
            }
            height={
              /\/oar\d*\.jpg/i.test(currentSrc)
                ? 1280
                : /\/sddefault\.jpg/i.test(currentSrc)
                  ? 480
                  : /\/hqdefault\.jpg/i.test(currentSrc)
                    ? 360
                    : 720
            }
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={handleThumbLoad}
            onError={handleThumbError}
            className={`relative z-10 w-full h-full object-cover ${
              isPortrait ? 'object-top' : 'object-center'
            } transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-b from-[#0F2C27] to-[#0B201B] text-center">
            <img
              src={siteConfig.logoUrl}
              alt=""
              width={256}
              height={255}
              aria-hidden="true"
              className="h-14 w-auto object-contain opacity-90"
            />
            <span className="font-cinzel text-sm font-bold tracking-widest text-[#C5A059]">
              SUJOG
            </span>
            <span className="text-xs text-[#FAF7F2]/85 font-light">
              {isProductShowcase ? cardCopy.uniqueTag : cardCopy.styleTag}
            </span>
          </div>
        )}

        {/* Subtle gradient & centered play control */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-black/10 to-transparent flex items-center justify-center"
        >
          <span className="w-14 h-14 rounded-full bg-[#0F2C27]/90 group-hover:bg-[#0F2C27] border-2 border-[#C5A059] text-[#C5A059] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none">
            <Play className="w-6 h-6 fill-[#C5A059] translate-x-0.5" />
          </span>
        </div>

        {/* Duration badge */}
        {video.duration && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded bg-[#0B201B]/85 text-[#FAF7F2] text-xs font-medium tabular-nums border border-[#C5A059]/30"
          >
            {video.duration}
          </span>
        )}
      </button>

      {/* Video Title, Verified Topic Link & Playlist-Specific WhatsApp Action */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <h3
            title={displayTitle}
            className="font-serif text-base sm:text-lg font-bold text-[#0F2C27] leading-[1.52] py-[2px] line-clamp-2 min-h-[3.25rem] sm:min-h-[3.6rem] break-words"
          >
            {displayTitle}
          </h3>
          {(() => {
            const haystack = `${video.title} ${video.description || ''}`;
            const topicLink =
              /jamdani|जामदानी|জামদানি|dhakai|ঢাকাই/i.test(haystack)
                ? { to: localizeHref('/bengali-sarees').to, label: t.chrome.footer.links.bengaliSarees }
                : /silk|silksaree|banarasi|बनारसी|तसर|tussar|सिल्क|সিল্ক/i.test(haystack)
                  ? { to: localizeHref('/traditional-indian-sarees').to, label: t.chrome.footer.links.traditionalSarees }
                  : doesVideoMatchCategory(video, 'kurtis') || /सूट|\bsuit\b/i.test(haystack)
                    ? { to: localizeHref('/kurtis').to, label: t.chrome.footer.links.kurtis }
                    : /jewellery|jewelry|ज्वेलरी|জুয়েলারি|necklace|jhumka/i.test(haystack)
                      ? { to: localizeHref('/saree-jewellery-matching-guide').to, label: t.chrome.footer.links.sareeJewelleryGuide }
                      : null;

            return topicLink ? (
              <Link
                to={topicLink.to}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#85621E] hover:text-[#0F2C27] transition-colors"
              >
                <span>{topicLink.label}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ) : null;
          })()}
        </div>

        <WhatsAppButton
          label={ctaLabel}
          ariaLabel={ctaAriaLabel}
          message={whatsappMessage}
          enquiryType={enquiryType}
          buttonPlacement={buttonPlacement}
          videoId={video.videoId}
          videoTitle={video.title}
          playlistType={resolvedPlaylistType}
          videoPosition={position}
          watchUrl={video.watchUrl}
          variant="primary"
          className="w-full px-3.5 py-2.5 text-xs sm:text-sm whitespace-nowrap"
        />
      </div>
    </article>
  );
};
