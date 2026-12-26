import { CategoryLandingId } from '../data/categoryLandingPages';
import { FestivalId } from '../data/festiveSarees';
import type {
  BlouseNecklineId,
  KurtiStyleId,
  SareeColourId,
  SareeFabricId,
  StylingGuideAnchorId,
} from '../data/sareeJewelleryGuide';

export interface TranslatedBrandTerms {
  brandDisplay: string;
  boutiqueDisplay: string;
  founderName: string;
  founderRole: string;
  bengaliTagline: string;
  englishTagline: string;
  englishNoteTag: string;
}

export interface TranslatedChrome {
  skipToMainContent: string;
  navbar: {
    descriptor: string;
    primaryNavAriaLabel: string;
    links: {
      home: string;
      collections: string;
      styleWithSutapa: string;
      inspiration: string;
      contactUs: string;
      visitBoutique: string;
    };
    mobileMenu: string;
    mobileClose: string;
    drawerSubtitle: string;
    drawerExploreTitle: string;
    drawerDescriptions: {
      home: string;
      collections: string;
      styleWithSutapa: string;
      inspiration: string;
      contactUs: string;
      visitBoutique: string;
    };
    drawerCategoriesTitle: string;
    allCollectionsLabel: string;
    collectionsMenuToggleAria: string;
    drawerCategoryLinks: {
      traditionalSarees: string;
      bengaliSarees: string;
      weddingGuestSarees: string;
      festiveSarees: string;
      sareeJewelleryGuide: string;
      kurtis: string;
      cottonKurtis: string;
      adJewellery: string;
      goldPlatedJewellery: string;
      oxidizedJewellery: string;
      festiveWear: string;
      matchingOrnaments: string;
      uniqueCollection: string;
      newArrivals: string;
    };
    quickAssistance: string;
    callPrefix: string;
    whatsappPrefix: string;
    openingHours: string;
  };
  languageSelector: {
    ariaLabel: string;
    englishOnlyHint: string;
    switchToAria: {
      en: string;
      hi: string;
      bn: string;
    };
    homeFallbackTitle: {
      hi: string;
      bn: string;
    };
  };
  footer: {
    addressTitle: string;
    hoursLabel: string;
    openingHoursText: string;
    quickLinksTitle: string;
    links: {
      home: string;
      collections: string;
      traditionalSarees: string;
      bengaliSarees: string;
      weddingGuestSarees: string;
      festiveSarees: string;
      sareeJewelleryGuide: string;
      kurtis: string;
      cottonKurtis: string;
      adJewellery: string;
      goldPlatedJewellery: string;
      oxidizedJewellery: string;
      styleWithSutapa: string;
      uniqueCollection: string;
      newArrivals: string;
      inspiration: string;
      visitUs: string;
      delhiNcrGuide: string;
      contactUs: string;
      privacyPolicy: string;
      privacySettings: string;
    };
    getInTouchTitle: string;
    whatsappPrefix: string;
    phonePrefix: string;
    googleReviewLink: string;
    copyrightSuffix: string;
    locationLine: string;
    shippingSummary: string;
  };
  mobileActionBar: {
    ariaLabel: string;
    whatsapp: string;
    whatsappAria: string;
    call: string;
    callAria: string;
    directions: string;
    directionsAria: string;
  };
  floatingWhatsApp: {
    label: string;
    ariaLabel: string;
  };
  whatsappChannel: {
    followPrefix: string;
    followSuffix: string;
    ariaLabel: string;
    shortLabel: string;
    helperNote: string;
  };
  consentBanner: {
    ariaLabel: string;
    mobileHeading: string;
    descriptionPrefix: string;
    descriptionSuffix: string;
    accept: string;
    decline: string;
    privacyPolicy: string;
  };
  privacyModal: {
    title: string;
    closeAria: string;
    introPrefix: string;
    introSuffix: string;
    introDetails: string;
    useHeading: string;
    useBullets: [string, string, string, string];
    analyticsHeading: string;
    analyticsBodyPrefix: string;
    analyticsAcceptLabel: string;
    analyticsBodySuffix: string;
    analyticsBullets: [string, string, string, string];
    currentPrefLabel: string;
    statusAccepted: string;
    statusDeclined: string;
    statusUnset: string;
    acceptBtn: string;
    withdrawBtn: string;
    declineBtn: string;
    inactiveNote: string;
    youtubeHeading: string;
    youtubeIntroPrefix: string;
    youtubeIntroMiddle: string;
    youtubeIntroSuffix: string;
    youtubeBullets: [string, string, string];
    footerNotePrefix: string;
    footerNoteMiddle: string;
    footerNoteSuffix: string;
    understandClose: string;
  };
  appointment: {
    eyebrow: string;
    headingSuffix: string;
    compactHours: string;
    compactNote: string;
    cardNote: string;
    defaultLabel: string;
    planVisitLabel: string;
    requestVisitLabel: string;
  };
  googleReview: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    bodyPrefix: string;
    ctaLabel: string;
  };
  showroomGallery: {
    eyebrow: string;
    headingTemplate: string;
    intro: string;
    prevAria: string;
    nextAria: string;
    curatedBadge: string;
    fallbackTitle: string;
    fallbackCopyTemplate: string;
    fallbackCtaTemplate: string;
    viewLarger: string;
    viewShort: string;
    singleHighlightEyebrow: string;
    singleHighlightHelp: string;
    enquireDesignBtn: string;
    enquireCardBtn: string;
    exploreMoreSareesBtn: string;
    exploreMoreKurtisBtn: string;
    showingCountTemplate: string;
    occasionLabel: string;
    pairingLabel: string;
    digitalShowroomNote: string;
    kurtiDigitalShowroomNote: string;
    jewelleryDigitalShowroomNote: string;
    enquireSimilarBtn?: string;
    conceptBadge?: string;
    conceptDisclaimerTitle?: string;
    conceptDisclaimerBody?: string;
    adSections?: Record<
      'necklace-sets' | 'statement-earrings' | 'everyday' | 'inspiration',
      {
        title: string;
        subtitle: string;
        countTemplate?: string;
      }
    >;
    photoCountTemplate: string;
    filters: {
      all: string;
      kurtis: string;
      kurtiPantSets: string;
      threePieceSets: string;
    };
    viewLabels: {
      model: string;
      detail: string;
      flatLay: string;
      set?: string;
      pair?: string;
      lifestyle?: string;
      drape?: string;
    };
    featuredJamdani: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      imageAlt: string;
    };
    featuredOxidized?: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      imageAlt: string;
    };
    lightboxSubtitle: string;
    lightboxCloseAria: string;
    lightboxNote: string;
    zoomInLabel: string;
    zoomOutLabel: string;
    zoomInAria: string;
    zoomOutAria: string;
    photoCopy: Record<
      string,
      {
        title: string;
        caption: string;
        alt: string;
        pairing?: string;
        occasion?: string;
        additionalAlts?: string[];
      }
    >;
  };
  videos: {
    styleWithSutapa: {
      eyebrowSuffix: string;
      heading: string;
      tagline: string;
      subtitle: string;
      benefits: [string, string, string, string];
      swipeHint: string;
      prevAria: string;
      nextAria: string;
      exploreAllBtn: string;
      watchYouTubeBtn: string;
      subscribeYouTubeBtn: string;
      personalStylingTitle: string;
      personalStylingSubtitle: string;
      askSutapaBtn: string;
      enquiryFormLink: string;
      sendEnquiryLink: string;
    };
    latestArrivals: {
      eyebrow: string;
      headingPrefix: string;
      fallbackHeadingPrefix: string;
      headingSuffix: string;
      subtitle: string;
      swipeHint: string;
      prevAria: string;
      nextAria: string;
      evolvingNote: string;
      exploreMoreBtn: string;
      exploreAllNewArrivalsBtn?: string;
      fallbackDescription: string;
      fallbackWhatsAppBtn: string;
      updatesInvite: {
        eyebrow: string;
        heading: string;
        description: string;
        permissionNote: string;
        ctaLabel: string;
      };
      productGalleryEyebrow?: string;
      productGalleryHeadingPrefix?: string;
      productGallerySubtitle?: string;
      viewLargerAria?: string;
      policyNote?: string;
      viewInCollectionLabel?: string;
      viewInSareesLabel?: string;
      photoCountTemplate?: string;
      enquireBtn?: string;
      closeLightboxAria?: string;
      zoomInAria?: string;
      zoomOutAria?: string;
      prevPhotoAria?: string;
      nextPhotoAria?: string;
      coupleSizingLabel?: string;
      viewLabels?: {
        model: string;
        flatLay: string;
        detail: string;
        lifestyle: string;
        drape: string;
      };
    };
    videoCard: {
      playAriaPrefix: string;
      uniqueTag: string;
      styleTag: string;
      checkAvailabilityBtn: string;
      askSutapaBtn: string;
      latestVideoBadge: string;
      featuredVideoBadge: string;
      recentVideosHeading: string;
      viewAllVideosBtn: string;
    };
    modal: {
      closeAria: string;
      checkAvailabilityBtn: string;
      askSutapaBtn: string;
      watchOnYouTubeBtn: string;
    };
    categoryRecommendations: {
      eyebrow: string;
      headingTemplate: string;
      subtitleTemplate: string;
      swipeHint: string;
      prevAria: string;
      nextAria: string;
      exploreUniqueLink: string;
      exploreStylingLink: string;
    };
  };
  common: {
    breadcrumbAria: string;
    home: string;
    addressLabel: string;
    hoursLabel: string;
    directionsBtn: string;
    callUsBtn: string;
    whatsappUsBtn: string;
    openMapBtn: string;
  };
}

export interface TranslatedHomePage {
  hero: {
    eyebrowPrefix: string;
    eyebrowSuffix: string;
    h1: string;
    subtitle: string;
    portraitAlt: string;
    primaryCta: string;
    secondaryCta: string;
    enquireWhatsAppCta: string;
    locationLabel: string;
    visitLink: string;
    promotions: {
      winterSaleAnnouncement: string;
      newArrivalsAnnouncement: string;
      shippingStripText: string;
      shippingStripAria: string;
      announcementRegionAria: string;
      nextAnnouncementAria: string;
      winterSaleHtml: string;
      freeShippingHtml: string;
    };
    express: {
      regionAria: string;
      badgeSuffix: string;
      selectorAria: string;
      goToMessageAria: string;
      pauseAria: string;
      playAria: string;
      messages: {
        freeShipping: {
          title: string;
          lines: string[];
          text: string;
          ariaLabel: string;
          whatsappMessage: string;
        };
        winterSale: {
          title: string;
          lines: string[];
          text: string;
          ariaLabel: string;
          whatsappMessage: string;
        };
        whatsapp: {
          title: string;
          lines: string[];
          text: string;
          ariaLabel: string;
          whatsappMessage: string;
        };
      };
    };
    carousel: {
      regionAria: string;
      prevAria: string;
      nextAria: string;
      pauseAria: string;
      playAria: string;
      goToSlideAria: string;
      slides: {
        'SJ-HERO-001': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-002': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-003': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-004': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-005': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-006': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-007': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
        'SJ-HERO-008': {
          alt: string;
          eyebrow?: string;
          headline?: string;
          caption: string;
          ctaLabel: string;
          whatsappMessage: string;
          linkAria?: string;
        };
      };
    };
    promoBanners: {
      sectionAria: string;
      winterSale: {
        alt: string;
        eyebrow: string;
        title: string;
        description: string;
        validity: string;
        ctaLabel: string;
        linkAria: string;
        whatsappMessage: string;
      };
      freeShipping: {
        alt: string;
        eyebrow: string;
        title: string;
        description: string;
        note: string;
        ctaLabel: string;
        linkAria: string;
        whatsappMessage: string;
      };
    };
  };
  shopByCategory: {
    eyebrow: string;
    heading: string;
    exploreCollection: string;
    exploreOrnaments: string;
    askOnWhatsApp: string;
    newArrivalsCategoryName: string;
    viewHighlights: string;
    exploreDefault: string;
    adSlotBadge: string;
    adSlotTitle: string;
    tiles: Record<
      string,
      {
        title: string;
        subtitle: string;
        ctaLabel?: string;
        kickerLabel?: string;
        imageAlt?: string;
      }
    >;
    shoppingSteps: {
      heading: string;
      subheading: string;
      steps: [
        { stepLabel: string; title: string; description: string; ctaLabel: string },
        { stepLabel: string; title: string; description: string; ctaLabel: string },
        {
          stepLabel: string;
          title: string;
          description: string;
          ctaLabel: string;
          secondaryCtaLabel: string;
        }
      ];
      ctaLabel: string;
      purchaseNote: string;
    };
  };
  budgetGuidance: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaAriaLabel: string;
  };
  shopByOccasion: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tablistAria: string;
    spotlightEyebrow: string;
    adPairPrefix: string;
    adPairLink: string;
    adPairSuffix: string;
    enquireCtaPrefix: string;
    enquireCtaSuffix: string;
    viewCollection: string;
    items: Record<
      string,
      {
        name: string;
        subtitle: string;
        stylingNote: string;
        garmentHint: string;
        imageAlt: string;
      }
    >;
  };
  meetSutapa: {
    eyebrow: string;
    heading: string;
    bioParagraphs: string[];
    storyLinkLabel: string;
  };
  whyChoose: {
    eyebrowPrefix: string;
    eyebrowSuffix: string;
    heading: string;
    pillars: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string }
    ];
    trustLinks: {
      verifiedPrefix: string;
      viewOnGoogleMaps: string;
      readGoogleReviews: string;
      shareExperienceLink: string;
    };
  };
  visitBoutique: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    subtitle: string;
    addressLines: [string, string, string];
    daysText: string;
    hoursText: string;
    closedText: string;
    fullStorePageLink: string;
    landmarkEyebrow: string;
    landmarkHeading: string;
    landmarkBody: string;
    bullet1: string;
    bullet2: string;
    stepInsideEyebrow: string;
    stepInsideHeadingPrefix: string;
    stepInsideHeadingSuffix: string;
    stepInsideBody: string;
    visitOurBoutiqueBtn: string;
    enquireWhatsAppBtn: string;
    wallSignAlt: string;
    wallSignCaption: string;
    sareeShowcaseAlt: string;
    sareeShowcaseCaption: string;
  };
  brandStory: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    summaryLeadPrefix: string;
    summaryLeadMid: string;
    summaryLeadEnd: string;
    categoryLine: string;
    readMorePrefix: string;
    readMoreSuffix: string;
    storyParagraphs: [string, string, string, string, string];
    featureCards: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ];
    inspirationLink: string;
  };
  finalCta: {
    eyebrowPrefix: string;
    eyebrowSuffix: string;
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    contactFormBtn: string;
  };
  jewelleryTrio: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    illustrativeNote: string;
    cards: {
      ad: {
        title: string;
        subtitle: string;
        ctaLabel: string;
        imageAlt: string;
      };
      goldPlated: {
        title: string;
        subtitle: string;
        ctaLabel: string;
        imageAlt: string;
      };
      oxidized: {
        title: string;
        subtitle: string;
        ctaLabel: string;
        imageAlt: string;
      };
    };
  };
}

export interface TranslatedCollectionsPage {
  hero: {
    badge: string;
    h1Prefix: string;
    h1Suffix: string;
    subtitle: string;
    pills: {
      traditionalSarees: string;
      dailyKurtis: string;
      festiveWear: string;
      adJewellery: string;
      matchingOrnaments: string;
      newArrivals: string;
    };
  };
  dedicatedLinks: {
    sareesGuide: string;
    bengaliSarees: string;
    weddingGuestSarees: string;
    festiveSarees: string;
    kurtisGuide: string;
    cottonKurtis: string;
    adJewelleryGuide: string;
    goldPlatedJewelleryGuide: string;
    oxidizedJewelleryGuide: string;
    sareeJewelleryGuide: string;
  };
  visitStoreBtn: string;
  adSpotlight: {
    fallbackBadge: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
    eyebrow: string;
    heading: string;
    descriptionPrefix: string;
    descriptionSuffix: string;
    ctaLabel: string;
  };
  checkPriceAvailabilityBtn: string;
  visitStoreTryBtn: string;
  showroomNote: string;
  accessoriesIllustrativeNote?: string;
  accessoriesStylingLabel?: string;
  accessoriesOccasionLabel?: string;
  enlargePhotoAria?: string;
  closeLightboxAria?: string;
  prevPhotoAria?: string;
  nextPhotoAria?: string;
  zoomInAria?: string;
  zoomOutAria?: string;
  swipeHint?: string;
  bangleCollectionEyebrow?: string;
  bangleCollectionHeading?: string;
  bangleCollectionSubtitle?: string;
  accessoriesCrossSellHeading?: string;
  accessoriesCrossSellLinks?: {
    traditionalSarees: string;
    bengaliSarees: string;
    festiveSarees: string;
    adJewellery: string;
    goldPlatedJewellery?: string;
    oxidizedJewellery?: string;
  };
  categories: Record<
    string,
    {
      title: string;
      description: string;
      buttonLabel: string;
    }
  >;
  products: Record<
    string,
    {
      title: string;
      tagline: string;
      description: string;
      badge: string;
      stylingNote?: string;
      occasionNote?: string;
      imageAlt?: string;
      sizingNote?: string;
      collectionLabel?: string;
      additionalAlts?: string[];
    }
  >;
  bottomCta: {
    heading: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    directionsBtn: string;
    contactUsBtn: string;
    addressCountry: string;
  };
}

export interface TranslatedCategoryPageData {
  eyebrow: string;
  h1: string;
  intro: string;
  primaryCtaLabel: string;
  primaryCtaAriaLabel: string;
  categoryName: string;
  secondaryLinkLabel: string;
  heroImageAlt: string;
  heroFallbackBadge?: string;
  heroFallbackTitle?: string;
  heroFallbackSubtitle?: string;
  overviewEyebrow: string;
  overviewHeading: string;
  overviewBody: string;
  highlights: Record<
    string,
    {
      title: string;
      tag: string;
      description: string;
      imageAlt?: string;
    }
  >;
  guideEyebrow: string;
  guideHeading: string;
  guideBody: string;
  guideCards: {
    title: string;
    subtitle: string;
    description: string;
  }[];
  pairingEyebrow: string;
  pairingHeading: string;
  pairingBody: string;
  crossLinks: {
    title: string;
    description: string;
    ctaLabel: string;
  }[];
  faqHeading: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  educationalSections?: {
    id: string;
    eyebrow: string;
    heading: string;
    intro: string;
    items: {
      title: string;
      subtitle?: string;
      points: string[];
    }[];
    note?: string;
    link?: {
      label: string;
      href: string;
    };
  }[];
  visitIntro: string;
}

export interface TranslatedCategoryTemplateChrome {
  curatedByLine: string;
  visitStoreLink: string;
  viewInCollectionLink: string;
  taxonomyEyebrow: string;
  taxonomyHeading: string;
  taxonomyNote: string;
  browseStyleLink: string;
  enquireWhatsAppBtn: string;
  taxonomyGroups: Record<string, string>;
  taxonomyNodes: Record<
    string,
    {
      name: string;
      summary: string;
    }
  >;
  guideAssistHeading: string;
  guideAssistBody: string;
  pairingAssistHeading: string;
  pairingAssistBody: string;
  pairingAssistBtn: string;
  faqEyebrow: string;
  faqMoreQuestionBtn: string;
  visitEyebrow: string;
  visitHeadingPrefix: string;
  visitHeadingSuffix: string;
  addressCardLabel: string;
  timingsCardLabel: string;
  openingHoursFull: string;
  visitPageBtn: string;
}

export interface TranslatedVisitUsPage {
  hero: {
    eyebrow: string;
    h1Prefix: string;
    h1Suffix: string;
    subtitle: string;
    directionsBtn: string;
    whatsappDirectionsBtn: string;
  };
  details: {
    addressEyebrow: string;
    addressHeadingSuffix: string;
    addressLines: {
      street: string;
      colony: string;
      landmark: string;
      locality: string;
      cityPinCountry: string;
    };
    copyAddressBtn: string;
    copiedAddressBtn: string;
    copyConfirmMessage: string;
    copyFallbackNote: string;
    directionsBtn: string;
    viewOnGooglePrefix: string;
    viewOnGoogleSuffix: string;
    hoursCardTitle: string;
    daysValue: string;
    morningTime: string;
    eveningTime: string;
    closedNote: string;
    walkInNote: string;
    callBoutiqueBtn: string;
    whatsappAssistBtn: string;
    verifiedMapPrefix: string;
    openInMapsShort: string;
    landmarkEyebrow: string;
    landmarkHeadingPrefix: string;
    landmarkHeadingMid: string;
    landmarkBody: string;
    landmarkCards: [
      { title: string; description: string },
      { title: string; description: string },
    ];
    openMapsCardBtn: string;
  };
  preVisit: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cardEyebrow: string;
    cardTitle: string;
    cardBody: string;
    cardBtn: string;
    cardNote: string;
  };
  explore: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    subtitle: string;
    cards: {
      title: string;
      tag: string;
      description: string;
      ctaLabel: string;
      href: string;
    }[];
    alsoExploreLabel: string;
    alsoExploreBengali: string;
    alsoExploreCotton: string;
    alsoExploreFull: string;
  };
  nearby: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    body: string;
    whatsappDirectionsBtn: string;
    directionsBtn: string;
  };
  faqs: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  bottomAssist: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    callBtn: string;
    contactFormBtn: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    viewLarger: string;
    viewShort: string;
    prevAria: string;
    nextAria: string;
    lightboxSubtitle: string;
    lightboxCloseAria: string;
    items: Record<
      | 'SJ-BTQ-013'
      | 'SJ-BTQ-002'
      | 'SJ-BTQ-007'
      | 'SJ-BTQ-008'
      | 'SJ-BTQ-010'
      | 'SJ-BTQ-012',
      {
        title: string;
        caption: string;
        alt: string;
      }
    >;
  };
  streetSign: {
    eyebrow: string;
    title: string;
    caption: string;
    alt: string;
  };
}

export interface TranslatedStyleWithSutapaPage {
  hero: {
    eyebrowSuffix: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    primaryCtaAria: string;
    uniqueCtaPrefix: string;
    uniqueCtaSuffix: string;
    watchYouTubeBtn: string;
  };
  videoGallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    swipeHint: string;
    prevAria: string;
    nextAria: string;
    regionAria: string;
    fallbackHeadingPrefix: string;
    fallbackHeadingSuffix: string;
    fallbackDescriptionPrefix: string;
    fallbackDescriptionSuffix: string;
    openChannelBtn: string;
    askSutapaBtn: string;
    askSutapaAria: string;
  };
  stylingTips: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: { title: string; detail: string }[];
  };
  fabricGuides: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: { name: string; summary: string }[];
  };
  jewelleryPairings: {
    eyebrow: string;
    heading: string;
    items: { heading: string; suggestion: string }[];
  };
  occasionGuides: {
    eyebrow: string;
    heading: string;
    items: { occasion: string; guidance: string }[];
    weddingGuestCtaLabel: string;
    festiveSareesCtaLabel: string;
    sareeJewelleryGuideCtaLabel: string;
  };
  exploreCategories: {
    headingPrefix: string;
    headingSuffix: string;
    cards: {
      sarees: { title: string; description: string; ctaLabel: string };
      kurtis: { title: string; description: string; ctaLabel: string };
      adJewellery: { title: string; description: string; ctaLabel: string };
      uniqueCollection: {
        titleSuffix: string;
        description: string;
        ctaLabel: string;
      };
    };
  };
  bottomCta: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    whatsappAria: string;
    visitBtn: string;
    enquiryFormBtn: string;
  };
  aboutSeries?: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    quickLinks?: {
      label: string;
      href: string;
    }[];
  };
  faqs?: {
    eyebrow: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
}

export interface TranslatedUniqueCollectionPage {
  hero: {
    eyebrowSuffix: string;
    h1?: string;
    h1Prefix: string;
    h1Suffix: string;
    subtitle: string;
    evolvingNotice: string;
    jumpToArrivalsBtn?: string;
    primaryCta: string;
    primaryCtaAria: string;
    browseCollectionsBtn: string;
    watchStylingBtn: string;
  };
  featuredVideo?: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  categoriesSection?: {
    eyebrow: string;
    heading: string;
  };
  videoGallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    swipeHint: string;
    prevAria: string;
    nextAria: string;
    regionAria: string;
    fallbackHeadingPrefix: string;
    fallbackHeadingSuffix: string;
    fallbackDescription: string;
    checkDesignsBtn: string;
    checkDesignsAria: string;
    openChannelBtn: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    steps: [
      { stepLabel: string; title: string; description: string },
      { stepLabel: string; title: string; description: string },
      { stepLabel: string; title: string; description: string },
    ];
    quickLinks: {
      traditionalSarees: string;
      bengaliSarees: string;
      kurtis: string;
      adJewellery: string;
      goldPlatedJewellery: string;
      oxidizedJewellery: string;
    };
  };
  bottomCta: {
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    whatsappAria: string;
    visitBtn: string;
    enquiryFormBtn: string;
  };
  showroomInfo?: {
    eyebrow: string;
    heading: string;
    body: string;
    note: string;
  };
  faqs?: {
    eyebrow: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
}

export interface TranslatedContactUsPage {
  hero: {
    badge: string;
    h1Prefix: string;
    h1Suffix: string;
    subtitle: string;
  };
  whatsappCard: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    buttonLabel: string;
    buttonAria: string;
    numberPrefix: string;
  };
  form: {
    heading: string;
    subtitle: string;
    iframeTitle: string;
    iframeLoading: string;
    successHeadingPrefix: string;
    successHeadingSuffix: string;
    successBody: string;
    sendAnotherBtn: string;
    errorHeading: string;
    errorBody: string;
    errorWhatsAppBtn: string;
    errorWhatsAppAria: string;
    errorEmailPrefix: string;
    labels: {
      fullName: string;
      phoneWhatsapp: string;
      email: string;
      optionalTag: string;
      subject: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      phoneWhatsapp: string;
      email: string;
      message: string;
    };
    subjects: {
      value: string;
      label: string;
    }[];
    validation: {
      fullNameRequired: string;
      fullNameMinLength: string;
      fullNameInvalidChars: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      messageRequired: string;
      messageMinLength: string;
    };
    submitBtn: string;
    submittingBtn: string;
    submittingStatus: string;
    privacyNote: string;
  };
  directChannels: {
    heading: string;
    whatsappTitle: string;
    whatsappAriaPrefix: string;
    telephoneTitle: string;
    telephoneAriaPrefix: string;
    emailTitle: string;
    followHeading: string;
  };
  locationCard: {
    heading: string;
    englishAddressLabel: string;
    copyAddressBtn: string;
    copiedAddressBtn: string;
    visitPageLink: string;
    directionsBtn: string;
  };
}

export interface TranslatedOurInspirationPage {
  hero: {
    badge: string;
    h1: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
  };
  thakurSection: {
    imageAlt: string;
    captionName: string;
    captionSubtitle: string;
    eyebrow: string;
    heading: string;
    paragraph1Prefix: string;
    paragraph1BodyA: string;
    kutirTerm: string;
    paragraph1BodyB: string;
    shilpaTerm: string;
    paragraph1BodyC: string;
    paragraph2Prefix: string;
    paragraph2Suffix: string;
  };
  acharyadevSection: {
    eyebrow: string;
    heading: string;
    paragraph1Prefix: string;
    paragraph1Suffix: string;
    verbatimQuote: string;
    quoteAttributionNote?: string;
    paragraph2Prefix: string;
    paragraph2Suffix: string;
    paragraph3Prefix: string;
    paragraph3Suffix: string;
    paragraph4Prefix: string;
    paragraph4Suffix: string;
    imageAlt: string;
    captionName: string;
    captionSubtitle: string;
  };
  founderSection: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    name: string;
    designationPrefix: string;
    designationSuffix: string;
    bioParagraphs: [string, string, string];
    whatsappBtn: string;
    whatsappAria: string;
    imageAlt: string;
  };
  bottomCta: {
    headingPrefix: string;
    headingSuffix: string;
    subtitle: string;
    exploreBtn: string;
    visitBtn: string;
  };
}

export interface TranslatedNotFoundPage {
  badge: string;
  heading: string;
  bodyPrefix: string;
  bodySuffix: string;
  exploreBtn: string;
  homeBtn: string;
  whatsappBtn: string;
  whatsappAria: string;
}

export type TranslatedCategoryKey = Extract<
  CategoryLandingId,
  | 'traditional-indian-sarees'
  | 'bengali-sarees'
  | 'kurtis'
  | 'cotton-kurtis'
  | 'american-diamond-jewellery'
  | 'gold-plated-jewellery'
  | 'oxidized-jewellery'
>;

export interface TranslatedWeddingGuestSareesPage {
  videoTopicName: string;
  hero: {
    eyebrow: string;
    h1: string;
    intro: string;
    primaryCtaLabel: string;
    primaryCtaAriaLabel: string;
    secondaryCtaLabel: string;
    heroImageAlt: string;
    curatedByLine: string;
    visitStoreLink: string;
  };
  functions: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: Record<
      'haldi' | 'mehendi' | 'sangeet' | 'wedding_ceremony' | 'reception',
      {
        tag: string;
        title: string;
        subtitle: string;
        guidance: string;
        ctaLabel: string;
        ctaAriaLabel: string;
        imageAlt?: string;
        editorialBadge?: string;
      }
    >;
  };
  buyingGuide: {
    eyebrow: string;
    heading: string;
    intro: string;
    factors: {
      numberLabel: string;
      title: string;
      description: string;
    }[];
  };
  adJewellery: {
    eyebrow: string;
    heading: string;
    intro: string;
    clarificationNote: string;
    tips: { title: string; description: string }[];
    ctaLabel: string;
    ctaAriaLabel: string;
    exploreAdLinkLabel: string;
    fallbackBadge: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
  };
  budgetCard: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaAriaLabel: string;
  };
  crossLinks: {
    eyebrow: string;
    heading: string;
    items: {
      title: string;
      description: string;
      ctaLabel: string;
      href: string;
    }[];
  };
  localVisit: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    intro: string;
    addressLabel: string;
    timingsLabel: string;
    openingHours: string;
    appointmentCategoryName: string;
    visitPageBtn: string;
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: { question: string; answer: string }[];
    moreHelpLabel: string;
    moreHelpAriaLabel: string;
  };
}

export interface TranslatedFestiveSareesPage {
  videoTopicName: string;
  hero: {
    eyebrow: string;
    h1: string;
    intro: string;
    primaryCtaLabel: string;
    primaryCtaAriaLabel: string;
    secondaryCtaLabel: string;
    heroImageAlt: string;
    curatedByLine: string;
    visitStoreLink: string;
  };
  anchorNav: {
    eyebrow: string;
    heading: string;
    helperText: string;
    shortLabels: Record<FestivalId, string>;
  };
  festivals: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    guidanceSummaryLabel: string;
    bestMatchLabel: string;
    items: Record<
      FestivalId,
      {
        tag: string;
        title: string;
        subtitle: string;
        intro: string;
        fabricsAndDrapes: string;
        colourAndStyling: string;
        bestMatch: string;
        ctaLabel: string;
        ctaAriaLabel: string;
        secondaryLinkLabel?: string;
        imageAlt?: string;
        editorialBadge?: string;
      }
    >;
  };
  adJewellery: {
    eyebrow: string;
    heading: string;
    intro: string;
    clarificationNote: string;
    tips: { title: string; description: string }[];
    ctaLabel: string;
    ctaAriaLabel: string;
    exploreAdLinkLabel: string;
    fallbackBadge: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
  };
  budgetCard: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaAriaLabel: string;
  };
  updatesBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    permissionNote: string;
    ctaLabel: string;
    ctaAriaLabel: string;
  };
  crossLinks: {
    eyebrow: string;
    heading: string;
    items: {
      title: string;
      description: string;
      ctaLabel: string;
      href: string;
    }[];
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: { question: string; answer: string }[];
    moreHelpLabel: string;
    moreHelpAriaLabel: string;
  };
  localVisit: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    intro: string;
    addressLabel: string;
    timingsLabel: string;
    openingHours: string;
    appointmentCategoryName: string;
    visitPageBtn: string;
  };
}

export interface TranslatedSareeJewelleryGuidePage {
  videoTopicName: string;
  hero: {
    eyebrow: string;
    h1: string;
    intro: string;
    primaryCtaLabel: string;
    primaryCtaAriaLabel: string;
    secondaryCtaLabel: string;
    shareOutfitJumpLabel: string;
    heroImageAlt: string;
    curatedByLine: string;
    visitStoreLink: string;
  };
  anchorNav: {
    eyebrow: string;
    heading: string;
    helperText: string;
    shortLabels: Record<StylingGuideAnchorId, string>;
  };
  shareOutfit: {
    eyebrow: string;
    heading: string;
    description: string;
    garmentOnlyNote: string;
    howItWorksLabel: string;
    steps: string[];
    ctaLabel: string;
    ctaAriaLabel: string;
    attachmentNote: string;
  };
  fabricMatching: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    jewelleryPairingLabel: string;
    cautionLabel: string;
    items: Record<
      SareeFabricId,
      {
        tag: string;
        title: string;
        guidance: string;
        adPairing: string;
        cautionNote: string;
        ctaLabel: string;
      }
    >;
  };
  colourMatching: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    selectorLabel: string;
    allCombinationsDetailsLabel: string;
    fields: {
      toneLabel: string;
      earringsLabel: string;
      necklaceLabel: string;
      occasionLabel: string;
      minimalLabel: string;
    };
    ctaLabel: string;
    ctaAriaLabelTemplate: string;
    items: Record<
      SareeColourId,
      {
        name: string;
        swatchDescription: string;
        bestTone: string;
        earrings: string;
        necklace: string;
        occasionNote: string;
        minimalAdvice: string;
      }
    >;
  };
  necklineGuide: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    flexibilityNote: string;
    ctaLabel: string;
    ctaAriaLabel: string;
    items: Record<
      BlouseNecklineId,
      {
        title: string;
        suggestion: string;
        balanceTip: string;
      }
    >;
  };
  kurtiJewellery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaLabel: string;
    ctaAriaLabel: string;
    links: {
      kurtis: string;
      cottonKurtis: string;
      adJewellery: string;
      goldPlatedJewellery?: string;
      oxidizedJewellery?: string;
    };
    items: Record<
      KurtiStyleId,
      {
        title: string;
        recommendation: string;
        accessoryTip: string;
      }
    >;
  };
  adJewellery: {
    eyebrow: string;
    heading: string;
    intro: string;
    clarificationNote: string;
    budgetNote: string;
    primaryCtaLabel: string;
    primaryCtaAriaLabel: string;
    budgetCtaLabel: string;
    budgetCtaAriaLabel: string;
    exploreAdLinkLabel: string;
    exploreGoldPlatedLinkLabel?: string;
    exploreOxidizedLinkLabel?: string;
    trioEyebrow?: string;
    trioHeading?: string;
    trioSubtitle?: string;
    fallbackBadge: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
  };
  finishComparison?: {
    eyebrow: string;
    heading: string;
    intro: string;
    clarificationNote: string;
    fields: {
      appearanceLabel: string;
      outfitLabel: string;
      occasionLabel: string;
      stylingLabel: string;
      careLabel: string;
    };
    items: {
      id: 'ad' | 'gold-plated' | 'oxidized';
      name: string;
      appearance: string;
      outfitPairing: string;
      occasionSuitability: string;
      stylingPreference: string;
      careConsiderations: string;
      href: string;
      ctaLabel: string;
    }[];
  };
  videosFallback: {
    eyebrow: string;
    heading: string;
    description: string;
    styleWithSutapaBtn: string;
    youtubeBtn: string;
    whatsappBtn: string;
    whatsappAriaLabel: string;
  };
  crossLinks: {
    eyebrow: string;
    heading: string;
    items: {
      title: string;
      description: string;
      ctaLabel: string;
      href: string;
    }[];
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: { question: string; answer: string }[];
    moreHelpLabel: string;
    moreHelpAriaLabel: string;
  };
  localVisit: {
    eyebrow: string;
    headingPrefix: string;
    headingSuffix: string;
    intro: string;
    addressLabel: string;
    timingsLabel: string;
    openingHours: string;
    appointmentCategoryName: string;
    visitPageBtn: string;
  };
}

export interface TranslatedShippingInfo {
  heading: string;
  subheading: string;
  delhiNcrLabel: string;
  delhiNcrText: string;
  restOfIndiaLabel: string;
  restOfIndiaText: string;
  discountNote: string;
  paymentNote: string;
  dispatchNote: string;
  internationalNote: string;
  primaryCta: string;
  internationalCta: string;
  guideLink: string;
}

export interface TranslatedWinterSaleNotice {
  heading: string;
  headingSuffix: string;
  offerLine: string;
  validityLine: string;
  contactLine: string;
  shippingNote: string;
  ctaLabel: string;
}

export interface TranslatedPrivacyPolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TranslatedPrivacyPolicyPage {
  eyebrow: string;
  h1: string;
  intro: string;
  sections: TranslatedPrivacyPolicySection[];
  manageConsentBtn: string;
  contactHeading: string;
  contactBody: string;
  contactPageCta: string;
}

export interface TranslatedDelhiNcrGuidePage {
  eyebrow: string;
  h1: string;
  subtitle: string;
  digitalShowroom: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    primaryCta: string;
    visitCta: string;
  };
  collections: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: Array<{
      href: string;
      label: string;
      description: string;
    }>;
  };
  visitBoutique: {
    eyebrow: string;
    heading: string;
    body: string;
    catchmentNote: string;
    addressLabel: string;
    hoursLabel: string;
    hoursDays: string;
    hoursMorning: string;
    hoursEvening: string;
    closedNote: string;
    directionsBtn: string;
    visitPageBtn: string;
    whatsappBtn: string;
  };
  remoteMarkets: {
    eyebrow: string;
    heading: string;
    intro: string;
    disclaimer: string;
    groups: Array<{
      title: string;
      description: string;
    }>;
    whatsappBtn: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    note: string;
  };
  shippingSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  styling: {
    eyebrow: string;
    heading: string;
    body: string;
    links: Array<{
      href: string;
      label: string;
      description: string;
    }>;
    whatsappBtn: string;
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappBtn: string;
    visitBtn: string;
    contactBtn: string;
  };
}

export interface TranslationDictionary {
  lang: 'en' | 'hi' | 'bn';
  brand: TranslatedBrandTerms;
  chrome: TranslatedChrome;
  home: TranslatedHomePage;
  collections: TranslatedCollectionsPage;
  categoryTemplateChrome: TranslatedCategoryTemplateChrome;
  categories: Record<TranslatedCategoryKey, TranslatedCategoryPageData>;
  weddingGuestSarees: TranslatedWeddingGuestSareesPage;
  festiveSarees: TranslatedFestiveSareesPage;
  sareeJewelleryGuide: TranslatedSareeJewelleryGuidePage;
  visitUs: TranslatedVisitUsPage;
  delhiNcrGuide: TranslatedDelhiNcrGuidePage;
  styleWithSutapa: TranslatedStyleWithSutapaPage;
  uniqueCollection: TranslatedUniqueCollectionPage;
  contactUs: TranslatedContactUsPage;
  ourInspiration: TranslatedOurInspirationPage;
  notFound: TranslatedNotFoundPage;
  shippingInfo: TranslatedShippingInfo;
  winterSaleNotice: TranslatedWinterSaleNotice;
  privacyPolicyPage: TranslatedPrivacyPolicyPage;
}
