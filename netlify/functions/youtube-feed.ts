/**
 * Netlify Function: youtube-feed
 * -----------------------------
 * Server-side consolidated YouTube Data API v3 integration for SUJOG Boutique (@SujogBoutique).
 *
 * Environment variables (server-side only — NEVER prefix with VITE_):
 * - YOUTUBE_API_KEY               (required in production to activate live feed)
 * - YOUTUBE_CHANNEL_ID            (optional; enables playlists.list auto-discovery by exact title)
 * - YOUTUBE_STYLE_PLAYLIST_ID     (optional; defaults to verified PLSIbwCWKItrY)
 * - YOUTUBE_COLLECTION_PLAYLIST_ID (optional; defaults to verified PLAYKtLAJgnoo)
 * - YOUTUBE_PLAYLIST_ID           (optional legacy fallback for YOUTUBE_STYLE_PLAYLIST_ID)
 *
 * Quota-conscious API strategy (never uses search.list — 100 units):
 * 1. Verified playlist IDs are used directly unless explicitly overridden by env vars.
 *    If a playlist ID is invalid/missing, playlists.list (1 unit) performs suffix-safe
 *    exact-prefix discovery without selecting ambiguous unrelated playlists.
 * 2. playlistItems.list (1 unit per 50-item page) paginates via nextPageToken up to
 *    MAX_PLAYLIST_PAGES (500 items/playlist safety guard) so new videos are always discovered
 *    even beyond position 50 in manually ordered playlists.
 * 3. Batched videos.list call (1 unit per 50 unique candidates) for full validation and date sorting.
 * Total cost per 1-hour refresh (current playlist sizes): 3 YouTube Data API v3 quota units
 * (~72/day << 10,000 daily quota).
 */

export type YouTubePlaylistType = 'style_with_sutapa' | 'unique_collection';

export type PlaylistResolutionStatus =
  | 'configured'
  | 'discovered'
  | 'unavailable'
  | 'ambiguous'
  | 'empty'
  | 'error';

export interface PlaylistResolutionMeta {
  status: PlaylistResolutionStatus;
  playlistId?: string;
  playlistTitle?: string;
}

export interface PublicYouTubeVideo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  publishedAt: string;
  duration: string;
  watchUrl: string;
  playlistType: YouTubePlaylistType;
  description?: string;
}

export interface YouTubeFeedPayload {
  ok: boolean;
  sourceMode: 'dual_playlist' | 'curated_playlist' | 'unavailable';
  shortsGuaranteed: boolean;
  styleVideos: PublicYouTubeVideo[];
  collectionVideos: PublicYouTubeVideo[];
  /** Backward-compatible primary alias pointing to styleVideos */
  videos: PublicYouTubeVideo[];
  playlists: {
    styleWithSutapa: PlaylistResolutionMeta;
    uniqueCollection: PlaylistResolutionMeta;
  };
}

interface YouTubeThumbnailEntry {
  url?: string;
  width?: number;
  height?: number;
}

interface YouTubeChannelItem {
  id?: string;
}

interface YouTubePlaylistRecord {
  id?: string;
  snippet?: {
    title?: string;
  };
  status?: {
    privacyStatus?: string;
  };
}

interface YouTubePlaylistItem {
  snippet?: {
    title?: string;
    publishedAt?: string;
    resourceId?: {
      kind?: string;
      videoId?: string;
    };
  };
  contentDetails?: {
    videoId?: string;
  };
  status?: {
    privacyStatus?: string;
  };
}

interface YouTubeVideoDetailItem {
  id?: string;
  snippet?: {
    title?: string;
    description?: string;
    publishedAt?: string;
    liveBroadcastContent?: string;
    thumbnails?: {
      default?: YouTubeThumbnailEntry;
      medium?: YouTubeThumbnailEntry;
      high?: YouTubeThumbnailEntry;
      standard?: YouTubeThumbnailEntry;
    };
  };
  contentDetails?: {
    duration?: string;
  };
  status?: {
    privacyStatus?: string;
    embeddable?: boolean;
    uploadStatus?: string;
  };
  liveStreamingDetails?: {
    actualStartTime?: string;
    actualEndTime?: string;
    scheduledStartTime?: string;
  };
}

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';
const OFFICIAL_CHANNEL_HANDLE = '@SujogBoutique';
export const DEFAULT_STYLE_PLAYLIST_ID = 'PLSIbwCWKItrY';
export const DEFAULT_UNIQUE_PLAYLIST_ID = 'PLAYKtLAJgnoo';
const STYLE_PLAYLIST_TITLE = 'style with sutapa';
const COLLECTION_PLAYLIST_TITLE = 'sujog unique collection';
const CANDIDATE_FETCH_LIMIT = 50;
const MAX_PLAYLIST_PAGES = 10; // Safety guard: up to 500 items per playlist
const MAX_VIDEOS_PER_PLAYLIST = 12;
const UPSTREAM_TIMEOUT_MS = 6000;
const SERVER_CACHE_TTL_MS = 1 * 60 * 60 * 1000; // 1 hour

const VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const CHANNEL_ID_REGEX = /^UC[A-Za-z0-9_-]{20,30}$/;
const PLAYLIST_ID_REGEX = /^[A-Za-z0-9_-]{10,64}$/;

// Shared 1-hour CDN freshness, 30-minute stale-while-revalidate, 15-minute browser cache.
const SUCCESS_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=900, must-revalidate',
  'Netlify-CDN-Cache-Control': 'public, durable, max-age=3600, stale-while-revalidate=1800',
  'CDN-Cache-Control': 'public, max-age=3600, stale-while-revalidate=1800',
  'Netlify-Vary': 'query=',
  'X-Content-Type-Options': 'nosniff',
};

const NO_STORE_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'Netlify-CDN-Cache-Control': 'no-store',
  'CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

interface CachedFeedEntry {
  cacheKey: string;
  expiresAt: number;
  payload: YouTubeFeedPayload;
}

let inMemoryFeedCache: CachedFeedEntry | null = null;

export function resetServerYouTubeFeedCache(): void {
  inMemoryFeedCache = null;
}

export function normalizePlaylistTitle(title?: string): string {
  if (!title || typeof title !== 'string') return '';
  return title.trim().replace(/\s+/g, ' ').toLowerCase();
}

export function parseIso8601DurationSeconds(isoDuration?: string): number {
  if (!isoDuration || typeof isoDuration !== 'string') return 0;
  const match = isoDuration.match(/^P(?:\d+D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return 0;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

export function formatDurationLabel(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '';
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function isAllowedThumbnailUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'i.ytimg.com' || parsed.hostname.endsWith('.ytimg.com'))
    );
  } catch {
    return false;
  }
}

function selectBestThumbnail(
  videoId: string,
  thumbnails?: NonNullable<YouTubeVideoDetailItem['snippet']>['thumbnails']
): string {
  const candidates = [
    thumbnails?.standard?.url,
    thumbnails?.high?.url,
    thumbnails?.medium?.url,
    thumbnails?.default?.url,
  ];
  for (const candidate of candidates) {
    if (isAllowedThumbnailUrl(candidate)) {
      return candidate;
    }
  }
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function isDeletedOrPrivatePlaceholder(title?: string): boolean {
  if (!title) return true;
  const normalized = title.trim().toLowerCase();
  return normalized === 'deleted video' || normalized === 'private video';
}

function sanitizeDescriptionExcerpt(rawDescription?: string): string | undefined {
  if (!rawDescription || typeof rawDescription !== 'string') return undefined;
  const cleaned = rawDescription
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\b[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}\b/g, ' ')
    .replace(/\b\d{7,}\b/g, ' ')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return undefined;
  return cleaned.length > 260 ? `${cleaned.slice(0, 257).trimEnd()}…` : cleaned;
}

export function isEligibleVideoItem(item: YouTubeVideoDetailItem): boolean {
  const videoId = item.id?.trim() || '';
  if (!VIDEO_ID_REGEX.test(videoId)) return false;

  const title = item.snippet?.title?.trim() || '';
  if (!title || isDeletedOrPrivatePlaceholder(title)) return false;

  if (item.status?.privacyStatus !== 'public') return false;
  if (item.status?.embeddable === false) return false;
  if (item.status?.uploadStatus === 'deleted' || item.status?.uploadStatus === 'rejected') {
    return false;
  }

  // Exclude active or upcoming livestreams
  const broadcast = item.snippet?.liveBroadcastContent;
  if (broadcast && broadcast !== 'none') return false;
  if (item.liveStreamingDetails && !item.liveStreamingDetails.actualEndTime) {
    return false;
  }

  return true;
}

export function buildOrderedPlaylistVideos(
  candidateIds: string[],
  detailsById: Map<string, YouTubeVideoDetailItem>,
  playlistType: YouTubePlaylistType
): PublicYouTubeVideo[] {
  const seenIds = new Set<string>();
  const eligible: Array<{ video: PublicYouTubeVideo; publishedMs: number }> = [];

  for (const rawId of candidateIds) {
    const videoId = rawId.trim();
    if (!VIDEO_ID_REGEX.test(videoId) || seenIds.has(videoId)) continue;
    const item = detailsById.get(videoId);
    if (!item || !isEligibleVideoItem(item)) continue;

    seenIds.add(videoId);
    const publishedAt = item.snippet?.publishedAt?.trim() || '';
    const publishedMs = Date.parse(publishedAt) || 0;
    const durationSeconds = parseIso8601DurationSeconds(item.contentDetails?.duration);
    const description = sanitizeDescriptionExcerpt(item.snippet?.description);

    eligible.push({
      video: {
        videoId,
        title: item.snippet!.title!.trim(),
        thumbnailUrl: selectBestThumbnail(videoId, item.snippet?.thumbnails),
        publishedAt,
        duration: formatDurationLabel(durationSeconds),
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        playlistType,
        ...(description ? { description } : {}),
      },
      publishedMs,
    });
  }

  eligible.sort((a, b) => b.publishedMs - a.publishedMs);
  return eligible.slice(0, MAX_VIDEOS_PER_PLAYLIST).map((entry) => entry.video);
}

export function matchesPlaylistBaseTitle(
  rawTitle: string | undefined,
  targetNormalizedTitle: string
): boolean {
  const normalized = normalizePlaylistTitle(rawTitle);
  if (!normalized || !targetNormalizedTitle) return false;
  if (normalized === targetNormalizedTitle) return true;
  // Allow descriptive suffixes separated by pipe/dash/colon (e.g. "Style with Sutapa | Saree Styling & Fashion Tips")
  const escaped = targetNormalizedTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped}\\s*[|\\-–—:]\\s*\\S`, 'i').test(normalized);
}

export function discoverPlaylistByNormalizedTitle(
  playlists: YouTubePlaylistRecord[],
  targetNormalizedTitle: string
): PlaylistResolutionMeta {
  const exactMatches: Array<{ id: string; title: string }> = [];
  const prefixedMatches: Array<{ id: string; title: string }> = [];

  for (const pl of playlists) {
    const id = pl.id?.trim() || '';
    const title = pl.snippet?.title?.trim() || '';
    const privacy = pl.status?.privacyStatus;
    if (!PLAYLIST_ID_REGEX.test(id)) continue;
    if (privacy && privacy !== 'public') continue;

    const normalized = normalizePlaylistTitle(title);
    if (normalized === targetNormalizedTitle) {
      exactMatches.push({ id, title });
    } else if (matchesPlaylistBaseTitle(title, targetNormalizedTitle)) {
      prefixedMatches.push({ id, title });
    }
  }

  const chosen = exactMatches.length > 0 ? exactMatches : prefixedMatches;

  if (chosen.length === 1) {
    return {
      status: 'discovered',
      playlistId: chosen[0].id,
      playlistTitle: chosen[0].title,
    };
  }

  if (chosen.length > 1) {
    return { status: 'ambiguous' };
  }

  return { status: 'unavailable' };
}

async function fetchYouTubeJson<T>(
  endpoint: string,
  params: Record<string, string>,
  fetchImpl: typeof fetch
): Promise<{ status: number; data: T | null }> {
  const url = new URL(`${YOUTUBE_API_BASE}/${endpoint}`);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const res = await fetchImpl(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) {
      return { status: res.status, data: null };
    }
    const data = (await res.json()) as T;
    return { status: res.status, data };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchPlaylistCandidateIds(
  playlistId: string,
  apiKey: string,
  fetchImpl: typeof fetch
): Promise<{
  ok: boolean;
  status: number;
  candidateIds: string[];
  pagesFetched: number;
  truncated: boolean;
}> {
  const candidateIds: string[] = [];
  const seenIds = new Set<string>();
  const seenPageTokens = new Set<string>();
  let pageToken = '';
  let pagesFetched = 0;
  let lastStatus = 200;

  while (pagesFetched < MAX_PLAYLIST_PAGES) {
    const params: Record<string, string> = {
      part: 'snippet,contentDetails,status',
      playlistId,
      maxResults: String(CANDIDATE_FETCH_LIMIT),
      key: apiKey,
    };
    if (pageToken) {
      params.pageToken = pageToken;
    }

    const playlistRes = await fetchYouTubeJson<{
      items?: YouTubePlaylistItem[];
      nextPageToken?: string;
    }>('playlistItems', params, fetchImpl);

    lastStatus = playlistRes.status;
    if (!playlistRes.data) {
      return {
        ok: false,
        status: lastStatus,
        candidateIds: [],
        pagesFetched,
        truncated: false,
      };
    }

    pagesFetched += 1;

    for (const item of playlistRes.data.items || []) {
      const videoId =
        item.contentDetails?.videoId?.trim() ||
        item.snippet?.resourceId?.videoId?.trim() ||
        '';
      if (!VIDEO_ID_REGEX.test(videoId) || seenIds.has(videoId)) continue;
      if (isDeletedOrPrivatePlaceholder(item.snippet?.title)) continue;
      if (item.status?.privacyStatus && item.status.privacyStatus !== 'public') {
        continue;
      }

      seenIds.add(videoId);
      candidateIds.push(videoId);
    }

    const nextToken = playlistRes.data.nextPageToken?.trim() || '';
    if (!nextToken || seenPageTokens.has(nextToken)) {
      return {
        ok: true,
        status: lastStatus,
        candidateIds,
        pagesFetched,
        truncated: false,
      };
    }

    seenPageTokens.add(nextToken);
    pageToken = nextToken;
  }

  // Reached MAX_PLAYLIST_PAGES guard with more pages potentially remaining
  return {
    ok: true,
    status: lastStatus,
    candidateIds,
    pagesFetched,
    truncated: true,
  };
}

function buildUnavailablePayload(
  styleMeta: PlaylistResolutionMeta = { status: 'unavailable' },
  collectionMeta: PlaylistResolutionMeta = { status: 'unavailable' }
): YouTubeFeedPayload {
  return {
    ok: false,
    sourceMode: 'unavailable',
    shortsGuaranteed: false,
    styleVideos: [],
    collectionVideos: [],
    videos: [],
    playlists: {
      styleWithSutapa: styleMeta,
      uniqueCollection: collectionMeta,
    },
  };
}

export interface HandleYouTubeFeedOptions {
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  bypassCache?: boolean;
  nowMs?: () => number;
}

export async function handleYouTubeFeedRequest(
  req: Request,
  options: HandleYouTubeFeedOptions = {}
): Promise<Response> {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return new Response(JSON.stringify(buildUnavailablePayload()), {
      status: 405,
      headers: {
        ...NO_STORE_HEADERS,
        Allow: 'GET, HEAD',
      },
    });
  }

  const env = options.env || (typeof process !== 'undefined' ? process.env : {});
  const fetchImpl = options.fetchImpl || fetch;
  const nowFn = options.nowMs || (() => Date.now());

  const apiKey = (env.YOUTUBE_API_KEY || '').trim();
  const configuredChannelId = (env.YOUTUBE_CHANNEL_ID || '').trim();
  const envStyleId = (
    env.YOUTUBE_STYLE_PLAYLIST_ID ||
    env.YOUTUBE_PLAYLIST_ID ||
    ''
  ).trim();
  const envCollectionId = (env.YOUTUBE_COLLECTION_PLAYLIST_ID || '').trim();

  // Safe defaults to verified official SUJOG playlists when env overrides are omitted.
  // Passing an explicit empty-string override (env value undefined vs '') still falls back safely;
  // passing a non-empty invalid value triggers suffix-safe title discovery instead of crashing.
  const hasExplicitStyleOverride = envStyleId.length > 0;
  const hasExplicitCollectionOverride = envCollectionId.length > 0;
  const effectiveStyleId = hasExplicitStyleOverride
    ? envStyleId
    : DEFAULT_STYLE_PLAYLIST_ID;
  const effectiveCollectionId = hasExplicitCollectionOverride
    ? envCollectionId
    : DEFAULT_UNIQUE_PLAYLIST_ID;

  if (!apiKey) {
    return new Response(JSON.stringify(buildUnavailablePayload()), {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  }

  const cacheKey = [
    configuredChannelId,
    effectiveStyleId,
    effectiveCollectionId,
  ].join('|');

  if (
    !options.bypassCache &&
    !options.fetchImpl &&
    inMemoryFeedCache &&
    inMemoryFeedCache.cacheKey === cacheKey &&
    nowFn() < inMemoryFeedCache.expiresAt
  ) {
    return new Response(JSON.stringify(inMemoryFeedCache.payload), {
      status: 200,
      headers: SUCCESS_HEADERS,
    });
  }

  try {
    let styleMeta: PlaylistResolutionMeta =
      effectiveStyleId && PLAYLIST_ID_REGEX.test(effectiveStyleId)
        ? { status: 'configured', playlistId: effectiveStyleId }
        : { status: 'unavailable' };

    let collectionMeta: PlaylistResolutionMeta =
      effectiveCollectionId && PLAYLIST_ID_REGEX.test(effectiveCollectionId)
        ? { status: 'configured', playlistId: effectiveCollectionId }
        : { status: 'unavailable' };

    const needsAutoDiscovery = !styleMeta.playlistId || !collectionMeta.playlistId;

    if (needsAutoDiscovery) {
      let discoveryChannelId =
        configuredChannelId && CHANNEL_ID_REGEX.test(configuredChannelId)
          ? configuredChannelId
          : '';

      if (!discoveryChannelId) {
        const channelRes = await fetchYouTubeJson<{ items?: YouTubeChannelItem[] }>(
          'channels',
          {
            part: 'id',
            forHandle: OFFICIAL_CHANNEL_HANDLE,
            key: apiKey,
          },
          fetchImpl
        );

        if (!channelRes.data) {
          return new Response(JSON.stringify(buildUnavailablePayload()), {
            status: 503,
            headers: NO_STORE_HEADERS,
          });
        }

        const resolvedId = channelRes.data.items?.[0]?.id?.trim() || '';
        if (CHANNEL_ID_REGEX.test(resolvedId)) {
          discoveryChannelId = resolvedId;
        }
      }

      if (discoveryChannelId) {
        const playlistsRes = await fetchYouTubeJson<{ items?: YouTubePlaylistRecord[] }>(
          'playlists',
          {
            part: 'snippet,status',
            channelId: discoveryChannelId,
            maxResults: '50',
            key: apiKey,
          },
          fetchImpl
        );

        if (!playlistsRes.data) {
          return new Response(JSON.stringify(buildUnavailablePayload()), {
            status: 503,
            headers: NO_STORE_HEADERS,
          });
        }

        const channelPlaylists = playlistsRes.data.items || [];
        if (!styleMeta.playlistId) {
          styleMeta = discoverPlaylistByNormalizedTitle(
            channelPlaylists,
            STYLE_PLAYLIST_TITLE
          );
        }
        if (!collectionMeta.playlistId) {
          collectionMeta = discoverPlaylistByNormalizedTitle(
            channelPlaylists,
            COLLECTION_PLAYLIST_TITLE
          );
        }
      }
    }

    if (!styleMeta.playlistId && !collectionMeta.playlistId) {
      const payload = buildUnavailablePayload(styleMeta, collectionMeta);
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: NO_STORE_HEADERS,
      });
    }

    const [styleCandidatesRes, collectionCandidatesRes] = await Promise.all([
      styleMeta.playlistId
        ? fetchPlaylistCandidateIds(styleMeta.playlistId, apiKey, fetchImpl)
        : Promise.resolve({ ok: false, status: 0, candidateIds: [] as string[] }),
      collectionMeta.playlistId
        ? fetchPlaylistCandidateIds(collectionMeta.playlistId, apiKey, fetchImpl)
        : Promise.resolve({ ok: false, status: 0, candidateIds: [] as string[] }),
    ]);

    if (styleMeta.playlistId && !styleCandidatesRes.ok) {
      styleMeta = {
        status: 'error',
        playlistId: styleMeta.playlistId,
        playlistTitle: styleMeta.playlistTitle,
      };
    }
    if (collectionMeta.playlistId && !collectionCandidatesRes.ok) {
      collectionMeta = {
        status: 'error',
        playlistId: collectionMeta.playlistId,
        playlistTitle: collectionMeta.playlistTitle,
      };
    }

    const allUniqueCandidateIds = Array.from(
      new Set([
        ...styleCandidatesRes.candidateIds,
        ...collectionCandidatesRes.candidateIds,
      ])
    );

    const anyPlaylistCallFailed =
      (Boolean(styleMeta.playlistId) && !styleCandidatesRes.ok) ||
      (Boolean(collectionMeta.playlistId) && !collectionCandidatesRes.ok);
    const anyPlaylistCallSucceeded =
      (Boolean(styleMeta.playlistId) && styleCandidatesRes.ok) ||
      (Boolean(collectionMeta.playlistId) && collectionCandidatesRes.ok);

    if (!anyPlaylistCallSucceeded && anyPlaylistCallFailed) {
      return new Response(
        JSON.stringify(buildUnavailablePayload(styleMeta, collectionMeta)),
        { status: 503, headers: NO_STORE_HEADERS }
      );
    }

    const detailsById = new Map<string, YouTubeVideoDetailItem>();

    // Single batched videos.list lookup (chunks by 50 as safety guard, normally 1 call).
    for (let i = 0; i < allUniqueCandidateIds.length; i += 50) {
      const chunk = allUniqueCandidateIds.slice(i, i + 50);
      const videosRes = await fetchYouTubeJson<{ items?: YouTubeVideoDetailItem[] }>(
        'videos',
        {
          part: 'snippet,contentDetails,status,liveStreamingDetails',
          id: chunk.join(','),
          key: apiKey,
        },
        fetchImpl
      );

      if (!videosRes.data) {
        return new Response(
          JSON.stringify(buildUnavailablePayload(styleMeta, collectionMeta)),
          { status: 503, headers: NO_STORE_HEADERS }
        );
      }

      for (const detail of videosRes.data.items || []) {
        const id = detail.id?.trim();
        if (id && VIDEO_ID_REGEX.test(id)) {
          detailsById.set(id, detail);
        }
      }
    }

    const styleVideos =
      styleMeta.playlistId && styleCandidatesRes.ok
        ? buildOrderedPlaylistVideos(
            styleCandidatesRes.candidateIds,
            detailsById,
            'style_with_sutapa'
          )
        : [];

    const collectionVideos =
      collectionMeta.playlistId && collectionCandidatesRes.ok
        ? buildOrderedPlaylistVideos(
            collectionCandidatesRes.candidateIds,
            detailsById,
            'unique_collection'
          )
        : [];

    if (styleMeta.playlistId && styleCandidatesRes.ok && styleVideos.length === 0) {
      styleMeta = { ...styleMeta, status: 'empty' };
    }
    if (
      collectionMeta.playlistId &&
      collectionCandidatesRes.ok &&
      collectionVideos.length === 0
    ) {
      collectionMeta = { ...collectionMeta, status: 'empty' };
    }

    const hasAnyVideos = styleVideos.length > 0 || collectionVideos.length > 0;
    const sourceMode: YouTubeFeedPayload['sourceMode'] =
      styleVideos.length > 0 && collectionVideos.length > 0
        ? 'dual_playlist'
        : hasAnyVideos
          ? 'curated_playlist'
          : 'unavailable';

    const payload: YouTubeFeedPayload = {
      ok: anyPlaylistCallSucceeded,
      sourceMode,
      // YouTube Data API v3 videos.list does not expose an authoritative isShort flag.
      // Clients render neutral presentation unless explicit Shorts cues are present.
      shortsGuaranteed: false,
      styleVideos,
      collectionVideos,
      videos: styleVideos,
      playlists: {
        styleWithSutapa: styleMeta,
        uniqueCollection: collectionMeta,
      },
    };

    if (
      !options.bypassCache &&
      !options.fetchImpl &&
      anyPlaylistCallSucceeded &&
      !anyPlaylistCallFailed
    ) {
      inMemoryFeedCache = {
        cacheKey,
        expiresAt: nowFn() + SERVER_CACHE_TTL_MS,
        payload,
      };
    }

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: anyPlaylistCallFailed ? NO_STORE_HEADERS : SUCCESS_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify(buildUnavailablePayload()), {
      status: 503,
      headers: NO_STORE_HEADERS,
    });
  }
}

export default async function handler(req: Request): Promise<Response> {
  return handleYouTubeFeedRequest(req);
}
