import { buildYouTubeWatchUrl, isValidYouTubeVideoId } from '../utils/whatsapp';
import { YouTubePlaylistType } from '../utils/conversionEvents';

export interface YouTubeFeedVideo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  duration: string;
  watchUrl: string;
  playlistType: YouTubePlaylistType;
  description?: string;
  /** True when the video is confirmed as a vertical YouTube Short (9:16). */
  isShort?: boolean;
  /** 'live' when returned directly by /.netlify/functions/youtube-feed; 'fallback' when using verified preview data. */
  feedOrigin?: 'live' | 'fallback';
}

export type PlaylistFeedOrigin = 'live' | 'fallback' | 'unavailable';

export interface PlaylistGroupStatusMeta {
  status: 'configured' | 'discovered' | 'unavailable' | 'ambiguous' | 'empty' | 'error';
  playlistId?: string;
  playlistTitle?: string;
  origin?: PlaylistFeedOrigin;
}

export interface YouTubeFeedResponse {
  ok: boolean;
  sourceMode: 'dual_playlist' | 'curated_playlist' | 'preview_fallback' | 'unavailable';
  shortsGuaranteed: boolean;
  styleVideos: YouTubeFeedVideo[];
  collectionVideos: YouTubeFeedVideo[];
  /** @deprecated Kept for backward compatibility; mirrors styleVideos */
  videos: YouTubeFeedVideo[];
  playlists: {
    styleWithSutapa: PlaylistGroupStatusMeta;
    uniqueCollection: PlaylistGroupStatusMeta;
  };
}

/**
 * Optional manually approved local portrait thumbnails mapped by real YouTube video ID.
 * Leave empty until genuine verified video IDs and approved portrait images are available.
 * Video cards operate automatically from YouTube API thumbnails without manual entries.
 */
export const APPROVED_CUSTOM_VIDEO_THUMBNAILS: Record<string, string> = {};

const DEFAULT_CHANNEL_HANDLE = '@SujogBoutique';
const VERIFIED_CHANNEL_URL = 'https://www.youtube.com/@SujogBoutique';
export const VERIFIED_STYLE_PLAYLIST_ID = 'PLSIbwCWKItrY';
export const VERIFIED_UNIQUE_PLAYLIST_ID = 'PLAYKtLAJgnoo';
const VERIFIED_STYLE_PLAYLIST_TITLE =
  'Style with Sutapa | Saree Styling & Fashion Tips';
const VERIFIED_UNIQUE_PLAYLIST_TITLE =
  'SUJOG Unique Collection | Exclusive Sarees & Ethnic Wear';

const FEED_ENDPOINT = '/.netlify/functions/youtube-feed';
const CLIENT_FETCH_TIMEOUT_MS = 5000;
const CLIENT_SUCCESS_CACHE_TTL_MS = 1 * 60 * 60 * 1000; // 1 hour matching CDN cache
const CLIENT_ERROR_BACKOFF_MS = 2 * 60 * 1000; // 2-minute backoff after transient failures
const MAX_CLIENT_VIDEOS_PER_PLAYLIST = 12;

/**
 * Verified public Shorts from @SujogBoutique's "Style with Sutapa | Saree Styling & Fashion Tips"
 * playlist (PLSIbwCWKItrY), verified via official YouTube playlist HTML, oEmbed, and watch metadata.
 * Used strictly as a fallback when /.netlify/functions/youtube-feed is unavailable (e.g., preview).
 * Never labelled as "Latest Video" unless returned by the live API.
 */
export const VERIFIED_FALLBACK_STYLE_VIDEOS: YouTubeFeedVideo[] = [
  {
    videoId: 'RS2qgUc13SQ',
    title:
      'Christmas in Red: 5 Stunning Saree Looks for the Festive Season 🎄❤️ | Style with Sutapa  #LadyInRed',
    thumbnailUrl: 'https://i.ytimg.com/vi/RS2qgUc13SQ/maxresdefault.jpg',
    publishedAt: '2026-12-23T00:30:14+00:00',
    duration: '1:18',
    watchUrl: buildYouTubeWatchUrl('RS2qgUc13SQ'),
    playlistType: 'style_with_sutapa',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: '9cywLBdqJXc',
    title:
      'जामदानी खरीदने से पहले ये 3 बातें ज़रूर जानें #stylewithsutapa #sujogboutique #jamdani_saree',
    thumbnailUrl: 'https://i.ytimg.com/vi/9cywLBdqJXc/maxresdefault.jpg',
    publishedAt: '2026-12-19T00:30:25+00:00',
    duration: '',
    watchUrl: buildYouTubeWatchUrl('9cywLBdqJXc'),
    playlistType: 'style_with_sutapa',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: 'dH-smSR7ZWM',
    title:
      'एक सूट, 3 मौके, 3 स्टाइल! 😍 | Style with Sutapa | #Shorts | Style with Sutapa',
    thumbnailUrl: 'https://i.ytimg.com/vi/dH-smSR7ZWM/maxresdefault.jpg',
    publishedAt: '2026-12-16T03:30:29+00:00',
    duration: '',
    watchUrl: buildYouTubeWatchUrl('dH-smSR7ZWM'),
    playlistType: 'style_with_sutapa',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: 'g7aRdOMk8jw',
    title:
      'साड़ी की पहचान कैसे करें? बनारसी, तसर और जामदानी | Style with Sutapa #shorts  #StylewithSutapa',
    thumbnailUrl: 'https://i.ytimg.com/vi/g7aRdOMk8jw/maxresdefault.jpg',
    publishedAt: '2026-12-12T03:15:29+00:00',
    duration: '',
    watchUrl: buildYouTubeWatchUrl('g7aRdOMk8jw'),
    playlistType: 'style_with_sutapa',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: '3StoSSivAog',
    title: 'Style with Sutapa - #pashmina या #banarasi',
    thumbnailUrl: 'https://i.ytimg.com/vi/3StoSSivAog/maxresdefault.jpg',
    publishedAt: '2026-12-09T07:55:05+00:00',
    duration: '',
    watchUrl: buildYouTubeWatchUrl('3StoSSivAog'),
    playlistType: 'style_with_sutapa',
    isShort: true,
    feedOrigin: 'fallback',
  },
];

/**
 * Verified public Shorts from @SujogBoutique's "SUJOG Unique Collection | Exclusive Sarees & Ethnic Wear"
 * playlist (PLAYKtLAJgnoo), verified via official YouTube playlist HTML, oEmbed, and watch metadata.
 * Used strictly as a fallback when /.netlify/functions/youtube-feed is unavailable (e.g., preview).
 * Never labelled as "Latest Video" unless returned by the live API.
 */
export const VERIFIED_FALLBACK_COLLECTION_VIDEOS: YouTubeFeedVideo[] = [
  {
    videoId: 'RS2qgUc13SQ',
    title:
      'Christmas in Red: 5 Stunning Saree Looks for the Festive Season 🎄❤️ | Style with Sutapa  #LadyInRed',
    thumbnailUrl: 'https://i.ytimg.com/vi/RS2qgUc13SQ/maxresdefault.jpg',
    publishedAt: '2026-12-23T00:30:14+00:00',
    duration: '1:18',
    watchUrl: buildYouTubeWatchUrl('RS2qgUc13SQ'),
    playlistType: 'unique_collection',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: '3SkThzawLQk',
    title:
      'हर खूबसूरत साड़ी के पीछे कितनी मेहनत होती है? ❤️ | The Story Behind SUJOG Boutique #shorts #sujog',
    thumbnailUrl: 'https://i.ytimg.com/vi/3SkThzawLQk/maxresdefault.jpg',
    publishedAt: '2026-12-22T06:30:37+00:00',
    duration: '1:00',
    watchUrl: buildYouTubeWatchUrl('3SkThzawLQk'),
    playlistType: 'unique_collection',
    isShort: true,
    feedOrigin: 'fallback',
  },
  {
    videoId: 'DnEVa8WCipM',
    title:
      'Style with Sutapa - Top 5 Silk for this winter #weddingseason #silksaree  #sujog',
    thumbnailUrl: 'https://i.ytimg.com/vi/DnEVa8WCipM/maxresdefault.jpg',
    publishedAt: '2026-12-10T14:12:11+00:00',
    duration: '',
    watchUrl: buildYouTubeWatchUrl('DnEVa8WCipM'),
    playlistType: 'unique_collection',
    isShort: true,
    feedOrigin: 'fallback',
  },
];

let sharedFeedPromise: Promise<YouTubeFeedResponse> | null = null;
let cachedClientEntry: {
  result: YouTubeFeedResponse;
  expiresAt: number;
} | null = null;

function isSafeHttpsImageUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'i.ytimg.com' ||
        parsed.hostname.endsWith('.ytimg.com') ||
        parsed.hostname === 'yt3.ggpht.com')
    );
  } catch {
    return false;
  }
}

function isSafePlaylistId(rawId: string | undefined): rawId is string {
  return Boolean(rawId && /^[A-Za-z0-9_-]{10,64}$/.test(rawId.trim()));
}

/**
 * Returns the canonical YouTube playlist URL for "View All Videos" buttons,
 * falling back to the verified @SujogBoutique channel URL if no playlist ID is valid.
 */
export function getYouTubePlaylistUrl(
  playlistType: YouTubePlaylistType,
  livePlaylistId?: string
): string {
  const defaultId =
    playlistType === 'unique_collection'
      ? VERIFIED_UNIQUE_PLAYLIST_ID
      : VERIFIED_STYLE_PLAYLIST_ID;
  const candidate = isSafePlaylistId(livePlaylistId) ? livePlaylistId.trim() : defaultId;
  return isSafePlaylistId(candidate)
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(candidate)}`
    : VERIFIED_CHANNEL_URL;
}

/**
 * Cleans duplicated trailing "| Style with Sutapa" suffixes from displayed video titles
 * (e.g. "... | Style with Sutapa | #Shorts | Style with Sutapa") without altering
 * original titles stored for YouTube metadata or WhatsApp enquiry links.
 */
export function formatYouTubeDisplayTitle(rawTitle: string): string {
  if (!rawTitle) return '';
  const cleaned = rawTitle
    // Remove repeated trailing "| Style with Sutapa" when it already appears earlier
    .replace(/\s*\|\s*Style with Sutapa\s*$/i, (match, offset, full) =>
      /style with sutapa/i.test(full.slice(0, offset)) ? '' : match
    )
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned || rawTitle.trim();
}

/**
 * Infers whether a video is a vertical YouTube Short strictly from explicit metadata/URL/title
 * cues. Never guesses purely from duration (since Shorts can run up to 3 minutes and standard
 * landscape videos can also be short). Returns false (neutral presentation) when uncertain.
 */
export function inferIsShortVideo(
  video: Pick<YouTubeFeedVideo, 'isShort' | 'title' | 'duration' | 'thumbnailUrl' | 'watchUrl'>
): boolean {
  if (typeof video.isShort === 'boolean') return video.isShort;
  if (video.watchUrl && video.watchUrl.includes('/shorts/')) return true;
  if (video.thumbnailUrl && /\/oar\d*\.jpg/i.test(video.thumbnailUrl)) return true;
  if (/#shorts?\b/i.test(video.title)) return true;
  return false;
}

/**
 * Returns an ordered list of unique, high-resolution YouTube thumbnail URLs to attempt.
 * Prioritizes creator-uploaded custom cover thumbnails (`maxresdefault.jpg`) over auto-picked
 * mid-video Shorts frames (`oar2.jpg`). For Shorts, rendering `maxresdefault.jpg` inside an
 * `aspect-[9/16]` frame with `object-cover object-center` cleanly reveals the centered poster.
 */
export function getYouTubeThumbnailCandidates(video: YouTubeFeedVideo): string[] {
  const candidates: string[] = [];
  const pushUnique = (url: string | undefined) => {
    if (!url || !isSafeHttpsImageUrl(url) || candidates.includes(url)) return;
    candidates.push(url);
  };

  pushUnique(`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`);
  pushUnique(video.thumbnailUrl);
  pushUnique(`https://i.ytimg.com/vi/${video.videoId}/sddefault.jpg`);
  pushUnique(`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`);

  return candidates;
}

export function sortVideosByPublishedDesc<T extends Pick<YouTubeFeedVideo, 'publishedAt'>>(
  videos: readonly T[]
): T[] {
  return [...videos].sort((a, b) => {
    const msA = Date.parse(a.publishedAt || '') || 0;
    const msB = Date.parse(b.publishedAt || '') || 0;
    return msB - msA;
  });
}

export function createPreviewFallbackResponse(): YouTubeFeedResponse {
  const sortedStyle = sortVideosByPublishedDesc(VERIFIED_FALLBACK_STYLE_VIDEOS);
  const sortedCollection = sortVideosByPublishedDesc(VERIFIED_FALLBACK_COLLECTION_VIDEOS);
  return {
    ok: false,
    sourceMode: 'preview_fallback',
    shortsGuaranteed: true,
    styleVideos: sortedStyle,
    collectionVideos: sortedCollection,
    videos: sortedStyle,
    playlists: {
      styleWithSutapa: {
        status: 'unavailable',
        playlistId: VERIFIED_STYLE_PLAYLIST_ID,
        playlistTitle: VERIFIED_STYLE_PLAYLIST_TITLE,
        origin: 'fallback',
      },
      uniqueCollection: {
        status: 'unavailable',
        playlistId: VERIFIED_UNIQUE_PLAYLIST_ID,
        playlistTitle: VERIFIED_UNIQUE_PLAYLIST_TITLE,
        origin: 'fallback',
      },
    },
  };
}

function sanitizePlaylistVideoList(
  rawList: unknown,
  defaultPlaylistType: YouTubePlaylistType
): YouTubeFeedVideo[] {
  if (!Array.isArray(rawList)) return [];

  const seenIds = new Set<string>();
  const cleanVideos: YouTubeFeedVideo[] = [];

  for (const entry of rawList) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Record<string, unknown>;
    const videoId = typeof item.videoId === 'string' ? item.videoId.trim() : '';
    const title = typeof item.title === 'string' ? item.title.trim() : '';
    const publishedAt = typeof item.publishedAt === 'string' ? item.publishedAt.trim() : '';
    const duration = typeof item.duration === 'string' ? item.duration.trim() : '';
    const rawThumb = typeof item.thumbnailUrl === 'string' ? item.thumbnailUrl.trim() : '';
    const rawDescription =
      typeof item.description === 'string' ? item.description.trim() : '';

    if (!isValidYouTubeVideoId(videoId) || !title || seenIds.has(videoId)) {
      continue;
    }

    seenIds.add(videoId);

    const customPortrait = APPROVED_CUSTOM_VIDEO_THUMBNAILS[videoId];
    const safeThumb = customPortrait
      ? customPortrait
      : isSafeHttpsImageUrl(rawThumb)
        ? rawThumb
        : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    const playlistType: YouTubePlaylistType =
      item.playlistType === 'unique_collection' || item.playlistType === 'style_with_sutapa'
        ? item.playlistType
        : defaultPlaylistType;

    const watchUrl = buildYouTubeWatchUrl(videoId);
    // Preserve explicit isShort only when provided by the API/source; otherwise leave undefined
    // so UI components use neutral presentation unless explicit URL/hashtag/orientation cues apply.
    const explicitIsShort =
      typeof item.isShort === 'boolean' ? item.isShort : undefined;

    cleanVideos.push({
      videoId,
      title,
      thumbnailUrl: safeThumb,
      publishedAt,
      duration,
      watchUrl,
      playlistType,
      ...(explicitIsShort !== undefined ? { isShort: explicitIsShort } : {}),
      feedOrigin: 'live',
      ...(rawDescription ? { description: rawDescription } : {}),
    });
  }

  return sortVideosByPublishedDesc(cleanVideos).slice(0, MAX_CLIENT_VIDEOS_PER_PLAYLIST);
}

function parseMeta(
  rawMeta: unknown,
  origin: PlaylistFeedOrigin,
  fallbackId: string,
  fallbackTitle: string
): PlaylistGroupStatusMeta {
  const m =
    rawMeta && typeof rawMeta === 'object' ? (rawMeta as Record<string, unknown>) : {};
  const validStatuses = new Set([
    'configured',
    'discovered',
    'unavailable',
    'ambiguous',
    'empty',
    'error',
  ]);
  const status =
    typeof m.status === 'string' && validStatuses.has(m.status)
      ? (m.status as PlaylistGroupStatusMeta['status'])
      : 'unavailable';

  const playlistId =
    typeof m.playlistId === 'string' && m.playlistId.trim()
      ? m.playlistId.trim()
      : fallbackId;
  const playlistTitle =
    typeof m.playlistTitle === 'string' && m.playlistTitle.trim()
      ? m.playlistTitle.trim()
      : fallbackTitle;

  return {
    status,
    playlistId,
    playlistTitle,
    origin,
  };
}

export function sanitizeClientYouTubeFeed(payload: unknown): YouTubeFeedResponse {
  if (!payload || typeof payload !== 'object') {
    return createPreviewFallbackResponse();
  }

  const record = payload as Record<string, unknown>;

  const hasDualFields =
    Array.isArray(record.styleVideos) || Array.isArray(record.collectionVideos);

  const liveStyleVideos = sanitizePlaylistVideoList(
    hasDualFields ? record.styleVideos : record.videos,
    'style_with_sutapa'
  );
  const liveCollectionVideos = sanitizePlaylistVideoList(
    record.collectionVideos,
    'unique_collection'
  );

  // Independent per-playlist fallback: keep live playlist data whenever present,
  // and only fall back to verified preview entries for playlists that returned empty.
  const styleOrigin: PlaylistFeedOrigin = liveStyleVideos.length > 0 ? 'live' : 'fallback';
  const collectionOrigin: PlaylistFeedOrigin =
    liveCollectionVideos.length > 0 ? 'live' : 'fallback';

  const styleVideos =
    liveStyleVideos.length > 0 ? liveStyleVideos : VERIFIED_FALLBACK_STYLE_VIDEOS;
  const collectionVideos =
    liveCollectionVideos.length > 0
      ? liveCollectionVideos
      : VERIFIED_FALLBACK_COLLECTION_VIDEOS;

  const hasLiveVideos = liveStyleVideos.length > 0 || liveCollectionVideos.length > 0;
  const playlistsRaw =
    record.playlists && typeof record.playlists === 'object'
      ? (record.playlists as Record<string, unknown>)
      : {};

  const sourceMode: YouTubeFeedResponse['sourceMode'] =
    liveStyleVideos.length > 0 && liveCollectionVideos.length > 0
      ? 'dual_playlist'
      : hasLiveVideos
        ? 'curated_playlist'
        : 'preview_fallback';

  return {
    ok: Boolean(record.ok) && hasLiveVideos,
    sourceMode,
    shortsGuaranteed: hasLiveVideos ? Boolean(record.shortsGuaranteed) : true,
    styleVideos,
    collectionVideos,
    videos: styleVideos,
    playlists: {
      styleWithSutapa: parseMeta(
        playlistsRaw.styleWithSutapa,
        styleOrigin,
        VERIFIED_STYLE_PLAYLIST_ID,
        VERIFIED_STYLE_PLAYLIST_TITLE
      ),
      uniqueCollection: parseMeta(
        playlistsRaw.uniqueCollection,
        collectionOrigin,
        VERIFIED_UNIQUE_PLAYLIST_ID,
        VERIFIED_UNIQUE_PLAYLIST_TITLE
      ),
    },
  };
}

/**
 * Ensures Homepage sections never display the same video across both
 * Discover What's New at SUJOG (collection showcase) and Style with Sutapa.
 */
export function selectDeduplicatedHomepageShowcase(
  feed: Pick<YouTubeFeedResponse, 'collectionVideos' | 'styleVideos'>,
  limitPerSection = 3
): {
  collectionShowcase: YouTubeFeedVideo[];
  styleShowcase: YouTubeFeedVideo[];
} {
  const collectionShowcase = feed.collectionVideos.slice(0, limitPerSection);
  const usedIds = new Set(collectionShowcase.map((v) => v.videoId));
  const styleShowcase = feed.styleVideos
    .filter((v) => !usedIds.has(v.videoId))
    .slice(0, limitPerSection);

  return { collectionShowcase, styleShowcase };
}

/**
 * Single shared, in-memory deduplicated frontend fetch for the consolidated SUJOG YouTube feed.
 * Always attempts /.netlify/functions/youtube-feed first; falls back to verified @SujogBoutique
 * preview videos when the serverless endpoint is unavailable (e.g., AI Studio preview / local dev).
 * Never labels fallback entries as "Latest Video".
 */
export async function fetchYouTubeFeed(): Promise<YouTubeFeedResponse> {
  if (typeof window === 'undefined') {
    return createPreviewFallbackResponse();
  }

  const now = Date.now();
  if (cachedClientEntry && now < cachedClientEntry.expiresAt) {
    return cachedClientEntry.result;
  }

  if (sharedFeedPromise) {
    return sharedFeedPromise;
  }

  sharedFeedPromise = (async () => {
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(() => controller.abort(), CLIENT_FETCH_TIMEOUT_MS)
      : undefined;

    try {
      const response = await fetch(FEED_ENDPOINT, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller?.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        const fallback = createPreviewFallbackResponse();
        cachedClientEntry = {
          result: fallback,
          expiresAt: Date.now() + CLIENT_ERROR_BACKOFF_MS,
        };
        return fallback;
      }

      const json: unknown = await response.json();
      const parsed = sanitizeClientYouTubeFeed(json);
      cachedClientEntry = {
        result: parsed,
        expiresAt:
          Date.now() +
          (parsed.ok ? CLIENT_SUCCESS_CACHE_TTL_MS : CLIENT_ERROR_BACKOFF_MS),
      };
      return parsed;
    } catch {
      const fallback = createPreviewFallbackResponse();
      cachedClientEntry = {
        result: fallback,
        expiresAt: Date.now() + CLIENT_ERROR_BACKOFF_MS,
      };
      return fallback;
    } finally {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      sharedFeedPromise = null;
    }
  })();

  return sharedFeedPromise;
}

export function resetClientYouTubeFeedCache(): void {
  sharedFeedPromise = null;
  cachedClientEntry = null;
}

export { DEFAULT_CHANNEL_HANDLE, VERIFIED_CHANNEL_URL };
