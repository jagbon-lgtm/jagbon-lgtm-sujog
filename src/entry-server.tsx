import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, HINDI_FONT_LINK_ID, HINDI_FONT_STYLESHEET_URL } from './App';
import { LanguageProvider, ensureLocaleLoadedForPath } from './i18n';
import {
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  INDEXABLE_ROUTES,
  RouteSEOConfig,
  SITE_NAME,
  buildStructuredDataGraph,
  getAlternateHreflangsForRoute,
  getAlternateOgLocales,
  getRouteSEO,
} from './seo/seoConfig';
import { getVisibleFaqsForRoute, StructuredFaqItem } from './seo/faqSchema';
import { getImageSitemapEntriesForRoute } from './seo/imageSitemap';

import { getActiveHeroBanners } from './config/useActivePromotions';
import { getHeroResponsiveSrcSet, getOptimizedHeroBannerUrl } from './utils/responsiveImages';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function renderHeadTags(
  route: RouteSEOConfig,
  faqItems?: readonly StructuredFaqItem[]
): string {
  const structuredData = escapeJsonLd(buildStructuredDataGraph(route, faqItems));
  const alternates = getAlternateHreflangsForRoute(route);
  const alternateOgLocales = getAlternateOgLocales(route);
  const isHomepage =
    route.path === '/' || route.path === '/hi/' || route.path === '/bn/';

  const tags: string[] = [
    `<link rel="canonical" href="${escapeHtmlAttr(route.canonicalUrl)}" />`,
    ...alternates.map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`
    ),
    `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(route.canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(route.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(route.ogImage)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${DEFAULT_OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${DEFAULT_OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(route.ogImageAlt)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(route.ogLocale)}" />`,
    ...alternateOgLocales.map(
      (locale) =>
        `<meta property="og:locale:alternate" content="${escapeHtmlAttr(locale)}" />`
    ),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(route.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(route.ogImageAlt)}" />`,
  ];

  if (isHomepage) {
    const firstActiveBanner = getActiveHeroBanners()[0];
    if (firstActiveBanner) {
      const firstBannerUrl = getOptimizedHeroBannerUrl(firstActiveBanner.url, 1440);
      const firstBannerSrcSet = getHeroResponsiveSrcSet(firstActiveBanner.url);
      tags.push(
        `<link rel="preload" as="image" href="${escapeHtmlAttr(firstBannerUrl)}"${
          firstBannerSrcSet
            ? ` imagesrcset="${escapeHtmlAttr(firstBannerSrcSet)}" imagesizes="100vw"`
            : ''
        } fetchpriority="high" referrerpolicy="no-referrer" />`
      );
    }
  }

  if (route.lang === 'hi') {
    tags.push(
      `<link id="${HINDI_FONT_LINK_ID}" rel="stylesheet" href="${escapeHtmlAttr(HINDI_FONT_STYLESHEET_URL)}" />`
    );
  }

  tags.push(
    `<script id="sujog-structured-data" type="application/ld+json">${structuredData}</script>`
  );

  return tags.join('\n    ');
}

export async function render(url: string): Promise<{
  html: string;
  route: RouteSEOConfig;
  headTags: string;
}> {
  const route = getRouteSEO(url);
  if (!route) {
    throw new Error(`No indexable SEO route configured for path: ${url}`);
  }

  const dictionary = await ensureLocaleLoadedForPath(url);
  const faqItems = getVisibleFaqsForRoute(route.path, dictionary);

  let html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <LanguageProvider>
          <AppShell />
        </LanguageProvider>
      </StaticRouter>
    </StrictMode>
  );

  // React 19 auto-hoists a duplicate <link rel="preload" as="image"> for the
  // eager/fetchPriority="high" first hero <img> without an href attribute.
  // Remove that duplicate so only the single complete <head> preload remains.
  const isHomepage =
    route.path === '/' || route.path === '/hi/' || route.path === '/bn/';
  if (isHomepage) {
    const firstActiveBanner = getActiveHeroBanners()[0];
    if (firstActiveBanner) {
      const marker = '/image/upload/';
      const assetPath = firstActiveBanner.url.includes(marker)
        ? firstActiveBanner.url.split(marker)[1]
        : firstActiveBanner.url;
      const escapedAsset = assetPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const duplicatePreloadRe = new RegExp(
        `<link[^>]*rel="preload"[^>]*as="image"[^>]*${escapedAsset}[^>]*\\/?>`,
        'gi'
      );
      html = html.replace(duplicatePreloadRe, '');
    }
  }

  return {
    html,
    route,
    headTags: renderHeadTags(route, faqItems),
  };
}

export { INDEXABLE_ROUTES, getAlternateHreflangsForRoute, getImageSitemapEntriesForRoute };
