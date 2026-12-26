import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

interface HreflangAlternate {
  hreflang: string;
  href: string;
}

interface RouteEntry {
  path: string;
  lang: 'en' | 'hi' | 'bn';
  title: string;
  description: string;
  canonicalUrl: string;
  indexable: boolean;
}

interface SitemapImageEntry {
  loc: string;
  title?: string;
  caption?: string;
}

interface ServerEntryModule {
  render: (url: string) => Promise<{
    html: string;
    route: RouteEntry;
    headTags: string;
  }>;
  INDEXABLE_ROUTES: RouteEntry[];
  getAlternateHreflangsForRoute: (route: RouteEntry | null) => HreflangAlternate[];
  getImageSitemapEntriesForRoute: (routePath: string) => SitemapImageEntry[];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getOutputHtmlPath(distDir: string, routePath: string): string {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  if (routePath === '/hi/' || routePath === '/hi') {
    return path.join(distDir, 'hi', 'index.html');
  }
  if (routePath === '/bn/' || routePath === '/bn') {
    return path.join(distDir, 'bn', 'index.html');
  }
  const cleanName = routePath.replace(/^\/+|\/+$/g, '');
  return path.join(distDir, `${cleanName}.html`);
}

function buildSitemapXml(
  routes: RouteEntry[],
  getAlternates: (route: RouteEntry) => HreflangAlternate[],
  getImages: (routePath: string) => SitemapImageEntry[]
): string {
  const indexable = routes.filter((route) => route.indexable);
  const urlEntries = indexable
    .map((route) => {
      const alternates = getAlternates(route);
      const images = getImages(route.path);
      const lines = [`    <loc>${escapeXml(route.canonicalUrl)}</loc>`];
      for (const alt of alternates) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
        );
      }
      for (const img of images) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
        if (img.title) {
          lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
        }
        if (img.caption) {
          lines.push(`      <image:caption>${escapeXml(img.caption)}</image:caption>`);
        }
        lines.push('    </image:image>');
      }
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlEntries}\n</urlset>\n`;
}

async function runPrerender() {
  const rootDir = process.cwd();
  const distDir = path.join(rootDir, 'dist');
  const ssrTmpDir = path.join(rootDir, '.ssr-tmp');
  const templatePath = path.join(distDir, 'index.html');
  const ssrEntryPath = path.join(ssrTmpDir, 'entry-server.js');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR build bundle at ${ssrEntryPath}`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  if (!templateHtml.includes('<div id="root"></div>')) {
    throw new Error('Built dist/index.html is missing <div id="root"></div> mount point.');
  }
  if (!templateHtml.includes('<!--ssr-head-->')) {
    throw new Error('Built dist/index.html is missing <!--ssr-head--> placeholder.');
  }

  const serverEntry = (await import(pathToFileURL(ssrEntryPath).href)) as ServerEntryModule;
  const routes = serverEntry.INDEXABLE_ROUTES.filter((r) => r.indexable);

  for (const route of routes) {
    const { html, route: renderedRoute, headTags } = await serverEntry.render(route.path);

    let pageHtml = templateHtml;
    pageHtml = pageHtml.replace(
      /<html\s+lang=["'][^"']*["']/i,
      `<html lang="${renderedRoute.lang}"`
    );
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(renderedRoute.title)}</title>`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(renderedRoute.description)}" />`
    );
    pageHtml = pageHtml.replace('<!--ssr-head-->', headTags);
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );

    const outPath = getOutputHtmlPath(distDir, route.path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`[prerender] Wrote ${path.relative(rootDir, outPath)} for ${route.canonicalUrl}`);
  }

  const sitemapXml = buildSitemapXml(
    routes,
    serverEntry.getAlternateHreflangsForRoute,
    serverEntry.getImageSitemapEntriesForRoute
  );
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, sitemapXml, 'utf-8');
  const imageCount = (sitemapXml.match(/<image:image>/g) || []).length;
  console.log(
    `[prerender] Wrote ${path.relative(rootDir, sitemapPath)} (${routes.length} URLs, ${imageCount} images)`
  );

  fs.rmSync(ssrTmpDir, { recursive: true, force: true });
  console.log('[prerender] Cleaned up .ssr-tmp');
}

runPrerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
