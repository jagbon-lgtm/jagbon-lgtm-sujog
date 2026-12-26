function getOptimizedHighResUrl(imageUrl: string, prefix: string, marker: string, rest: string): string {
  // Apply automatic format/quality delivery (e.g. WebP/AVIF) for legacy raw PNG assets
  // such as SJ-ADJ-001–006 without altering stored source URLs used for WhatsApp enquiries.
  if (/\.png(?:\?|$)/i.test(rest)) {
    return `${prefix}${marker}f_auto,q_auto/${rest}`;
  }
  return imageUrl;
}

export function getResponsiveSrcSet(imageUrl?: string): string | undefined {
  if (!imageUrl) return undefined;

  if (imageUrl.includes('res.cloudinary.com/') && imageUrl.includes('/image/upload/')) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      const highRes = getOptimizedHighResUrl(imageUrl, prefix, marker, rest);
      return `${prefix}${marker}f_auto,q_auto,w_480,c_limit/${rest} 480w, ${prefix}${marker}f_auto,q_auto,w_800,c_limit/${rest} 800w, ${highRes} 1254w`;
    }
  }

  return undefined;
}

export function getResponsiveSrcSetWith1200(
  imageUrl?: string
): string | undefined {
  if (!imageUrl) return undefined;

  if (
    imageUrl.includes('res.cloudinary.com/') &&
    imageUrl.includes('/image/upload/')
  ) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      const highRes = getOptimizedHighResUrl(imageUrl, prefix, marker, rest);
      return `${prefix}${marker}f_auto,q_auto,w_480,c_limit/${rest} 480w, ${prefix}${marker}f_auto,q_auto,w_800,c_limit/${rest} 800w, ${prefix}${marker}f_auto,q_auto,w_1200,c_limit/${rest} 1200w, ${highRes} 1254w`;
    }
  }

  return undefined;
}

/**
 * Returns a Cloudinary-transformed URL for 2048×768 (8:3) hero and promotional
 * banners using automatic format selection (WebP/AVIF) and quality tuning so
 * raw JPEG-encoded .webp uploads are always delivered optimized (<250 KB).
 */
export function getOptimizedHeroBannerUrl(
  imageUrl: string,
  width: 480 | 768 | 1024 | 1440 | 2048 = 1440
): string {
  if (!imageUrl) return imageUrl;

  if (
    imageUrl.includes('res.cloudinary.com/') &&
    imageUrl.includes('/image/upload/')
  ) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      return `${prefix}${marker}f_auto,q_auto:good,w_${width},c_limit/${rest}`;
    }
  }

  return imageUrl;
}

/**
 * Generates responsive Cloudinary srcSet for full-width 2048×768 (8:3) hero and
 * promotional banners while preserving exact aspect ratio and embedded text clarity.
 */
export function getHeroResponsiveSrcSet(imageUrl?: string): string | undefined {
  if (!imageUrl) return undefined;

  if (
    imageUrl.includes('res.cloudinary.com/') &&
    imageUrl.includes('/image/upload/')
  ) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      return [
        `${prefix}${marker}f_auto,q_auto:good,w_480,c_limit/${rest} 480w`,
        `${prefix}${marker}f_auto,q_auto:good,w_768,c_limit/${rest} 768w`,
        `${prefix}${marker}f_auto,q_auto:good,w_1024,c_limit/${rest} 1024w`,
        `${prefix}${marker}f_auto,q_auto:good,w_1440,c_limit/${rest} 1440w`,
        `${prefix}${marker}f_auto,q_auto:good,w_2048,c_limit/${rest} 2048w`,
      ].join(', ');
    }
  }

  return undefined;
}

/**
 * Returns a Cloudinary-transformed URL for 1122×1402 (4:5 portrait) product
 * gallery images using automatic format selection and quality tuning without cropping.
 */
export function getOptimizedProductImageUrl(
  imageUrl: string,
  width: 400 | 640 | 800 | 1122 = 800
): string {
  if (!imageUrl) return imageUrl;

  if (
    imageUrl.includes('res.cloudinary.com/') &&
    imageUrl.includes('/image/upload/')
  ) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      return `${prefix}${marker}f_auto,q_auto,w_${width},c_limit/${rest}`;
    }
  }

  return imageUrl;
}

/**
 * Generates responsive Cloudinary srcSet for portrait 4:5 (1122×1402) product
 * gallery assets while preserving borders, motifs, shawl artwork and logos.
 */
export function getPortraitProductSrcSet(imageUrl?: string): string | undefined {
  if (!imageUrl) return undefined;

  if (
    imageUrl.includes('res.cloudinary.com/') &&
    imageUrl.includes('/image/upload/')
  ) {
    const marker = '/image/upload/';
    const [prefix, rest] = imageUrl.split(marker);
    if (prefix && rest) {
      return [
        `${prefix}${marker}f_auto,q_auto,w_400,c_limit/${rest} 400w`,
        `${prefix}${marker}f_auto,q_auto,w_640,c_limit/${rest} 640w`,
        `${prefix}${marker}f_auto,q_auto,w_800,c_limit/${rest} 800w`,
        `${prefix}${marker}f_auto,q_auto,w_1122,c_limit/${rest} 1122w`,
      ].join(', ');
    }
  }

  return undefined;
}
