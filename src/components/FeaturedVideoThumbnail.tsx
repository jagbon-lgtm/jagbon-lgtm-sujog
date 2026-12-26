import React, { useMemo, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { siteConfig } from '../config';
import {
  formatYouTubeDisplayTitle,
  getYouTubeThumbnailCandidates,
  inferIsShortVideo,
  YouTubeFeedVideo,
} from '../data/youtubeVideos';
import { useLanguage } from '../i18n';
import { YouTubePlaylistType } from '../utils/conversionEvents';

export interface FeaturedVideoThumbnailProps {
  video: YouTubeFeedVideo;
  playlistType?: YouTubePlaylistType;
  /** True only when the video is confirmed directly from the live YouTube API feed. */
  isVerifiedLatest: boolean;
  onPlay: (
    video: YouTubeFeedVideo,
    position: number,
    triggerEl: HTMLElement | null
  ) => void;
  position?: number;
  className?: string;
}

export const FeaturedVideoThumbnail: React.FC<FeaturedVideoThumbnailProps> = ({
  video,
  playlistType,
  isVerifiedLatest,
  onPlay,
  position = 1,
  className = '',
}) => {
  const { t } = useLanguage();
  const cardCopy = t.chrome.videos.videoCard;

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const candidates = useMemo(() => getYouTubeThumbnailCandidates(video), [video]);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [detectedOrientation, setDetectedOrientation] = useState<'portrait' | 'landscape'>(
    inferIsShortVideo(video) ? 'portrait' : 'landscape'
  );

  // Reset candidate index if the video changes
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

  const badgeLabel = isVerifiedLatest
    ? cardCopy.latestVideoBadge
    : cardCopy.featuredVideoBadge;

  const isKnownShort = inferIsShortVideo(video);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      // YouTube returns 120x90 grey placeholder when a high-res variant is missing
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

  const handleImageError = () => {
    if (candidateIdx < candidates.length - 1) {
      setCandidateIdx((prev) => prev + 1);
    } else {
      setCandidateIdx(candidates.length);
    }
  };

  return (
    <figure
      className={`w-full mx-auto ${
        isPortrait ? 'max-w-[260px] sm:max-w-[290px] lg:max-w-[310px]' : 'max-w-[520px]'
      } flex flex-col gap-3 ${className}`}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onPlay(video, position, buttonRef.current)}
        aria-label={`${cardCopy.playAriaPrefix}: ${video.title}`}
        className={`group relative w-full ${
          isPortrait ? 'aspect-[9/16]' : 'aspect-video'
        } rounded-2xl overflow-hidden border border-[#C5A059]/60 bg-[#0F2C27] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2`}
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
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`w-full h-full object-cover ${
              isPortrait ? 'object-top' : 'object-center'
            } transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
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

        {/* Subtle dark scrim for contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/25 transition-opacity duration-300 group-hover:from-black/60 group-hover:via-black/20"
        />

        {/* Small top-left badge — only labelled "Latest Video" when verified from live API */}
        <span
          className={`absolute top-3 left-3 z-20 inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide uppercase shadow-sm border ${
            isVerifiedLatest
              ? 'bg-[#0F2C27]/95 text-[#C5A059] border-[#C5A059]/70'
              : 'bg-[#FAF7F2]/95 text-[#0F2C27] border-[#C5A059]/60'
          }`}
        >
          {badgeLabel}
        </span>

        {/* Prominent centered play button */}
        <span
          aria-hidden="true"
          className="absolute inset-0 z-10 flex items-center justify-center"
        >
          <span className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-[#0F2C27]/90 group-hover:bg-[#0F2C27] border-2 border-[#C5A059] text-[#C5A059] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <Play className="w-7 h-7 fill-[#C5A059] translate-x-0.5" />
          </span>
        </span>

        {/* Optional duration badge */}
        {video.duration && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded bg-[#0B201B]/85 text-[#FAF7F2] text-xs font-medium tabular-nums border border-[#C5A059]/30"
          >
            {video.duration}
          </span>
        )}
      </button>

      {/* Original YouTube video title preserved verbatim */}
      <figcaption className="text-center px-1">
        <p
          title={displayTitle}
          className="font-serif text-sm sm:text-base font-bold text-[#0F2C27] leading-snug line-clamp-2 break-words"
        >
          {displayTitle}
        </p>
      </figcaption>
    </figure>
  );
};

export default FeaturedVideoThumbnail;
