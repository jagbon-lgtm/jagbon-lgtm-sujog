import {
  BOUTIQUE_GALLERY_PHOTOS,
  BOUTIQUE_HOMEPAGE_PHOTOS,
  BOUTIQUE_STREET_SIGN_PHOTO,
  FOUNDER_BOUTIQUE_PHOTO,
} from '../data/boutiqueAssets';
import {
  CLOUDINARY_MEDIA,
  HOMEPAGE_HERO_BANNERS,
} from '../data/cloudinaryMedia';
import {
  PROMOTIONAL_CAMPAIGNS,
  isPromotionActive,
} from '../config/promotions';
import { SHOWROOM_GALLERIES, ShowroomGalleryPhoto } from '../data/showroomGalleries';
import { VERIFIED_LATEST_ARRIVALS } from '../data/homepageDiscovery';

export interface SitemapImageEntry {
  loc: string;
  title?: string;
  caption?: string;
}

function optimizeCloudinaryForSitemap(url: string): string {
  // Keep canonical Cloudinary upload URL (no transformation variants in sitemap)
  return url.trim();
}

function mapGalleryPhotos(
  photos: readonly ShowroomGalleryPhoto[],
  seen: Set<string>
): SitemapImageEntry[] {
  const entries: SitemapImageEntry[] = [];
  for (const photo of photos) {
    const loc = optimizeCloudinaryForSitemap(photo.imageUrl);
    if (!loc.includes('res.cloudinary.com/') || seen.has(loc)) continue;
    seen.add(loc);
    const captionBase = photo.alt || photo.caption || photo.title;
    const caption = photo.isConcept
      ? `${captionBase} — Illustrative concept design (not live boutique stock).`
      : captionBase;
    entries.push({
      loc,
      title: photo.referenceCode ? `${photo.title} (${photo.referenceCode})` : photo.title,
      caption,
    });

    if (photo.additionalImages) {
      for (const altImg of photo.additionalImages) {
        const altLoc = optimizeCloudinaryForSitemap(altImg.imageUrl);
        if (!altLoc.includes('res.cloudinary.com/') || seen.has(altLoc)) continue;
        seen.add(altLoc);
        entries.push({
          loc: altLoc,
          title: photo.referenceCode
            ? `${photo.title} (${photo.referenceCode}) — ${altImg.viewType}`
            : photo.title,
          caption: photo.isConcept
            ? `${altImg.alt} — Illustrative concept design.`
            : altImg.alt,
        });
      }
    }
  }
  return entries;
}

/**
 * Returns crawlable, non-duplicate Cloudinary image sitemap entries for
 * canonical English routes only (avoiding duplicating the same images across
 * HI/BN alternates and excluding transformation variants, icons, decorative
 * assets, and unpublished reserve photos SJ-BTQ-001/003/005/009).
 */
export function getImageSitemapEntriesForRoute(routePath: string): SitemapImageEntry[] {
  const seen = new Set<string>();

  const pushEntry = (loc: string, title: string, caption: string): SitemapImageEntry | null => {
    const clean = optimizeCloudinaryForSitemap(loc);
    if (!clean.includes('res.cloudinary.com/') || seen.has(clean)) return null;
    seen.add(clean);
    return { loc: clean, title, caption };
  };

  const appendNewArrivalsEntries = (items: SitemapImageEntry[]) => {
    const viewLabels: Record<string, string> = {
      model: 'Model',
      flatLay: 'Flat Lay',
      drape: 'Drape',
      detail: 'Detail',
      lifestyle: 'Lifestyle',
    };
    for (const product of VERIFIED_LATEST_ARRIVALS) {
      const productImages = product.images ?? [
        {
          imageUrl: product.imageUrl,
          viewType: 'model',
          alt: product.imageAlt,
        },
      ];
      productImages.forEach((img, idx) => {
        const suffix =
          idx === 0 ? '' : ` — ${viewLabels[img.viewType] ?? img.viewType}`;
        const title = `${product.name} (${product.productCode})${suffix}`;
        const entry = pushEntry(img.imageUrl, title, img.alt);
        if (entry) items.push(entry);
      });
    }
  };

  switch (routePath) {
    case '/': {
      const items: SitemapImageEntry[] = [];
      const heroTitles: Record<string, { title: string; caption: string }> = {
        'SJ-HERO-006': {
          title: 'SUJOG Boutique — Pure Woollen Kantha Shawls (SJ-HERO-006)',
          caption:
            'Pure woollen shawls with handcrafted patchwork and Kantha stitch detailing sourced from Shantiniketan in black with red and black with mustard combinations.',
        },
        'SJ-HERO-001': {
          title: 'SUJOG Boutique — Plum & Gold Traditional Saree (SJ-HERO-001)',
          caption:
            'Traditional plum and gold Indian saree showcased at SUJOG Boutique, Mahavir Enclave Part-1, New Delhi.',
        },
        'SJ-HERO-007': {
          title: 'SUJOG Boutique — Handcrafted Kolkata Couple Sets (SJ-HERO-007)',
          caption:
            'Handcrafted saree and matching Panjabi couple sets featuring Kolkata-inspired motifs and Shantiniketan artwork (Panjabi sizes 40 and 42; custom sizing available).',
        },
        'SJ-HERO-008': {
          title: 'SUJOG Boutique — Hand-Painted Dhonekhali Taant Sarees (SJ-HERO-008)',
          caption:
            'Pure Dhonekhali Taant handmade sarees with handcrafted fabric painting and Shantiniketan artwork.',
        },
        'SJ-HERO-005': {
          title: "SUJOG Boutique — Women's Kurtis Collection (SJ-HERO-005)",
          caption:
            'Teal embroidered kurti and matching dupatta showcased at SUJOG Boutique, New Delhi.',
        },
        'SJ-HERO-004': {
          title: 'SUJOG Boutique — Trendy AD Jewellery (SJ-HERO-004)',
          caption:
            'Sparkling American Diamond necklace set and drop earrings styled with an emerald-green saree at SUJOG Boutique.',
        },
        'SJ-HERO-003': {
          title: 'SUJOG Boutique — Traditional Everyday Saree (SJ-HERO-003)',
          caption:
            'Cream floral lotus-print traditional saree paired with a crimson red blouse from SUJOG Boutique.',
        },
        'SJ-HERO-002': {
          title: 'SUJOG Boutique — Oxidised Jewellery Collection (SJ-HERO-002)',
          caption:
            'Statement oxidised necklace and matching earrings with teal and terracotta enamel accents at SUJOG Boutique.',
        },
      };
      for (const banner of HOMEPAGE_HERO_BANNERS) {
        const meta = heroTitles[banner.id];
        if (!meta) continue;
        const entry = pushEntry(banner.url, meta.title, meta.caption);
        if (entry) items.push(entry);
      }
      if (isPromotionActive(PROMOTIONAL_CAMPAIGNS['winter-sale'])) {
        const ws = PROMOTIONAL_CAMPAIGNS['winter-sale'];
        const entry = pushEntry(
          ws.imageUrl,
          'SUJOG Boutique — Winter Sale (SUJOG-WS-001)',
          'Flat 30% OFF on selected sarees only. Valid through 31 January 2027.'
        );
        if (entry) items.push(entry);
      }
      if (isPromotionActive(PROMOTIONAL_CAMPAIGNS['free-shipping'])) {
        const shp = PROMOTIONAL_CAMPAIGNS['free-shipping'];
        const entry = pushEntry(
          shp.imageUrl,
          'SUJOG Boutique — Free Shipping Policy (SUJOG-SHP-002)',
          'Free shipping in Delhi-NCR on orders of ₹1,000+ and across the rest of India on orders of ₹5,000+ after discounts.'
        );
        if (entry) items.push(entry);
      }
      for (const b of BOUTIQUE_HOMEPAGE_PHOTOS) {
        const entry = pushEntry(
          b.imageUrl,
          `SUJOG Boutique — ${b.label} (${b.id})`,
          `Authentic interior view of SUJOG Boutique in Mahavir Enclave Part-1, New Delhi (${b.label}).`
        );
        if (entry) items.push(entry);
      }
      const shelfEntry = pushEntry(
        CLOUDINARY_MEDIA.btq013ShowroomCounter,
        'SUJOG Boutique Showroom and Counter (SJ-BTQ-013)',
        'SUJOG Boutique showroom and counter in Bengali Colony, Mahavir Enclave Part-1, New Delhi.'
      );
      if (shelfEntry) items.push(shelfEntry);

      // Phase 12D.2 New Arrivals — all 5 products / 12 images (SJ-SHW, SJ-CPL, SJ-TNT)
      appendNewArrivalsEntries(items);
      return items;
    }

    case '/traditional-indian-sarees':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['traditional-indian-sarees'], seen);

    case '/bengali-sarees':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['bengali-sarees'], seen);

    case '/kurtis':
      return mapGalleryPhotos(SHOWROOM_GALLERIES.kurtis, seen);

    case '/cotton-kurtis':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['cotton-kurtis'], seen);

    case '/american-diamond-jewellery':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['american-diamond-jewellery'], seen);

    case '/gold-plated-jewellery':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['gold-plated-jewellery'], seen);

    case '/oxidized-jewellery':
      return mapGalleryPhotos(SHOWROOM_GALLERIES['oxidized-jewellery'], seen);

    case '/collections': {
      const items: SitemapImageEntry[] = [];
      const matching = [
        [CLOUDINARY_MEDIA.acc001ShakhaPolaBindis, 'Bengali Shakha Pola & Bindis (SJ-ACC-001)'],
        [CLOUDINARY_MEDIA.acc002CottonDupattas, 'Cotton Dupattas (SJ-ACC-002)'],
        [CLOUDINARY_MEDIA.acc003FestivePotliClutch, 'Festive Potli Bags & Clutches (SJ-ACC-003)'],
        [CLOUDINARY_MEDIA.acc004SareePinsHairAccessories, 'Saree Pins & Hair Accessories (SJ-ACC-004)'],
        [CLOUDINARY_MEDIA.acc005ShakhaPolaDiamondMotif, 'Designer Shakha Pola (SJ-ACC-005)'],
        [CLOUDINARY_MEDIA.acc006GoldToneFloralBangles, 'Gold-Tone Floral Bangles (SJ-ACC-006)'],
        [CLOUDINARY_MEDIA.acc007RedGoldScrollBangles, 'Red & Gold Scroll Bangles (SJ-ACC-007)'],
      ] as const;
      for (const [url, title] of matching) {
        const entry = pushEntry(
          url,
          title,
          `${title} curated at SUJOG Boutique in New Delhi.`
        );
        if (entry) items.push(entry);
      }
      // Phase 12D.2 New Arrivals — all 5 products / 12 images displayed under #new-arrivals
      appendNewArrivalsEntries(items);
      return items;
    }

    case '/unique-collection': {
      const items: SitemapImageEntry[] = [];
      // Phase 12E.2 New Arrivals & Unique Collection — all 5 products / 12 images under #new-arrivals
      appendNewArrivalsEntries(items);
      return items;
    }

    case '/festive-sarees': {
      const items: SitemapImageEntry[] = [];
      const festive = [
        [CLOUDINARY_MEDIA.occ002FestiveCelebrations, 'Festive Celebrations Edit (SJ-OCC-002)'],
        [CLOUDINARY_MEDIA.occ003PujaGatherings, 'Puja & Religious Gatherings Edit (SJ-OCC-003)'],
        [CLOUDINARY_MEDIA.occ010DurgaPuja, 'Durga Puja Festive Saree Look (SJ-OCC-010)'],
        [CLOUDINARY_MEDIA.occ014PoilaBoishakh, 'Poila Boishakh Saree Styling (SJ-OCC-014)'],
      ] as const;
      for (const [url, title] of festive) {
        const entry = pushEntry(
          url,
          title,
          `${title} curated at SUJOG Boutique in Mahavir Enclave, New Delhi.`
        );
        if (entry) items.push(entry);
      }
      return items;
    }

    case '/our-inspiration': {
      const entry = pushEntry(
        FOUNDER_BOUTIQUE_PHOTO.imageUrl,
        'Sutapa Sanyal — Founder of SUJOG Boutique (SJ-SUT-001)',
        'Sutapa Sanyal, Founder of SUJOG Boutique, inside the Mahavir Enclave Part-1 boutique in New Delhi.'
      );
      return entry ? [entry] : [];
    }

    case '/visit-us': {
      const items: SitemapImageEntry[] = [];
      for (const b of BOUTIQUE_GALLERY_PHOTOS) {
        const entry = pushEntry(
          b.imageUrl,
          `SUJOG Boutique — ${b.label} (${b.id})`,
          `Authentic photograph of SUJOG Boutique in Bengali Colony, Mahavir Enclave Part-1, New Delhi (${b.label}).`
        );
        if (entry) items.push(entry);
      }
      const sign = pushEntry(
        BOUTIQUE_STREET_SIGN_PHOTO.imageUrl,
        `SUJOG Boutique — ${BOUTIQUE_STREET_SIGN_PHOTO.label} (${BOUTIQUE_STREET_SIGN_PHOTO.id})`,
        'Exterior street sign directing visitors to SUJOG Boutique near Kali Mandir, Mahavir Enclave Part-1, New Delhi.'
      );
      if (sign) items.push(sign);
      return items;
    }

    default:
      return [];
  }
}
