import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { X, ExternalLink } from 'lucide-react';
import { YouTubeFeedVideo } from '../data/youtubeVideos';
import { useLanguage } from '../i18n';
import { WhatsAppButton } from './WhatsAppButton';
import {
  buildStyleWithSutapaEnquiryMessage,
  buildUniqueCollectionEnquiryMessage,
  isValidYouTubeVideoId,
} from '../utils/whatsapp';
import {
  ButtonPlacement,
  trackConversionEvent,
  YouTubePlaylistType,
} from '../utils/conversionEvents';

interface YouTubePlayerModalProps {
  video: YouTubeFeedVideo | null;
  videoPosition: number;
  playlistType?: YouTubePlaylistType;
  buttonPlacement?: ButtonPlacement;
  onClose: () => void;
  restoreFocusTo?: HTMLElement | null;
}

export const YouTubePlayerModal: React.FC<YouTubePlayerModalProps> = ({
  video,
  videoPosition,
  playlistType,
  buttonPlacement,
  onClose,
  restoreFocusTo,
}) => {
  const location = useLocation();
  const { language, t } = useLanguage();
  const modalCopy = t.chrome.videos.modal;
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!video) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close control upon opening dialog
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            document.activeElement === dialogRef.current
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (restoreFocusTo && typeof restoreFocusTo.focus === 'function') {
        window.setTimeout(() => {
          restoreFocusTo.focus();
        }, 0);
      }
    };
  }, [video, onClose, restoreFocusTo]);

  if (!video || !isValidYouTubeVideoId(video.videoId)) {
    return null;
  }

  const resolvedPlaylistType: YouTubePlaylistType =
    playlistType || video.playlistType || 'style_with_sutapa';
  const isProductShowcase = resolvedPlaylistType === 'unique_collection';
  const resolvedPlacement: ButtonPlacement =
    buttonPlacement ||
    (isProductShowcase ? 'unique_collection_modal' : 'style_with_sutapa_modal');

  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&playsinline=1`;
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

  const isShort =
    typeof video.isShort === 'boolean'
      ? video.isShort
      : video.watchUrl.includes('/shorts/') || /\/oar\d*\.jpg/i.test(video.thumbnailUrl);

  return createPortal(
    <div
      className="fixed inset-0 z-[950] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sujog-video-player-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className={`relative w-full ${
          isShort ? 'max-w-md' : 'max-w-3xl'
        } max-h-[94vh] overflow-y-auto bg-[#FAF7F2] border border-[#C5A059]/60 rounded-2xl shadow-2xl p-4 sm:p-5 flex flex-col gap-4`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#85621E]">
              {isProductShowcase ? (
                <>
                  <span className="font-cinzel">SUJOG</span> Unique Collection
                </>
              ) : (
                'Style with Sutapa'
              )}
            </p>
            <h3
              id="sujog-video-player-title"
              className="font-serif text-lg sm:text-xl font-bold text-[#0F2C27] leading-snug mt-0.5 break-words"
            >
              {video.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeAria}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border border-[#C5A059]/40 transition-colors cursor-pointer shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Privacy-enhanced responsive YouTube embed (9:16 for Shorts, 16:9 for horizontal videos) */}
        <div
          className={`w-full mx-auto bg-black rounded-xl overflow-hidden border border-[#C5A059]/40 ${
            isShort
              ? 'max-w-[330px] aspect-[9/16] max-h-[62vh]'
              : 'max-w-2xl aspect-video'
          }`}
        >
          <iframe
            src={embedUrl}
            title={video.title}
            className="w-full h-full border-0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {/* Actions outside the YouTube player frame */}
        <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <WhatsAppButton
            label={
              isProductShowcase
                ? modalCopy.checkAvailabilityBtn
                : modalCopy.askSutapaBtn
            }
            ariaLabel={`${
              isProductShowcase
                ? modalCopy.checkAvailabilityBtn
                : modalCopy.askSutapaBtn
            }: ${video.title}`}
            message={whatsappMessage}
            enquiryType={isProductShowcase ? 'youtube_product' : 'youtube_styling'}
            buttonPlacement={resolvedPlacement}
            videoId={video.videoId}
            videoTitle={video.title}
            playlistType={resolvedPlaylistType}
            videoPosition={videoPosition}
            watchUrl={video.watchUrl}
            variant="primary"
            className="flex-1 px-4 py-3 text-xs sm:text-sm whitespace-nowrap"
          />

          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('video_watch_on_youtube', {
                page_path: location.pathname,
                button_placement: resolvedPlacement,
                video_id: video.videoId,
                video_title: video.title,
                playlist_type: resolvedPlaylistType,
                video_position: videoPosition,
                link_destination: 'youtube',
              })
            }
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-md bg-white hover:bg-[#F5EFE6] text-[#0F2C27] border border-[#C5A059]/50 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ExternalLink className="w-4 h-4 text-[#85621E] shrink-0" aria-hidden="true" />
            <span>{modalCopy.watchOnYouTubeBtn}</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default YouTubePlayerModal;
