import { siteConfig } from '../config';
import { TranslationDictionary } from './types';

export const enTranslations: TranslationDictionary = {
  lang: 'en',
  brand: {
    brandDisplay: 'SUJOG',
    boutiqueDisplay: 'SUJOG Boutique',
    founderName: 'Sutapa Sanyal',
    founderRole: 'Founder & Curator',
    bengaliTagline: siteConfig.bengaliTagline,
    englishTagline: siteConfig.englishTagline,
    englishNoteTag: 'English',
  },
  chrome: {
    skipToMainContent: 'Skip to main content',
    navbar: {
      descriptor: 'Boutique • Sarees | Kurtis | Jewellery',
      primaryNavAriaLabel: 'Primary navigation',
      links: {
        home: 'Home',
        collections: 'Our Collection',
        styleWithSutapa: 'Style with Sutapa',
        inspiration: 'Inspiration',
        contactUs: 'Contact Us',
        visitBoutique: 'Visit Boutique',
      },
      mobileMenu: 'Menu',
      mobileClose: 'Close',
      drawerSubtitle: 'Navigation & Collections',
      drawerExploreTitle: 'Explore SUJOG',
      drawerDescriptions: {
        home: 'Curated sarees, kurtis & highlights',
        collections: 'Sarees, kurtis, festive & jewellery',
        styleWithSutapa: 'Video lookbook & styling guidance',
        inspiration: 'Guiding light & spiritual blessings',
        contactUs: 'Enquiry form & direct contacts',
        visitBoutique: 'Store address, directions & map',
      },
      drawerCategoriesTitle: 'Explore Collections',
      allCollectionsLabel: 'All Collections',
      collectionsMenuToggleAria: 'Toggle Our Collection menu',
      drawerCategoryLinks: {
        traditionalSarees: 'Traditional Indian Sarees',
        bengaliSarees: 'Bengali Sarees',
        weddingGuestSarees: 'Wedding Guest Sarees',
        festiveSarees: 'Festive Sarees & Outfits',
        sareeJewelleryGuide: 'Jewellery Matching Guide',
        kurtis: "Women's Kurtis",
        cottonKurtis: 'Cotton Kurtis',
        adJewellery: 'Trendy AD Jewellery',
        goldPlatedJewellery: 'Gold-Plated Jewellery',
        oxidizedJewellery: 'Oxidized Jewellery',
        festiveWear: 'Festive Wear',
        matchingOrnaments: 'Matching Ornaments',
        uniqueCollection: 'New Arrivals & Unique Collection',
        newArrivals: 'New Arrivals',
      },
      quickAssistance: 'Quick Store Assistance',
      callPrefix: 'Call:',
      whatsappPrefix: 'WhatsApp:',
      openingHours: siteConfig.openingHours,
    },
    languageSelector: {
      ariaLabel: 'Choose language',
      englishOnlyHint: 'This page is currently in English',
      switchToAria: {
        en: 'Switch language to English',
        hi: 'Switch language to Hindi (हिन्दी)',
        bn: 'Switch language to Bengali (বাংলা)',
      },
      homeFallbackTitle: {
        hi: 'Hindi home (this page is available in English)',
        bn: 'Bengali home (this page is available in English)',
      },
    },
    footer: {
      addressTitle: 'Boutique Address',
      hoursLabel: 'Hours:',
      openingHoursText: siteConfig.openingHours,
      quickLinksTitle: 'Quick Links',
      links: {
        home: 'Home',
        collections: 'Our Collection',
        traditionalSarees: 'Traditional Indian Sarees',
        bengaliSarees: 'Bengali Sarees',
        weddingGuestSarees: 'Wedding Guest Sarees',
        festiveSarees: 'Festive Sarees & Outfits',
        sareeJewelleryGuide: 'Jewellery Matching Guide',
        kurtis: "Women's Kurtis",
        cottonKurtis: 'Cotton Kurtis',
        adJewellery: 'Trendy AD Jewellery',
        goldPlatedJewellery: 'Gold-Plated Jewellery',
        oxidizedJewellery: 'Oxidized Jewellery',
        styleWithSutapa: 'Style with Sutapa',
        uniqueCollection: 'New Arrivals & Unique Collection',
        newArrivals: 'New Arrivals',
        inspiration: 'Inspiration',
        visitUs: 'Visit Us',
        delhiNcrGuide: 'Delhi-NCR Shopping & Delivery',
        contactUs: 'Contact Us',
        privacyPolicy: 'Privacy Policy',
        privacySettings: 'Privacy Settings',
      },
      getInTouchTitle: 'Get in Touch',
      whatsappPrefix: 'WhatsApp:',
      phonePrefix: 'Phone:',
      googleReviewLink: 'Share Experience on Google',
      copyrightSuffix: 'All rights reserved.',
      locationLine: `${siteConfig.address.colony}, ${siteConfig.address.locality}, ${siteConfig.address.city}`,
      shippingSummary:
        'Pan-India delivery · Free shipping: Delhi-NCR ₹1,000+ & Rest of India ₹5,000+ (after applicable discounts) · UPI only for online payments · COD not available · International enquiries welcome.',
    },
    mobileActionBar: {
      ariaLabel: 'Quick boutique contact actions',
      whatsapp: 'WhatsApp',
      whatsappAria: 'Chat with Sutapa on WhatsApp',
      call: 'Call',
      callAria: `Call SUJOG Boutique at ${siteConfig.phone}`,
      directions: 'Directions',
      directionsAria: 'Get directions to SUJOG Boutique on Google Maps',
    },
    floatingWhatsApp: {
      label: 'Chat with Sutapa',
      ariaLabel: 'Chat with Sutapa on WhatsApp',
    },
    whatsappChannel: {
      followPrefix: 'Follow',
      followSuffix: 'on WhatsApp',
      ariaLabel: 'Follow SUJOG on WhatsApp Channel for updates',
      shortLabel: 'WhatsApp Channel',
      helperNote:
        'Broadcast channel for new arrivals & styling updates — separate from direct chat enquiries on +91 85888 64841.',
    },
    consentBanner: {
      ariaLabel: 'Analytics consent notice',
      mobileHeading: 'Analytics Preference',
      descriptionPrefix: 'We use optional analytics to understand how visitors explore',
      descriptionSuffix: 'and improve your shopping experience.',
      accept: 'Accept Analytics',
      decline: 'Decline',
      privacyPolicy: 'Privacy Policy',
    },
    privacyModal: {
      title: 'Privacy Notice & Settings',
      closeAria: 'Close privacy modal',
      introPrefix: 'At',
      introSuffix: ', we value your privacy and trust.',
      introDetails:
        'When you reach out to us via our contact form, phone, or WhatsApp, we collect only the personal information you explicitly provide (such as your name, phone number, email address, and inquiry message).',
      useHeading: 'How We Use Your Information',
      useBullets: [
        'To answer product inquiries, check current availability, or assist with boutique visits.',
        'To contact you regarding your requested saree, kurti, or fashion jewellery preferences.',
        'We never sell or rent your personal data. Essential service providers (such as Netlify hosting, Cloudinary media delivery, and FormSubmit.co for contact form forwarding) process limited technical data only as needed to operate this website and deliver your enquiry.',
        'We do not send unsolicited marketing spam or collect payment card details.',
      ],
      analyticsHeading: 'Optional Website Analytics',
      analyticsBodyPrefix:
        'We use optional Google Analytics 4 only on our live site and only if you choose',
      analyticsAcceptLabel: 'Accept Analytics',
      analyticsBodySuffix:
        '. When enabled, it helps us understand which pages, categories, and boutique contact actions (such as WhatsApp, telephone, or directions) visitors find helpful.',
      analyticsBullets: [
        'Analytics remains inactive until you give consent.',
        'Advertising personalisation and Google Signals are disabled.',
        'Contact form fields, WhatsApp message text, phone numbers, and emails are never sent to analytics.',
        'You can accept, decline, or withdraw consent anytime from Privacy Settings in the footer.',
      ],
      currentPrefLabel: 'Current Preference:',
      statusAccepted: 'Optional analytics accepted',
      statusDeclined: 'Optional analytics declined',
      statusUnset: 'Not set yet',
      acceptBtn: 'Accept Analytics',
      withdrawBtn: 'Withdraw & Decline',
      declineBtn: 'Decline',
      inactiveNote: 'Optional analytics is currently inactive in this environment.',
      youtubeHeading: 'YouTube Embedded Media & Thumbnails',
      youtubeIntroPrefix: 'The',
      youtubeIntroMiddle: 'Style with Sutapa',
      youtubeIntroSuffix:
        'and Unique Collection video galleries retrieve public YouTube video listings via our server and initially load only static thumbnail previews from YouTube media servers (i.ytimg.com), without loading YouTube\'s interactive video player scripts on page open.',
      youtubeBullets: [
        'YouTube\'s embedded player loads only when you intentionally select a video to play.',
        'Embedded playback uses YouTube\'s privacy-enhanced mode (youtube-nocookie.com), which limits pre-playback tracking compared to standard embeds, though it does not prevent all third-party connection or data processing by Google/YouTube once playback is requested.',
        'Choosing to watch videos is independent of our optional website analytics consent preference.',
      ],
      footerNotePrefix:
        'If you wish to update or remove your contact history from our store records, simply reach out to us directly at',
      footerNoteMiddle:
        'or visit our store in Bengali Colony, Mahavir Enclave Part-1, New Delhi.',
      footerNoteSuffix: '',
      understandClose: 'Understand & Close',
    },
    appointment: {
      eyebrow: 'Personal Boutique Visit',
      headingSuffix: 'Boutique',
      compactHours: `${siteConfig.hours.days} · ${siteConfig.hours.sessionsAnd} · ${siteConfig.hours.closedNote}`,
      compactNote: `${siteConfig.hours.days} · ${siteConfig.hours.sessionsAnd} · ${siteConfig.hours.closedNote}. Appointments are optional and arranged directly with Sutapa on WhatsApp.`,
      cardNote:
        'Appointments are optional — request a preferred time with Sutapa on WhatsApp or visit during boutique hours.',
      defaultLabel: 'Request a Boutique Appointment',
      planVisitLabel: 'Plan Your Visit',
      requestVisitLabel: 'Plan Your Visit to',
    },
    googleReview: {
      eyebrow: 'Customer Feedback',
      headingPrefix: 'Visited',
      headingSuffix: 'Boutique?',
      bodyPrefix:
        'We would love to hear about your experience. Your feedback helps us improve and helps others discover',
      ctaLabel: 'Share Your Experience on Google',
    },
    showroomGallery: {
      eyebrow: 'Visual Showroom Showcase',
      headingTemplate: 'Curated {categoryName} Lookbook',
      intro:
        'These showroom photographs showcase our signature aesthetic. Because boutique colours and pieces refresh continually, tap below on any style to check current availability, prices and close-up videos with Sutapa.',
      prevAria: 'Previous showroom photograph',
      nextAria: 'Next showroom photograph',
      curatedBadge: 'Curated Boutique Showcase',
      fallbackTitle: 'Request Real Boutique Photographs on WhatsApp',
      fallbackCopyTemplate:
        'Authentic {categoryName} photographs refresh regularly in our boutique. Message Sutapa on WhatsApp to receive real close-up photos, short videos and current pricing.',
      fallbackCtaTemplate: 'Get Latest {categoryName} Photos',
      viewLarger: 'View Larger',
      viewShort: 'View',
      singleHighlightEyebrow: 'Digital Showroom Highlight',
      singleHighlightHelp:
        'Looking for current colourways, sizes or fresh rack arrivals in this style? Send this showcase photo directly to Sutapa on WhatsApp.',
      enquireDesignBtn: 'Enquire About This Design',
      enquireCardBtn: 'Enquire on WhatsApp',
      exploreMoreSareesBtn: 'Explore More Sarees',
      exploreMoreKurtisBtn: 'Explore More Kurtis',
      showingCountTemplate: 'Showing {shown} of {total} designs',
      occasionLabel: 'Styling & Occasion',
      pairingLabel: 'Recommended Pairing',
      digitalShowroomNote:
        'This curated digital showroom highlights SUJOG’s evolving saree range. Contact Sutapa on WhatsApp for current availability, prices and similar designs.',
      kurtiDigitalShowroomNote:
        'This curated digital showroom highlights SUJOG’s evolving kurti range. Contact Sutapa on WhatsApp for current availability, sizes, prices and similar designs.',
      jewelleryDigitalShowroomNote:
        'This curated digital showroom highlights SUJOG’s evolving fashion jewellery range. Contact Sutapa on WhatsApp for availability, actual product photographs, prices and similar designs.',
      enquireSimilarBtn: 'Enquire About Similar Designs',
      conceptBadge: 'Concept',
      conceptDisclaimerTitle: 'Illustrative Design Concepts — Not Confirmed Stock',
      conceptDisclaimerBody:
        'The designs in this section (SJ-ADJ-020 to SJ-ADJ-031) are illustrative design concepts for styling inspiration only and are not confirmed available boutique inventory. Tap "Enquire About Similar Designs" on any look to ask Sutapa for actual product photographs and prices of similar jewellery.',
      adSections: {
        'necklace-sets': {
          title: 'Necklace & Earring Sets',
          subtitle:
            'Source-based American Diamond fashion necklace sets paired with matching earrings, including model views for festive sarees and receptions.',
          countTemplate: '{cards} sets · {assets} photos',
        },
        'statement-earrings': {
          title: 'Statement & Drop Earrings',
          subtitle:
            'Source-based elongated drops and tiered chandelier fashion earrings styled to elevate silk sarees, receptions and celebratory evenings.',
          countTemplate: '{cards} designs',
        },
        everyday: {
          title: 'Everyday Jewellery',
          subtitle:
            'Source-based compact floral and concentric drop earrings curated for effortless comfort with cotton kurtis, office ethnic wear and casual gatherings.',
          countTemplate: '{cards} designs',
        },
        inspiration: {
          title: 'Design & Styling Inspiration',
          subtitle:
            'Illustrative fashion jewellery design concepts curated for colour pairing and styling ideas.',
          countTemplate: '{cards} illustrative concepts',
        },
      },
      photoCountTemplate: '{count} Photos',
      filters: {
        all: 'All Designs',
        kurtis: 'Kurtis',
        kurtiPantSets: 'Kurti and Pant Sets',
        threePieceSets: '3-Piece Sets',
      },
      viewLabels: {
        model: 'Model View',
        detail: 'Detail View',
        flatLay: 'Flat Lay',
        set: 'Set View',
        pair: 'Pair View',
        lifestyle: 'Lifestyle',
        drape: 'Drape View',
      },
      featuredJamdani: {
        eyebrow: 'Featured Capsule',
        title: 'Jamdani Floral 3-Piece Collection',
        subtitle:
          'Coordinated Peach, Mint and Mustard Jamdani floral 3-piece sets (SJ-KUR-001, SJ-KUR-002 & SJ-KUR-003)—designed for airy comfort and refined daytime celebrations.',
        ctaLabel: 'Explore 3-Piece Sets',
        imageAlt:
          'Featured Jamdani Floral 3-Piece Collection showing Peach, Mint and Mustard sets (SJ-KUR-001, SJ-KUR-002, SJ-KUR-003) at SUJOG Boutique, New Delhi',
      },
      featuredOxidized: {
        eyebrow: 'Collection Overview',
        title: 'Oxidized Jewellery Matching Collection',
        subtitle:
          'Explore an overview of ten coordinated oxidized-finish necklace and earring sets curated for cotton sarees, handloom drapes and everyday kurtis. Enquire on WhatsApp for availability, actual product photographs and prices.',
        ctaLabel: 'View Overview Larger',
        imageAlt:
          'SUJOG Boutique Oxidized Jewellery Matching Collection Overview (SJ-OXJ-000) showcasing coordinated oxidized-finish necklace and earring sets',
      },
      lightboxSubtitle: 'Digital Showroom',
      lightboxCloseAria: 'Close enlarged photograph',
      lightboxNote:
        'Enquire on WhatsApp to confirm currently available colours, options and prices.',
      zoomInLabel: 'Zoom In',
      zoomOutLabel: 'Reset Zoom',
      zoomInAria: 'Zoom in to inspect jewellery details closely',
      zoomOutAria: 'Reset zoomed image view',
      photoCopy: {
        'SJ-SAR-001': {
          title: 'Plum Gold Saree',
          caption:
            'Rich plum drape highlighted with luminous gold accents for a poised, regal silhouette.',
          occasion: 'Evening celebrations, receptions & festive dinners.',
          alt: 'Plum Gold Saree (SJ-SAR-001) with rich plum body and gold border accents at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-002': {
          title: 'Kota Ivory Saree',
          caption:
            'Airy ivory Kota-style saree with refined translucent drape and understated border detailing.',
          occasion: 'Daytime gatherings, summer pujas & office elegance.',
          alt: 'Kota Ivory Saree (SJ-SAR-002) with lightweight ivory drape at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-003': {
          title: 'KTR Cotton Floral Saree',
          caption:
            'Soft cotton drape patterned with delicate floral motifs for effortless everyday grace.',
          occasion: 'Casual outings, brunch meetups & warm-weather wear.',
          alt: 'KTR Cotton Floral Saree (SJ-SAR-003) featuring floral motifs at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-004': {
          title: 'Dhakai Pink Saree',
          caption:
            'Charming pink Dhakai-style saree featuring fine motif placement and a soft, graceful fall.',
          occasion: 'Family functions, daytime pujas & festive lunches.',
          alt: 'Dhakai Pink Saree (SJ-SAR-004) in soft pink with classic motifs at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-005': {
          title: 'Khadi Mirror Ivory Saree',
          caption:
            'Ivory Khadi-style textured drape accented with subtle mirror-work shimmer along the design.',
          occasion: 'Cultural events, day ceremonies & contemporary festive styling.',
          alt: 'Khadi Mirror Ivory Saree (SJ-SAR-005) with textured ivory finish and mirror accents at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-006': {
          title: 'Cotton Silk Gadwal Magenta Saree',
          caption:
            'Vibrant magenta cotton-silk Gadwal-style saree balancing crisp structure with celebratory sheen.',
          occasion: 'Wedding ceremonies, festive rituals & evening hosting.',
          alt: 'Cotton Silk Gadwal Magenta Saree (SJ-SAR-006) in bright magenta tone at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-007': {
          title: 'Tasar Beige Saree',
          caption:
            'Neutral beige Tasar-style saree with natural-looking lustre and refined minimal appeal.',
          occasion: 'Formal events, daytime receptions & understated festive wear.',
          alt: 'Tasar Beige Saree (SJ-SAR-007) in classic neutral beige shade at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-008': {
          title: 'Red Gold Fan Motif Saree',
          caption:
            'Striking red saree decorated with intricate gold fan motifs for timeless celebratory charm.',
          occasion: 'Festivals, Durga Puja evenings & traditional family occasions.',
          alt: 'Red Gold Fan Motif Saree (SJ-SAR-008) with gold fan pattern on red at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-009': {
          title: 'Red Squares Saree',
          caption:
            'Bold red saree featuring geometric square patterning that pairs crisp structure with classic colour.',
          occasion: 'Cultural gatherings, puja mornings & smart traditional styling.',
          alt: 'Red Squares Saree (SJ-SAR-009) with red body and geometric square pattern at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-010': {
          title: 'Red Silk-Look Silver Border Saree',
          caption:
            'Deep red silky-finish drape framed by a luminous silver-toned border for crisp evening contrast.',
          occasion: 'Cocktail dinners, festive nights & wedding guest looks.',
          alt: 'Red Silk-Look Silver Border Saree (SJ-SAR-010) with silver border on red at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-011': {
          title: 'Red Jamdani Leaf Saree',
          caption:
            'Classic red Jamdani-style saree patterned with rhythmic leaf motifs for airy traditional appeal.',
          occasion: 'Durga Puja, festive gatherings & cherished family ceremonies.',
          alt: 'Red Jamdani Leaf Saree (SJ-SAR-011) featuring leaf motifs on red at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-012': {
          title: 'Assam Silk Blush Olive Saree',
          caption:
            'Soft blush paired with earthy olive contrast in an Assam Silk-style saree with graceful sheen.',
          occasion: 'Day weddings, receptions & refined festive occasions.',
          alt: 'Assam Silk Blush Olive Saree (SJ-SAR-012) in blush pink and olive green tones at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-013': {
          title: 'Jamdani Cream Magenta Saree',
          caption:
            'Luminous cream Jamdani-style body contrasted with bold magenta borders and festive motifs.',
          occasion: 'Poila Boishakh, daytime rituals & joyful family gatherings.',
          alt: 'Jamdani Cream Magenta Saree (SJ-SAR-013) in cream with magenta border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-014': {
          title: 'Jamdani Yellow Orange Saree',
          caption:
            'Sunlit yellow Jamdani-style saree brightened with warm orange highlights and crisp motif work.',
          occasion: 'Haldi mornings, Basanta Utsav & Saraswati Puja celebrations.',
          alt: 'Jamdani Yellow Orange Saree (SJ-SAR-014) in bright yellow and orange tones at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-015': {
          title: 'Jamdani Grey Navy Saree',
          caption:
            'Modern grey Jamdani-style saree paired with deep navy borders for sleek, versatile elegance.',
          occasion: 'Office festivities, art events & contemporary evening styling.',
          alt: 'Jamdani Grey Navy Saree (SJ-SAR-015) with grey body and navy blue border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-016': {
          title: 'Jamdani Pink Plum Saree',
          caption:
            'Delicate pink Jamdani-style drape framed by rich plum contrast for soft feminine sophistication.',
          occasion: 'Afternoon receptions, anniversaries & festive family get-togethers.',
          alt: 'Jamdani Pink Plum Saree (SJ-SAR-016) in soft pink with plum border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-017': {
          title: 'Jamdani Yellow Magenta Saree',
          caption:
            'Cheerful yellow Jamdani-style saree edged with vivid magenta contrast that lights up daytime wear.',
          occasion: 'Festive mornings, Haldi ceremonies & springtime celebrations.',
          alt: 'Jamdani Yellow Magenta Saree (SJ-SAR-017) in vibrant yellow with magenta border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-018': {
          title: 'Jamdani Ivory Teal Saree',
          caption:
            'Serene ivory Jamdani-style saree accentuated with cool teal borders for crisp timeless poise.',
          occasion: 'Morning pujas, summer lunches & graceful daytime occasions.',
          alt: 'Jamdani Ivory Teal Saree (SJ-SAR-018) with ivory body and teal border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-019': {
          title: 'Jamdani Red Green Saree',
          caption:
            'Iconic red and green Jamdani-style pairing celebrating vibrant festive colour harmony.',
          occasion: 'Navratri, Durga Puja, Teej & auspicious family events.',
          alt: 'Jamdani Red Green Saree (SJ-SAR-019) in traditional red and green contrast at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-020': {
          title: 'Baluchari Green Red Saree',
          caption:
            'Deep green Baluchari-style saree enriched with classic red border and ornamental pallu detailing.',
          occasion: 'Traditional ceremonies, Durga Puja nights & wedding celebrations.',
          alt: 'Baluchari Green Red Saree (SJ-SAR-020) in rich green with red border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-021': {
          title: 'Banarasi Linen Mustard Red Saree',
          caption:
            'Warm mustard Banarasi Linen-style saree contrasted with bold red borders and golden sheen.',
          occasion: 'Festive evenings, wedding functions & celebratory brunches.',
          alt: 'Banarasi Linen Mustard Red Saree (SJ-SAR-021) in mustard yellow with red border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-022': {
          title: 'Banarasi Linen Pink Green Saree',
          caption:
            'Bright pink Banarasi Linen-style drape framed with emerald green contrast for joyful festive flair.',
          occasion: 'Wedding guests, family receptions & vibrant seasonal festivities.',
          alt: 'Banarasi Linen Pink Green Saree (SJ-SAR-022) in pink with green contrast border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-023': {
          title: 'Banarasi Linen Mint Navy Saree',
          caption:
            'Fresh mint Banarasi Linen-style saree balanced with deep navy border accents and subtle shimmer.',
          occasion: 'Day-to-evening receptions, festive dinners & elegant parties.',
          alt: 'Banarasi Linen Mint Navy Saree (SJ-SAR-023) in soft mint green with navy border at SUJOG Boutique, New Delhi',
        },
        'SJ-SAR-024': {
          title: 'Banarasi Linen Sky Blue Red Saree',
          caption:
            'Airy sky-blue Banarasi Linen-style drape paired with crisp red contrast for lively modern charm.',
          occasion: 'Festive daywear, cultural gatherings & celebratory family events.',
          alt: 'Banarasi Linen Sky Blue Red Saree (SJ-SAR-024) in sky blue with red border at SUJOG Boutique, New Delhi',
        },
        'SJ-TNT-001': {
          title: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree',
          caption:
            'A traditional Dhonekhali Taant saree featuring handcrafted fabric painting from Shantiniketan, with red paisley motifs and an ivory colour palette.',
          occasion: 'Cultural celebrations, pujas, daytime festivities & heritage gifting.',
          alt: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique',
          additionalAlts: [
            'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) flat-lay view showing full ivory body, red border and paisley pallu artwork',
            'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) craftsmanship close-up of hand-painted red paisley motifs from Shantiniketan',
            'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) lifestyle drape view showing elegant traditional styling',
          ],
        },
        'design-saree-01': {
          title: 'Handpicked Borders & Heritage Weaves',
          caption: 'Curated cotton, Tant and bordered festive drapes.',
          alt: 'Handwoven traditional Indian sarees and bordered weaves arranged on the counter at SUJOG Boutique, New Delhi',
        },
        'design-saree-02': {
          title: 'Festive & Wedding Silk Drapes',
          caption: 'Selected silk textures and classic celebratory tones.',
          alt: 'Festive silk and occasion traditional Indian sarees curated at SUJOG Boutique in Mahavir Enclave',
        },
        'design-saree-03': {
          title: 'Curated in-Boutique by Sutapa',
          caption: 'Share your occasion on WhatsApp for currently available sarees.',
          alt: 'Sutapa Sanyal presenting handpicked traditional Indian sarees inside SUJOG Boutique in Mahavir Enclave, Delhi',
        },
        'SJ-KUR-001': {
          title: 'Peach Jamdani Floral 3-Piece Set',
          caption:
            'Soft peach Jamdani floral 3-piece set offering an airy, coordinated festive silhouette.',
          occasion: 'Daytime festivities, family lunches & spring gatherings.',
          alt: 'Peach Jamdani Floral 3-Piece Set (SJ-KUR-001) modelled at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-002': {
          title: 'Mint Jamdani Floral 3-Piece Set',
          caption:
            'Refreshing mint green Jamdani floral 3-piece set with coordinated styling for graceful ease.',
          occasion: 'Brunches, summer celebrations & casual festive hosting.',
          alt: 'Mint Jamdani Floral 3-Piece Set (SJ-KUR-002) modelled at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-003': {
          title: 'Mustard Jamdani Floral 3-Piece Set',
          caption:
            'Warm mustard Jamdani floral 3-piece set bringing sunlit charm to festive daytime dressing.',
          occasion: 'Haldi ceremonies, Basanta Utsav & daytime pujas.',
          alt: 'Mustard Jamdani Floral 3-Piece Set (SJ-KUR-003) modelled at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Close-up floral detail of Mustard Jamdani Floral 3-Piece Set (SJ-KUR-003) at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-KUR-004': {
          title: 'Indigo Printed Cotton Kurti and Pant Set',
          caption:
            'Classic indigo-printed pure cotton kurti and matching pant set built for breathable all-day comfort.',
          occasion: 'Office wear, travel days & relaxed everyday outings.',
          alt: 'Indigo Printed Cotton Kurti and Pant Set (SJ-KUR-004) in pure cotton at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-005': {
          title: 'Cream and Pink Embroidered 3-Piece Set',
          caption:
            'Delicate cream and pink floral-embroidered 3-piece set blending soft hues with neat festive detailing.',
          occasion: 'Intimate ceremonies, anniversaries & festive family dinners.',
          alt: 'Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) modelled at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Embroidery close-up of Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) at SUJOG Boutique, New Delhi',
            'Flat lay view of Cream and Pink Embroidered 3-Piece Set (SJ-KUR-005) at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-KUR-006': {
          title: 'Navy Blue Cotton Gamchha Check Kurti',
          caption:
            'Deep navy pure cotton kurti styled with timeless Gamchha check accents for crisp everyday charm.',
          occasion: 'Workwear, college & casual weekend styling.',
          alt: 'Navy Blue Cotton Gamchha Check Kurti (SJ-KUR-006) in pure cotton at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-007': {
          title: 'White and Mustard Block-Printed Cotton Kurti',
          caption:
            'Breezy white and mustard floral block-printed pure cotton kurti offering fresh sunlit simplicity.',
          occasion: 'Daily wear, warm-weather errands & casual lunches.',
          alt: 'White and Mustard Block-Printed Cotton Kurti (SJ-KUR-007) in pure cotton at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-008': {
          title: 'Ivory and Olive Pen Kalamkari Kurti',
          caption:
            'Artistic ivory and olive Pen Kalamkari-style kurti designed for distinctive, understated elegance.',
          occasion: 'Cultural gatherings, office Fridays & smart daytime outings.',
          alt: 'Ivory and Olive Pen Kalamkari Kurti (SJ-KUR-008) modelled at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Flat lay view of Ivory and Olive Pen Kalamkari Kurti (SJ-KUR-008) at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-KUR-009': {
          title: 'Aubergine Cotton V-Neck Kurti and Pant Set',
          caption:
            'Rich aubergine pure cotton floral kurti and pant set featuring a flattering V-neck silhouette.',
          occasion: 'Evening meetups, festive casuals & smart everyday wear.',
          alt: 'Aubergine Cotton V-Neck Kurti and Pant Set (SJ-KUR-009) in pure cotton at SUJOG Boutique, New Delhi',
        },
        'SJ-KUR-010': {
          title: 'Crimson Batik-Style Cotton Kurti and Pant Set',
          caption:
            'Vibrant crimson batik-style printed pure cotton kurti and pant set with effortless coordinated poise.',
          occasion: 'Festive daywear, family visits & lively casual celebrations.',
          alt: 'Crimson Batik-Style Cotton Kurti and Pant Set (SJ-KUR-010) in pure cotton at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-001': {
          title: 'Gold-Tone Leaf Necklace Set',
          caption:
            'Graceful leaf-motif fashion necklace set with matching earrings in a warm gold-tone finish.',
          pairing: 'Traditional sarees, Jamdani weaves and festive silk drapes.',
          occasion: 'Festive celebrations, pujas and traditional family gatherings.',
          alt: 'Gold-Tone Leaf Necklace Set (SJ-ADJ-001) with matching earrings curated at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-002': {
          title: 'Pink Drop Earrings',
          caption:
            'Delicate pink-toned sparkling drop earrings styled to bring soft radiance and easy movement.',
          pairing: 'Pastel sarees, everyday and festive kurtis.',
          occasion: 'Evening gatherings, family dinners and daytime celebrations.',
          alt: 'Pink Drop Earrings (SJ-ADJ-002) fashion jewellery curated at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-003': {
          title: 'Red AD Necklace Set',
          caption:
            'Statement fashion necklace set accented with rich red hues and sparkling detailing for celebratory shine.',
          pairing: 'Red, maroon, ivory and warm gold-toned festive sarees.',
          occasion: 'Wedding celebrations, receptions and grand festive evenings.',
          alt: 'Red AD Necklace Set (SJ-ADJ-003) with coordinated earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Red AD Necklace Set (SJ-ADJ-003) styled with traditional attire at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-ADJ-004': {
          title: 'Green AD Necklace Set',
          caption:
            'Refined fashion necklace set featuring vivid green highlights paired with luminous stone-accented sparkle.',
          pairing: 'Emerald, ivory, blush pink and contrasting festive sarees.',
          occasion: 'Weddings, festive nights and elegant reception styling.',
          alt: 'Green AD Necklace Set (SJ-ADJ-004) with coordinated earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Green AD Necklace Set (SJ-ADJ-004) styled with festive attire at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-ADJ-007': {
          title: 'Champagne Pear-Drop Necklace Set',
          caption:
            'Gold-tone scalloped necklace fringed with warm champagne pear-drop accents and matching floral drop earrings.',
          pairing: 'Beige, ivory, peach, plum and warm silk sarees.',
          occasion: 'Evening receptions, festive dinners and family celebrations.',
          alt: 'Champagne Pear-Drop Necklace Set (SJ-ADJ-007) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-008': {
          title: 'Clear Floral Star Necklace Set',
          caption:
            'Luminous clear-stone AD fashion necklace set featuring floral star clusters and coordinated drop earrings.',
          pairing: 'Pastel sarees, wine or emerald evening drapes and cocktail gowns.',
          occasion: 'Receptions, anniversaries and festive night gatherings.',
          alt: 'Clear Floral Star Necklace Set (SJ-ADJ-008) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-009': {
          title: 'Blush Pink Fringe Necklace Set',
          caption:
            'Graceful fringe-style fashion necklace highlighted with blush-pink stones and coordinated drop earrings.',
          pairing: 'Blush pink, lavender, mint, silver-grey and ivory sarees.',
          occasion: 'Day receptions, engagement gatherings and festive parties.',
          alt: 'Blush Pink Fringe Necklace Set (SJ-ADJ-009) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-010': {
          title: 'Green Square Fringe Necklace Set',
          caption:
            'Geometric square-cut green fringe necklace set framed with clear sparkling stone accents and matching earrings.',
          pairing: 'Ivory, gold, mustard, pink and emerald silk sarees.',
          occasion: 'Festive evenings, sangeet nights and family functions.',
          alt: 'Green Square Fringe Necklace Set (SJ-ADJ-010) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-011': {
          title: 'Dark Square Fringe Necklace Set',
          caption:
            'Dramatic deep-toned square fringe AD fashion necklace set finished with shimmering borders and coordinated earrings.',
          pairing: 'Charcoal, silver, burgundy, navy and jewel-toned sarees.',
          occasion: 'Evening parties, receptions and celebratory dinners.',
          alt: 'Dark Square Fringe Necklace Set (SJ-ADJ-011) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-012': {
          title: 'Red & Clear Asymmetric Cascade Set',
          caption:
            'Contemporary asymmetric cascade necklace combining vivid red accents with clear sparkling stones and matching earrings.',
          pairing: 'Red-border Bengali sarees, ivory drapes and maroon festive silks.',
          occasion: 'Durga Puja evenings, wedding guest looks and receptions.',
          alt: 'Red and Clear Asymmetric Cascade Set (SJ-ADJ-012) with matching earrings — Trendy AD fashion jewellery at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-013': {
          title: 'Aqua Floral Pear-Drop Earrings',
          caption:
            'Elongated marquise-leaf floral drop earrings crowned with luminous aqua oval studs and pear-drop frames.',
          pairing: 'Aqua, teal, ivory, silver-grey and pastel festive sarees.',
          occasion: 'Evening receptions, sangeet nights and cocktail gatherings.',
          alt: 'Aqua Floral Pear-Drop Earrings (SJ-ADJ-013) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-014': {
          title: 'Green Square Chandelier Earrings',
          caption:
            'Statement tiered chandelier earrings featuring vivid green square accents framed in bright clear sparkle.',
          pairing: 'Emerald, ivory, blush pink, magenta and gold silk sarees.',
          occasion: 'Weddings, festive nights and celebration dinners.',
          alt: 'Green Square Chandelier Earrings (SJ-ADJ-014) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-015': {
          title: 'Tricolour Triple-Pear Earrings',
          caption:
            'Playful yet refined triple-pear drop earrings blending complementary stone tones for versatile festive pairing.',
          pairing: 'Solid silk sarees, Jamdani weaves and festive embroidered kurtis.',
          occasion: 'Cultural events, Durga Puja and vibrant daytime weddings.',
          alt: 'Tricolour Triple-Pear Earrings (SJ-ADJ-015) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-016': {
          title: 'Green Floral Drop Earrings',
          caption:
            'Compact floral drop earrings accented with fresh green highlights for easy, polished day-to-evening wear.',
          pairing: 'Printed cotton kurtis, mint sarees and lightweight handlooms.',
          occasion: 'Office ethnic days, casual lunches and intimate family visits.',
          alt: 'Green Floral Drop Earrings (SJ-ADJ-016) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-017': {
          title: 'Red Floral Drop Earrings',
          caption:
            'Refined red floral drop earrings adding a cheerful pop of sparkle without feeling heavy on the ear.',
          pairing: 'Red-border cotton sarees, cream kurtis and everyday festive wear.',
          occasion: 'Morning pujas, brunches and casual festive meetups.',
          alt: 'Red Floral Drop Earrings (SJ-ADJ-017) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-018': {
          title: 'Champagne Concentric Drop Earrings',
          caption:
            'Warm champagne concentric-halo drop earrings designed for subtle everyday shimmer and versatile pairing.',
          pairing: 'Beige, ivory, peach, mustard and neutral kurtis or sarees.',
          occasion: 'Workwear elegance, dinners and understated celebrations.',
          alt: 'Champagne Concentric Drop Earrings (SJ-ADJ-018) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-019': {
          title: 'Dark Square Chandelier Earrings',
          caption:
            'Bold dark-toned square chandelier earrings offering crisp shimmer and balanced dramatic presence.',
          pairing: 'Black, charcoal, silver, deep plum and monochrome sarees.',
          occasion: 'Cocktail evenings, evening receptions and festive parties.',
          alt: 'Dark Square Chandelier Earrings (SJ-ADJ-019) — Trendy AD fashion earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-ADJ-020': {
          title: 'Blue Halo Studs (Concept)',
          caption:
            'Illustrative concept of deep blue oval halo studs surrounded by crisp clear stone accents.',
          pairing: 'Navy, ivory, silver-grey and crisp cotton-silk sarees.',
          occasion: 'Concept inspiration for workwear, dinners and smart ethnic looks.',
          alt: 'Illustrative design concept: Blue Halo Studs (SJ-ADJ-020) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-021': {
          title: 'Clear Marquise Leaf Earrings (Concept)',
          caption:
            'Illustrative concept of airy clear-stone marquise leaf earrings for delicate botanical sparkle.',
          pairing: 'Pastel georgettes, white chikankari kurtis and organza sarees.',
          occasion: 'Concept inspiration for daytime gatherings and evening parties.',
          alt: 'Illustrative design concept: Clear Marquise Leaf Earrings (SJ-ADJ-021) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-022': {
          title: 'Rose-Tone Pear Pendant Set (Concept)',
          caption:
            'Illustrative concept of a rose-tone pear-drop pendant on a fine chain with matching petite earrings.',
          pairing: 'Blush, mauve, beige and dusty-rose sarees or kurtis.',
          occasion: 'Concept inspiration for intimate dinners and light festive wear.',
          alt: 'Illustrative design concept: Rose-Tone Pear Pendant Set (SJ-ADJ-022) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-023': {
          title: 'Mint Cluster Studs (Concept)',
          caption:
            'Illustrative concept of soft mint cluster studs suited for fresh, understated colour harmony.',
          pairing: 'Mint, ivory, yellow and floral printed cotton kurtis.',
          occasion: 'Concept inspiration for summer mornings and daytime outings.',
          alt: 'Illustrative design concept: Mint Cluster Studs (SJ-ADJ-023) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-024': {
          title: 'Sapphire-Blue Station Necklace (Concept)',
          caption:
            'Illustrative concept of a sleek silver-tone station necklace dotted with deep blue crystal-style accents.',
          pairing: 'Indigo, powder blue, ivory and minimal silk sarees.',
          occasion: 'Concept inspiration for contemporary office-to-evening looks.',
          alt: 'Illustrative design concept: Sapphire-Blue Station Necklace (SJ-ADJ-024) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-025': {
          title: 'Two-Tone Tennis Bracelet (Concept)',
          caption:
            'Illustrative concept of a slim two-tone tennis-style fashion bracelet lined with clear sparkling stones.',
          pairing: 'Stacked with minimal watches or sleek evening sarees.',
          occasion: 'Concept inspiration for cocktail evenings and dinner looks.',
          alt: 'Illustrative design concept: Two-Tone Tennis Bracelet (SJ-ADJ-025) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-026': {
          title: 'Clear Bezel Pendant Set (Concept)',
          caption:
            'Illustrative concept of a minimalist clear bezel-set pendant with matching delicate stud earrings.',
          pairing: 'Everyday kurtis, pastel linens and subtle festive sarees.',
          occasion: 'Concept inspiration for effortless daily sparkle.',
          alt: 'Illustrative design concept: Clear Bezel Pendant Set (SJ-ADJ-026) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-027': {
          title: 'Lavender Petite Drop Earrings (Concept)',
          caption:
            'Illustrative concept of petite lavender-tinted drop earrings designed for soft pastel colour coordination.',
          pairing: 'Lilac, lavender, ivory, grey and floral summer sarees.',
          occasion: 'Concept inspiration for daytime celebrations and brunches.',
          alt: 'Illustrative design concept: Lavender Petite Drop Earrings (SJ-ADJ-027) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-028': {
          title: 'Gold-Tone Crystal Huggies (Concept)',
          caption:
            'Illustrative concept of compact gold-tone huggie hoop earrings accented with fine clear sparkle.',
          pairing: 'Warm cotton kurtis, casual handlooms and everyday layering.',
          occasion: 'Concept inspiration for comfortable daily wear.',
          alt: 'Illustrative design concept: Gold-Tone Crystal Huggies (SJ-ADJ-028) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-029': {
          title: 'Green & Clear Leaf Bracelet (Concept)',
          caption:
            'Illustrative concept of a delicate leaf-link bracelet combining fresh green and clear crystal-style tones.',
          pairing: 'Emerald, ivory, mint and floral sarees or festive suits.',
          occasion: 'Concept inspiration for festive wrist styling.',
          alt: 'Illustrative design concept: Green and Clear Leaf Bracelet (SJ-ADJ-029) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-030': {
          title: 'Rose Cluster Pendant Set (Concept)',
          caption:
            'Illustrative concept of a feminine rose-pink cluster pendant necklace paired with matching cluster studs.',
          pairing: 'Pink, cream, champagne and embroidered pastel kurtis.',
          occasion: 'Concept inspiration for gifting and intimate gatherings.',
          alt: 'Illustrative design concept: Rose Cluster Pendant Set (SJ-ADJ-030) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-ADJ-031': {
          title: 'Delicate Crystal V-Necklace (Concept)',
          caption:
            'Illustrative concept of a dainty silver-tone marquise-leaf V-necklace set with coordinated petite studs.',
          pairing: 'V-neck blouses, pastel organzas and contemporary evening sarees.',
          occasion: 'Concept inspiration for modern festive and reception styling.',
          alt: 'Illustrative design concept: Delicate Crystal V-Necklace (SJ-ADJ-031) — styling inspiration only, not confirmed stock at SUJOG Boutique',
        },
        'SJ-GLJ-001': {
          title: 'Beaded Chain Tassel Set',
          caption:
            'Gold-plated beaded chain necklace with dangling tassel drop and coordinated earrings for graceful everyday-to-festive styling.',
          pairing: 'Solid cotton kurtis, light silk sarees and understated festive drapes.',
          occasion: 'Casual gatherings, office ethnic days and daytime celebrations.',
          alt: 'Beaded Chain Tassel Set (SJ-GLJ-001) gold-plated jewellery with matching earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-002': {
          title: 'Floral Jhumka Earrings',
          caption:
            'Gold-plated floral-stud jhumkas finished with tiered lattice domes and fine bead drops.',
          pairing: 'Bengali Tant, cotton-silk sarees and embroidered festive kurtis.',
          occasion: 'Pujas, daytime weddings and family celebrations.',
          alt: 'Floral Jhumka Earrings (SJ-GLJ-002) pair view — gold-plated jewellery at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Close-up detail view of Floral Jhumka Earrings (SJ-GLJ-002) gold-plated lattice dome at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-GLJ-003': {
          title: 'Floral Lattice Bangles',
          caption:
            'Wide gold-plated hinged bangle pair detailed with pierced floral medallion panels.',
          pairing: 'Red-border Bengali sarees, silk weaves and layered Shakha Pola styling.',
          occasion: 'Durga Puja, weddings and festive family gatherings.',
          alt: 'Floral Lattice Bangles (SJ-GLJ-003) gold-plated bangle pair at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-004': {
          title: 'Crescent Lattice Necklace Set',
          caption:
            'Gold-plated crescent-motif necklace accented with delicate bead drops and matching earrings.',
          pairing: 'Kanjeevaram-style silks, maroon and ivory festive sarees.',
          occasion: 'Weddings, receptions and festive evening wear.',
          alt: 'Crescent Lattice Necklace Set (SJ-GLJ-004) gold-plated jewellery with earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-005': {
          title: 'Multicolour Filigree Collar Set',
          caption:
            'Gold-plated filigree collar necklace featuring subtle multicolour highlights and matching jhumka-style earrings.',
          pairing: 'Plain silk sarees, Baluchari weaves and festive kurta sets.',
          occasion: 'Weddings, Puja evenings and celebratory dinners.',
          alt: 'Multicolour Filigree Collar Set (SJ-GLJ-005) gold-plated jewellery with earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-006': {
          title: 'Oval Lattice Motif Necklace Set',
          caption:
            'Long gold-plated necklace composed of patterned oval lattice links paired with coordinated drop earrings.',
          pairing: 'Traditional Bengali sarees, mustard, emerald and crimson silk drapes.',
          occasion: 'Pujas, traditional ceremonies and festive mornings.',
          alt: 'Oval Lattice Motif Necklace Set (SJ-GLJ-006) gold-plated jewellery with earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-007': {
          title: 'Beaded Floral Haram Set',
          caption:
            'Statement gold-plated haram necklace with beaded detailing, floral centrepiece and matching earrings.',
          pairing: 'Bridal-guest silk sarees, rich maroon and deep green weaves.',
          occasion: 'Weddings, family ceremonies and grand festivals.',
          alt: 'Beaded Floral Haram Set (SJ-GLJ-007) gold-plated jewellery with earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-GLJ-008': {
          title: 'Cream Bead Floral Necklace Set',
          caption:
            'Layered cream-bead gold-plated necklace framed with a floral motif and coordinated earrings.',
          pairing: 'Ivory, pastel, blush pink and gold-border traditional sarees.',
          occasion: 'Daytime weddings, festive brunches and Puja gatherings.',
          alt: 'Cream Bead Floral Necklace Set (SJ-GLJ-008) gold-plated jewellery with earrings at SUJOG Boutique, New Delhi',
        },
        'SJ-OXJ-001': {
          title: 'Multicolour Crescent Necklace Set',
          caption:
            'Oxidized-finish triple crescent necklace set with colourful enamel-style accents, metallic bead drops and matching earrings.',
          pairing: 'Mustard, teal, indigo and ivory cotton kurtis or handloom sarees.',
          occasion: 'Everyday ethnic wear, office days and cultural outings.',
          alt: 'Multicolour Crescent Necklace Set (SJ-OXJ-001) oxidized jewellery with matching earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Multicolour Crescent Necklace Set (SJ-OXJ-001) styled with a mustard yellow kurti at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-OXJ-002': {
          title: 'Teal & Red Geometric Panel Set',
          caption:
            'Oxidized-finish necklace set featuring geometric teal and terracotta-red panel motifs with coordinated drop earrings.',
          pairing: 'Ivory cotton-linen sarees, handloom weaves and solid neutral kurtis.',
          occasion: 'Artistic daytime gatherings, festive lunches and college events.',
          alt: 'Teal and Red Geometric Panel Set (SJ-OXJ-002) oxidized jewellery with earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Teal and Red Geometric Panel Set (SJ-OXJ-002) styled with an ivory cotton-linen saree at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-OXJ-003': {
          title: 'Antique Triple Medallion Set',
          caption:
            'Oxidized-finish triple medallion necklace accented with muted slate-teal and rust tones plus coordinated earrings.',
          pairing: 'Charcoal-black textured sarees, grey linen drapes and deep indigo kurtis.',
          occasion: 'Evening gatherings, office ethnic styling and minimalist festive looks.',
          alt: 'Antique Triple Medallion Set (SJ-OXJ-003) oxidized jewellery with earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Antique Triple Medallion Set (SJ-OXJ-003) styled with a charcoal-black textured saree at SUJOG Boutique, New Delhi',
          ],
        },
        'SJ-OXJ-004': {
          title: 'Multicolour Geometric Mosaic Set',
          caption:
            'Oxidized-finish square and diamond-mosaic necklace set with colourful accent panels and matching earrings.',
          pairing: 'Deep maroon or rust zari-border sarees, navy cotton and festive kurtis.',
          occasion: 'Navratri evenings, Pujas and vibrant daytime celebrations.',
          alt: 'Multicolour Geometric Mosaic Set (SJ-OXJ-004) oxidized jewellery with earrings at SUJOG Boutique, New Delhi',
          additionalAlts: [
            'Model wearing Multicolour Geometric Mosaic Set (SJ-OXJ-004) styled with a deep maroon zari-border saree at SUJOG Boutique, New Delhi',
          ],
        },
        'design-kurti-01': {
          title: 'Everyday Cotton & Printed Kurtis Rack',
          caption: 'Ask Sutapa on WhatsApp for currently available sizes, colours and styles.',
          alt: "Comfortable women's cotton and everyday printed kurtis displayed on hangers at SUJOG Boutique in Mahavir Enclave, Delhi",
        },
      },
    },
    videos: {
      styleWithSutapa: {
        eyebrowSuffix: 'Your Personal Style Companion',
        heading: 'Style with Sutapa',
        tagline: 'Discover. Learn. Dress with Confidence.',
        subtitle:
          'Join Sutapa as she shares practical styling ideas, traditional Indian textile knowledge and simple ways to elevate your everyday look.',
        benefits: [
          'Understand fabrics and traditional Indian weaves',
          'Explore saree draping and styling ideas',
          'Pair jewellery with your favourite outfits',
          'Make more informed fashion choices',
        ],
        swipeHint: 'Swipe to watch styling tips',
        prevAria: 'Previous styling video',
        nextAria: 'Next styling video',
        exploreAllBtn: 'Explore Styling Videos',
        watchYouTubeBtn: 'Watch on YouTube',
        subscribeYouTubeBtn: 'Subscribe on YouTube',
        personalStylingTitle: 'Personal Styling Assistance',
        personalStylingSubtitle:
          'Need help choosing an outfit or matching jewellery? Connect directly with Sutapa.',
        askSutapaBtn: 'Ask Sutapa on WhatsApp',
        enquiryFormLink: 'Enquiry Form',
        sendEnquiryLink: 'Send Enquiry',
      },
      latestArrivals: {
        eyebrow: 'Unique Collection',
        headingPrefix: "What's New at",
        fallbackHeadingPrefix: "What's New at",
        headingSuffix: '',
        subtitle:
          'Watch fresh boutique showcases, personally selected by Sutapa.',
        swipeHint: 'Swipe to watch latest showcases',
        prevAria: 'Previous product video',
        nextAria: 'Next product video',
        evolvingNote:
          'Our collection keeps changing. Ask Sutapa for current colours, availability and prices.',
        exploreMoreBtn: 'Explore More Designs',
        exploreAllNewArrivalsBtn: 'Explore All New Arrivals',
        fallbackDescription:
          'Message Sutapa on WhatsApp for current photos and prices of our newest sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized).',
        fallbackWhatsAppBtn: 'Get Photos on WhatsApp',
        updatesInvite: {
          eyebrow: 'WhatsApp Updates',
          heading: 'Get New Arrival Photos on WhatsApp',
          description:
            'Receive occasional WhatsApp updates from Sutapa when fresh sarees, kurtis or fashion jewellery (Trendy AD, Gold-Plated & Oxidized) arrive at our boutique.',
          permissionNote:
            'Only if you choose. You can ask us to stop at any time.',
          ctaLabel: 'Request WhatsApp Updates',
        },
        productGalleryEyebrow: 'New Arrivals · Handcrafted Edit',
        productGalleryHeadingPrefix: 'New Arrivals at',
        productGallerySubtitle:
          'Explore five handcrafted Shantiniketan arrivals—pure woollen Kantha shawls, Kolkata couple sets and a hand-painted Dhonekhali Taant saree. Ask Sutapa on WhatsApp for pricing and current availability.',
        viewLargerAria: 'View larger photo',
        policyNote:
          'Availability and prices are confirmed personally on WhatsApp. Free shipping in Delhi-NCR on orders of ₹1,000+ and across the rest of India on orders of ₹5,000+ (after discounts). Shipping charges below these thresholds are confirmed on enquiry. Payment by UPI only (no COD).',
        viewInCollectionLabel: 'View in New Arrivals',
        viewInSareesLabel: 'View in Traditional Sarees',
        photoCountTemplate: '{count} photos',
        enquireBtn: 'Enquire on WhatsApp',
        closeLightboxAria: 'Close product photo preview',
        zoomInAria: 'Zoom in photo',
        zoomOutAria: 'Zoom out photo',
        prevPhotoAria: 'Previous photo',
        nextPhotoAria: 'Next photo',
        coupleSizingLabel: 'Sizing',
        viewLabels: {
          model: 'Model',
          flatLay: 'Flat-Lay',
          detail: 'Detail',
          lifestyle: 'Lifestyle',
          drape: 'Drape',
        },
      },
      videoCard: {
        playAriaPrefix: 'Play video:',
        uniqueTag: 'Sujog Unique Collection',
        styleTag: 'Style with Sutapa',
        checkAvailabilityBtn: 'Ask Price & Availability',
        askSutapaBtn: 'Get Styling Advice',
        latestVideoBadge: 'Latest Episode',
        featuredVideoBadge: 'Featured Video',
        recentVideosHeading: 'More Recent Videos',
        viewAllVideosBtn: 'View All Videos',
      },
      modal: {
        closeAria: 'Close video player',
        checkAvailabilityBtn: 'Ask Price & Availability',
        askSutapaBtn: 'Ask for Styling Advice',
        watchOnYouTubeBtn: 'Watch on YouTube',
      },
      categoryRecommendations: {
        eyebrow: 'Video Highlights & Styling Tips',
        headingTemplate: 'Watch {categoryName} Showcases',
        subtitleTemplate:
          'Explore curated showcases and practical tips relevant to {categoryName}.',
        swipeHint: 'Swipe to watch related videos',
        prevAria: 'Previous recommended video',
        nextAria: 'Next recommended video',
        exploreUniqueLink: 'Explore Unique Collection Showcases',
        exploreStylingLink: 'Explore Styling Videos',
      },
    },
    common: {
      breadcrumbAria: 'Breadcrumb',
      home: 'Home',
      addressLabel: 'Address',
      hoursLabel: 'Business Hours',
      directionsBtn: 'Get Directions',
      callUsBtn: 'Call Us',
      whatsappUsBtn: 'WhatsApp Us',
      openMapBtn: 'Open Landmark in Google Maps',
    },
  },
  home: {
    hero: {
      eyebrowPrefix: 'Handpicked Selections ·',
      eyebrowSuffix: 'Boutique',
      h1: 'Traditional Indian Sarees, Kurtis & Jewellery in Delhi',
      subtitle:
        'Handpicked sarees, breathable kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) — personally selected by Sutapa, with fresh photos and prices shared directly on WhatsApp.',
      portraitAlt:
        'Sutapa Sanyal, Founder & Curator of SUJOG Boutique with curated traditional Indian sarees at the neighbourhood boutique in Mahavir Enclave, New Delhi',
      primaryCta: 'Get Photos on WhatsApp',
      secondaryCta: 'Explore Collection',
      enquireWhatsAppCta: 'Enquire on WhatsApp',
      locationLabel: 'Mahavir Enclave, New Delhi',
      visitLink: 'Visit Our Boutique',
      promotions: {
        winterSaleAnnouncement:
          'Winter Sale — FLAT 30% OFF on Selected Sarees. Valid till 31 January 2027.',
        newArrivalsAnnouncement:
          'Discover Our New Arrivals — Handpicked Sarees, Kurtis & Jewellery',
        shippingStripText:
          'Free Shipping: Delhi-NCR ₹1,000+ | Rest of India ₹5,000+.',
        shippingStripAria:
          'Free Shipping: Delhi-NCR ₹1,000+ and Rest of India ₹5,000+. Enquire on WhatsApp about shipping charges.',
        announcementRegionAria: 'Store promotions and announcements',
        nextAnnouncementAria: 'Show next announcement',
        winterSaleHtml:
          'Winter Sale (Batch SUJOG-WS-001): Flat 30% OFF on selected sarees only. Valid through 31 January 2027. Enquire on WhatsApp for eligible sarees.',
        freeShippingHtml:
          'Free Shipping (Batch SUJOG-SHP-002): Free shipping in Delhi-NCR on orders of ₹1,000+ and across the rest of India on orders of ₹5,000+. Below these thresholds, shipping charges are confirmed on WhatsApp.',
      },
      express: {
        regionAria: 'SUJOG Express promotions and updates',
        badgeSuffix: 'Express',
        selectorAria: 'Choose promotional message',
        goToMessageAria: 'Show promotional message {number}',
        pauseAria: 'Pause SUJOG Express animation',
        playAria: 'Play SUJOG Express animation',
        messages: {
          freeShipping: {
            title: 'FREE SHIPPING',
            lines: ['Delhi-NCR: Orders ₹1,000+', 'Rest of India: Orders ₹5,000+'],
            text: 'FREE SHIPPING — Delhi-NCR: Orders ₹1,000+ | Rest of India: Orders ₹5,000+',
            ariaLabel:
              'FREE SHIPPING — Delhi-NCR: Orders ₹1,000+, Rest of India: Orders ₹5,000+. Message SUJOG Boutique on WhatsApp to confirm delivery details.',
            whatsappMessage:
              'Hello SUJOG Boutique, I saw the FREE SHIPPING banner on SUJOG Express (Delhi-NCR: Orders ₹1,000+ | Rest of India: Orders ₹5,000+). Could you please confirm delivery for my pincode?',
          },
          winterSale: {
            title: 'WINTER SALE — FLAT 30% OFF',
            lines: ['On selected sarees', 'Valid till 31 January 2027'],
            text: 'WINTER SALE — FLAT 30% OFF | On selected sarees | Valid till 31 January 2027',
            ariaLabel:
              'WINTER SALE — FLAT 30% OFF on selected sarees, valid till 31 January 2027. Message SUJOG Boutique on WhatsApp.',
            whatsappMessage:
              'Hello SUJOG Boutique, I saw the WINTER SALE — FLAT 30% OFF banner on SUJOG Express (on selected sarees, valid till 31 January 2027). Could you please share eligible sarees and prices?',
          },
          whatsapp: {
            title: 'SHOP WITH SUJOG',
            lines: ['WhatsApp: +91 85888 64841'],
            text: 'SHOP WITH SUJOG — WhatsApp: +91 85888 64841',
            ariaLabel: 'SHOP WITH SUJOG — WhatsApp: +91 85888 64841',
            whatsappMessage:
              'Hello SUJOG Boutique, I would like to shop and enquire about your latest sarees, kurtis and jewellery.',
          },
        },
      },
      carousel: {
        regionAria: 'Featured SUJOG Boutique fashion banners',
        prevAria: 'Previous banner',
        nextAria: 'Next banner',
        pauseAria: 'Pause banner rotation',
        playAria: 'Resume banner rotation',
        goToSlideAria: 'Go to banner {number}',
        slides: {
          'SJ-HERO-001': {
            alt: 'SUJOG Boutique plum-purple silk saree with antique gold zari border and jasmine hair styling — Timeless Saree Elegance',
            caption:
              'Traditional Indian Sarees — Plum and gold drape showcased at SUJOG Boutique, New Delhi.',
            ctaLabel: 'Explore Sarees',
            linkAria: 'Explore Traditional Indian Sarees at SUJOG Boutique',
            whatsappMessage:
              'Hello Sutapa, I saw the Plum & Gold Saree (SJ-HERO-001) on the SUJOG homepage banner. Please share available sarees, photos and prices.',
          },
          'SJ-HERO-002': {
            alt: 'Woman in an ivory saree wearing a statement oxidised necklace with teal and terracotta enamel panels and matching earrings from SUJOG Boutique',
            eyebrow: 'Statement Silver-Tone',
            headline: 'Oxidised Jewellery',
            caption:
              'Bold oxidised necklaces and earrings curated for sarees and everyday ethnic wear.',
            ctaLabel: 'Explore Oxidised Jewellery',
            linkAria: 'Explore Oxidised Jewellery collection at SUJOG Boutique',
            whatsappMessage:
              'Hello Sutapa, I saw the statement oxidised jewellery (SJ-HERO-002) on the SUJOG homepage banner. Please share similar designs, photos and prices.',
          },
          'SJ-HERO-003': {
            alt: 'Woman in a cream floral lotus-print everyday traditional saree paired with a crimson red blouse from SUJOG Boutique',
            eyebrow: 'Traditional Weaves',
            headline: 'Everyday Saree Grace',
            caption:
              'Effortless traditional sarees chosen for daily comfort and neighbourhood gatherings.',
            ctaLabel: 'Explore Sarees',
            linkAria: 'Explore Traditional Indian Sarees at SUJOG Boutique',
            whatsappMessage:
              'Hello Sutapa, I saw the cream floral everyday saree (SJ-HERO-003) on the SUJOG homepage banner. Please share comfortable daily wear sarees, photos and prices.',
          },
          'SJ-HERO-004': {
            alt: 'Woman in a deep emerald-green saree wearing a sparkling American Diamond necklace set with matching drop earrings from SUJOG Boutique',
            eyebrow: 'Fashion Jewellery',
            headline: 'Trendy AD Jewellery',
            caption:
              'Sparkling American Diamond necklace sets and earrings for festive evenings and weddings.',
            ctaLabel: 'Explore AD Jewellery',
            linkAria: 'Explore Trendy AD Jewellery collection at SUJOG Boutique',
            whatsappMessage:
              'Hello Sutapa, I saw the American Diamond jewellery set (SJ-HERO-004) on the SUJOG homepage banner. Please share trendy AD jewellery photos and prices.',
          },
          'SJ-HERO-005': {
            alt: 'SUJOG Boutique teal-green embroidered kurti and matching dupatta with floral threadwork — Elegant Kurtis for Every Occasion',
            caption:
              "Women's Kurtis — Comfortable embroidered and printed styles for every occasion.",
            ctaLabel: 'Explore Kurtis',
            linkAria: "Explore Women's Kurtis collection at SUJOG Boutique",
            whatsappMessage:
              'Hello Sutapa, I saw the teal embroidered kurti (SJ-HERO-005) on the SUJOG homepage banner. Please share available kurtis, sizes, photos and prices.',
          },
          'SJ-HERO-006': {
            alt: 'Two women wearing black pure woollen shawls with handcrafted patchwork and Kantha stitch detailing in black with mustard and black with red from Shantiniketan — SUJOG Boutique New Arrivals',
            caption:
              'Pure woollen shawls · Handcrafted patchwork & Kantha stitch from Shantiniketan · Black with red & black with mustard.',
            ctaLabel: 'Check Availability & Price',
            linkAria:
              'Check availability and price for Pure Woollen Kantha Shawls on WhatsApp',
            whatsappMessage:
              'Hello Sutapa, I saw the Pure Woollen Kantha Shawls (SJ-HERO-006) — black with red and black with mustard from Shantiniketan. Could you please share availability, photos and prices?',
          },
          'SJ-HERO-007': {
            alt: 'Couple wearing handcrafted Kolkata-motif cream and black saree and matching black Panjabi featuring Shantiniketan artwork — SUJOG Boutique Couple Sets',
            caption:
              'Handcrafted saree & matching Panjabi · Kolkata motifs · Shantiniketan artwork · Panjabi sizes 40 & 42 (custom sizing available).',
            ctaLabel: 'Enquire About Couple Sets',
            linkAria:
              'Enquire on WhatsApp about Handcrafted Kolkata Couple Sets',
            whatsappMessage:
              'Hello Sutapa, I saw the Handcrafted Kolkata Couple Sets (SJ-HERO-007) with Shantiniketan artwork (Panjabi sizes 40 & 42, custom sizing available). Could you please share available designs and prices?',
          },
          'SJ-HERO-008': {
            alt: 'Woman wearing a cream and red pure Dhonekhali Taant handmade saree with handcrafted fabric painting and Shantiniketan artwork — SUJOG Boutique New Arrivals',
            caption:
              'Pure Dhonekhali Taant handmade sarees · Handcrafted fabric painting · Artwork sourced from Shantiniketan.',
            ctaLabel: 'Check Availability & Price',
            linkAria:
              'Check availability and price for Hand-Painted Dhonekhali Taant Sarees on WhatsApp',
            whatsappMessage:
              'Hello Sutapa, I saw the Hand-Painted Dhonekhali Taant Sarees (SJ-HERO-008) with Shantiniketan artwork. Could you please share available designs, photos and prices?',
          },
        },
      },
      promoBanners: {
        sectionAria: 'Current SUJOG Boutique promotions and shipping promise',
        winterSale: {
          alt: 'SUJOG Boutique Winter Sale — Flat 30% OFF on selected sarees only, valid till 31 January 2027 (SUJOG-WS-001)',
          eyebrow: 'Seasonal Offer · Selected Sarees',
          title: 'Winter Sale — Flat 30% OFF on Selected Sarees',
          description:
            'Applicable on selected sarees only; not all sarees or products are discounted.',
          validity: 'Valid till 31 January 2027.',
          ctaLabel: 'Ask About Sale Sarees',
          linkAria:
            'Enquire on WhatsApp about selected sarees eligible for the flat 30% Winter Sale discount, valid till 31 January 2027',
          whatsappMessage:
            'Hello SUJOG Boutique, I saw the Winter Sale banner (SUJOG-WS-001). Could you please share which selected sarees are eligible for the flat 30% OFF discount valid till 31 January 2027, along with photos and prices?',
        },
        freeShipping: {
          alt: 'SUJOG Boutique Shipping Promise — Free shipping in Delhi-NCR on orders of ₹1,000+ and Rest of India on orders of ₹5,000+ after discounts; below these thresholds confirmed on WhatsApp +91 85888 64841 (SUJOG-SHP-002)',
          eyebrow: 'Evergreen Shipping Promise',
          title: 'Free Shipping: Delhi-NCR ₹1,000+ · Rest of India ₹5,000+',
          description:
            'Thresholds apply to order value after applicable discounts.',
          note: 'Shipping charges below these thresholds are confirmed on WhatsApp (+91 85888 64841).',
          ctaLabel: 'Confirm Shipping on WhatsApp',
          linkAria:
            'Enquire on WhatsApp about SUJOG Boutique shipping charges and free shipping thresholds',
          whatsappMessage:
            'Hello SUJOG Boutique, I saw the Free Shipping banner (SUJOG-SHP-002). Could you please confirm delivery and shipping charges for my pincode?',
        },
      },
    },
    shopByCategory: {
      eyebrow: 'Curated Collections',
      heading: 'Shop by Category',
      exploreCollection: 'View Full Collection',
      exploreOrnaments: 'Explore Matching Guide',
      askOnWhatsApp: 'Ask Sutapa on WhatsApp',
      newArrivalsCategoryName: 'New Arrivals',
      viewHighlights: 'View Highlights',
      exploreDefault: 'Explore',
      adSlotBadge: 'Fashion Jewellery',
      adSlotTitle: 'American Diamond Collection',
      tiles: {
        'traditional-indian-sarees': {
          title: 'Traditional Indian Sarees',
          subtitle:
            'Handpicked silk, cotton and heritage weaves for every occasion.',
          ctaLabel: 'Browse Sarees',
          imageAlt:
            'Handpicked traditional Indian sarees curated at SUJOG Boutique in New Delhi',
        },
        'daily-wear-kurtis': {
          title: 'Everyday Kurtis',
          subtitle: 'Breathable cotton styles for office, errands and everyday comfort.',
          ctaLabel: 'Browse Kurtis',
          imageAlt:
            "Comfortable everyday women's cotton kurtis curated on hangers at SUJOG Boutique",
        },
        'festive-wear': {
          title: 'Festive Collection',
          subtitle: 'Celebratory silks and festive ensembles.',
          ctaLabel: 'Explore Festive Collection',
          imageAlt:
            'Traditional Indian sarees and festive celebration wear at SUJOG Boutique',
        },
        'artificial-jewellery': {
          kickerLabel: 'Fashion Jewellery',
          title: 'Trendy AD Jewellery',
          subtitle:
            'Discover elegant American Diamond jewellery for everyday styling and special occasions.',
          ctaLabel: 'Explore AD Jewellery',
          imageAlt:
            'Trendy AD Jewellery — sparkling American Diamond fashion jewellery at SUJOG Boutique',
        },
        'matching-ornaments': {
          kickerLabel: 'Matching Ornaments',
          title: 'Complete Your Look',
          subtitle:
            'Find the perfect jewellery to complement your saree or kurti.',
          ctaLabel: 'Explore Matching Guide',
          imageAlt:
            'Model wearing a maroon embroidered saree paired with a matching ruby-red American Diamond necklace set (SJ-ADJ-006) at SUJOG Boutique',
        },
        'new-arrivals': {
          kickerLabel: 'New Arrivals',
          title: "What's New at SUJOG",
          subtitle:
            'Discover our latest styles and ask Sutapa about new arrivals and availability.',
          ctaLabel: 'View Highlights',
          imageAlt:
            'Folded traditional Indian sarees and boxed jewellery neatly displayed on shelves inside SUJOG Boutique (SJ-BTQ-011)',
        },
      },
      shoppingSteps: {
        heading: 'How to Shop with SUJOG',
        subheading: 'Personalised shopping, wherever you are.',
        steps: [
          {
            stepLabel: '01',
            title: 'Discover',
            description:
              'Explore our curated sarees, kurtis and fashion jewellery. Choose your favourites and note their product reference codes.',
            ctaLabel: 'Browse Collections',
          },
          {
            stepLabel: '02',
            title: 'Connect',
            description:
              'Share your preferred product reference with Sutapa on WhatsApp. Confirm availability, actual product photographs, current prices and personalised styling assistance.',
            ctaLabel: 'Chat on WhatsApp',
          },
          {
            stepLabel: '03',
            title: 'Shop Your Way',
            description:
              'Visit our boutique or confirm your order and delivery arrangements through WhatsApp. Online payments are accepted through UPI.',
            ctaLabel: 'Visit Our Boutique',
            secondaryCtaLabel: 'Ask About Delivery',
          },
        ],
        ctaLabel: 'Chat on WhatsApp',
        purchaseNote:
          'Please confirm availability and final payable amount with Sutapa before paying. Online payments are accepted through UPI only. Cash on delivery is not available. Dispatch and estimated delivery timelines are confirmed individually on WhatsApp.',
      },
    },
    shopByOccasion: {
      eyebrow: 'Curated Styling by Moment',
      heading: 'Shop by Occasion',
      subtitle:
        'Choose the occasion you are dressing for and let Sutapa suggest suitable colours, fabrics and matching accessories.',
      tablistAria: 'Occasions',
      spotlightEyebrow: 'Personal Styling Enquiry',
      adPairPrefix: 'Looking to match sparkling fashion jewellery with your outfit?',
      adPairLink: 'Pair with Trendy AD Jewellery',
      adPairSuffix: '— enquire on WhatsApp with your chosen saree or kurti.',
      enquireCtaPrefix: 'Ask for',
      enquireCtaSuffix: 'Suggestions',
      viewCollection: 'Explore Related Collection',
      items: {
        'haldi-ceremony': {
          name: 'Haldi Ceremony',
          subtitle: 'Sunlit yellows, marigolds & lightweight drapes',
          stylingNote:
            'Ask Sutapa for cheerful turmeric, mustard, and soft cotton-silk drapes alongside matching floral or gold-toned ornaments suited for daytime rituals.',
          garmentHint: 'a saree',
          imageAlt:
            'Warm mustard, gold and crimson bordered traditional Indian sarees curated for celebratory ceremonies',
        },
        'wedding-celebrations': {
          name: 'Wedding Celebrations',
          subtitle: 'Rich borders, silk weaves & sparkling AD jewellery',
          stylingNote:
            'Share your function details and outfit colours on WhatsApp so Sutapa can suggest silk weaves and festive kurtis paired with matching American Diamond fashion jewellery — ideal AD jewellery for weddings.',
          garmentHint: 'ethnic wear and matching Trendy AD Jewellery',
          imageAlt:
            'Traditional silk and embroidered occasion wear worn during family celebrations',
        },
        'festive-wear': {
          name: 'Festive Wear',
          subtitle: 'Durga Puja, Diwali & sparkling AD jewellery pairings',
          stylingNote:
            'Explore classic red-white ceremonial weaves, festive suits, and trendy American Diamond fashion jewellery chosen as AD jewellery for sarees and celebratory evenings.',
          garmentHint: 'festive attire and matching Trendy AD Jewellery',
          imageAlt:
            'Festive traditional Indian sarees and coordinated occasion outfits at SUJOG Boutique',
        },
        'saraswati-puja': {
          name: 'Saraswati Puja',
          subtitle: 'Basanti yellow hues & breathable cottons',
          stylingNote:
            'Looking for golden-yellow Tant, Jamdani, or soft cottons paired with light jewellery? Connect directly for current boutique photographs.',
          garmentHint: 'a yellow saree or kurti',
          imageAlt:
            'Handwoven sarees in warm yellow and gold tones suitable for Saraswati Puja',
        },
        'poila-boishakh': {
          name: 'Poila Boishakh',
          subtitle: 'Traditional Bengali weaves for Noboborsho',
          stylingNote:
            'Celebrate Bengali New Year with crisp handloom Tant, Jamdani, and traditional red-white ornaments selected with personal attention.',
          garmentHint: 'a Bengali saree',
          imageAlt:
            'Classic Bengali handloom sarees with woven zari and traditional motifs',
        },
        'office-wear': {
          name: 'Office Wear',
          subtitle: 'Breathable cottons & composed everyday fits',
          stylingNote:
            'Discover straight-cut cotton kurtis, sober printed styles, and light workwear sarees selected for long, comfortable days.',
          garmentHint: 'office-wear kurtis or sarees',
          imageAlt:
            'Crisp embroidered and block-printed cotton kurtis suited for office and daily wear',
        },
        'everyday-elegance': {
          name: 'Everyday Elegance',
          subtitle: 'Graceful silhouettes for home & neighbourhood visits',
          stylingNote:
            'Find comfortable daily kurtis, soft cotton sarees, and understated accessories you can reach for effortlessly every day.',
          garmentHint: 'comfortable everyday styles',
          imageAlt:
            'Soft cotton everyday kurtis curated for comfort and subtle elegance',
        },
      },
    },
    meetSutapa: {
      eyebrow: 'Founder & Curator',
      heading: 'Meet Sutapa',
      bioParagraphs: [
        'Sutapa Sanyal founded SUJOG to create a warm, dependable neighbourhood boutique in Mahavir Enclave where women and families can shop without hurry.',
        'She personally curates every Bengali saree, breathable kurti and fashion jewellery piece across Trendy AD, Gold-Plated and Oxidized collections, offering honest fabric advice and personal styling directly on WhatsApp or in store.',
      ],
      storyLinkLabel: 'Read Our Story & Inspiration',
    },
    whyChoose: {
      eyebrowPrefix: 'Why Shop at',
      eyebrowSuffix: '',
      heading: 'A Personal, Dependable Boutique Experience',
      pillars: [
        {
          title: 'Personally Curated by Sutapa',
          description:
            'Every saree, kurti and fashion jewellery piece across Trendy AD, Gold-Plated and Oxidized collections is individually chosen for wearable comfort and finish.',
        },
        {
          title: 'Real Boutique in New Delhi',
          description:
            'An established neighbourhood store in Mahavir Enclave, Bengali Colony you can visit in person.',
        },
        {
          title: 'Personal Styling Assistance',
          description:
            'Honest help matching fabrics, borders, blouses and ornaments for your family occasions.',
        },
        {
          title: 'Direct WhatsApp Enquiries',
          description:
            'See real boutique photos, current colours and prices directly from Sutapa without automated bots.',
        },
        {
          title: 'Explore Designs Before Visiting',
          description:
            'Shortlist styles from home or check store availability first to make your visit relaxed and effortless.',
        },
      ],
      trustLinks: {
        verifiedPrefix: 'Mahavir Enclave, New Delhi',
        viewOnGoogleMaps: 'View SUJOG on Google Maps',
        readGoogleReviews: 'Read Our Google Reviews',
        shareExperienceLink: 'Share Your Experience on Google',
      },
    },
    visitBoutique: {
      eyebrow: 'Neighbourhood Store',
      headingPrefix: 'Visit',
      headingSuffix: 'Boutique',
      subtitle:
        'Step into our store in Bengali Colony to feel fabrics in person, explore styles comfortably, and receive attentive guidance.',
      addressLines: [
        `${siteConfig.address.street}, ${siteConfig.address.colony},`,
        `${siteConfig.address.landmark}, ${siteConfig.address.locality},`,
        siteConfig.address.cityPin,
      ],
      daysText: siteConfig.hours.days,
      hoursText: siteConfig.hours.sessionsCompact,
      closedText: siteConfig.hours.closedNote,
      fullStorePageLink: 'Full Store Page & Map',
      landmarkEyebrow: 'Mahavir Enclave Landmark',
      landmarkHeading: `${siteConfig.address.landmark}, ${siteConfig.address.colony}`,
      landmarkBody: `Convenient ground-floor boutique in ${siteConfig.address.locality}, welcoming visitors from Dwarka, Palam, Dashrathpuri, Janakpuri and Dabri.`,
      bullet1: 'Ground-floor access · Relaxed in-person browsing',
      bullet2:
        'Try sarees, check fabric drape & match Trendy AD, Gold-Plated or Oxidized jewellery together',
      stepInsideEyebrow: 'Inside Our New Delhi Boutique',
      stepInsideHeadingPrefix: 'Step Inside',
      stepInsideHeadingSuffix: '',
      stepInsideBody:
        "Discover our collection of traditional Indian sarees, women's kurtis and fashion jewellery — including Trendy AD, Gold-Plated and Oxidized styles — at our boutique in New Delhi. Explore the colours, textures and details in person, with personalised assistance from our team.",
      visitOurBoutiqueBtn: 'Visit Our Boutique',
      enquireWhatsAppBtn: 'Enquire on WhatsApp',
      wallSignAlt:
        'Illuminated SUJOG wall sign inside SUJOG Boutique in New Delhi',
      wallSignCaption: 'Warm, welcoming showroom atmosphere in Mahavir Enclave',
      sareeShowcaseAlt:
        'Saree showcase inside our traditional Indian saree boutique at SUJOG Boutique in New Delhi',
      sareeShowcaseCaption:
        'Curated traditional Indian sarees arranged for relaxed browsing',
    },
    brandStory: {
      eyebrow: 'Our Story & Inspiration',
      headingPrefix: 'What Is',
      headingSuffix: '?',
      summaryLeadPrefix: 'In Bengali,',
      summaryLeadMid:
        'means an opportunity. For us, it represents an opportunity to discover beautiful, wearable and thoughtfully selected fashion close to home. Whether you are looking for a saree for a celebration, a comfortable kurti for everyday life or the right ornament to complete your look,',
      summaryLeadEnd: 'brings these choices together under one roof.',
      categoryLine:
        'Traditional Indian Sarees · Everyday Kurtis · Fashion Jewellery (AD · Gold-Plated · Oxidized)',
      readMorePrefix: 'Read Why We Started',
      readMoreSuffix: '& Our Community Story',
      storyParagraphs: [
        'Finding the right clothing is not simply about buying a product. It is about seeing the fabric, understanding how it feels, comparing different options, and receiving personal guidance based on your style, comfort, and requirements.',
        'SUJOG is being created as a friendly neighbourhood fashion destination where you can visit, take your time, and comfortably discuss your fashion needs. Whether you are looking for a saree for a special occasion, an elegant everyday kurti, or matching jewellery and accessories, we aim to help you make the right choice without feeling hurried or pressured.',
        'We also believe in promoting women’s entrepreneurship and creating opportunities for women to participate, contribute, and grow through the world of fashion and retail.',
        'For customers who cannot visit us in person, SUJOG also offers online assistance and shopping services. You can explore our collections, discuss your requirements, and place orders from the comfort of your home.',
        'Our purpose is to bring together style, comfort, value, personal attention, and convenience in a familiar and welcoming environment.',
      ],
      featureCards: [
        {
          title: 'Carefully selected products',
          description:
            'Authentic weaves and durable fabrics curated for every taste.',
        },
        {
          title: 'Personal and friendly guidance',
          description:
            'Attentive assistance to help you find and match the perfect style.',
        },
        {
          title: 'Convenient neighbourhood shopping',
          description:
            'Located right in Mahavir Enclave, saving you market trips.',
        },
      ],
      inspirationLink: 'Read About Our Spiritual & Community Inspiration',
    },
    finalCta: {
      eyebrowPrefix: 'Personal Guidance from',
      eyebrowSuffix: 'Boutique',
      heading: 'Found Something You Like?',
      subtitle:
        'Message Sutapa on WhatsApp for photos, prices, current colours and personal styling help.',
      whatsappBtn: 'Talk to Sutapa',
      contactFormBtn: 'Send Enquiry Form',
    },
    jewelleryTrio: {
      eyebrow: 'Curated Jewellery Showroom',
      heading: 'Three Distinct Jewellery Collections',
      subtitle:
        'Explore sparkling AD sets, classic Gold-Plated Jewellery and expressive Oxidized Jewellery—curated to pair seamlessly with your sarees and kurtis.',
      illustrativeNote:
        'Images are illustrative. Enquire on WhatsApp for availability, actual product photographs and prices.',
      cards: {
        ad: {
          title: 'Trendy AD Jewellery',
          subtitle: 'Sparkling sets for receptions, weddings and evening drapes.',
          ctaLabel: 'Explore AD Jewellery',
          imageAlt:
            'Model wearing Red AD Necklace Set (SJ-ADJ-006) — Trendy AD Jewellery at SUJOG Boutique, New Delhi',
        },
        goldPlated: {
          title: 'Gold-Plated Jewellery',
          subtitle: 'Warm necklaces, floral jhumkas and bangles for festive sarees.',
          ctaLabel: 'Explore Gold-Plated',
          imageAlt:
            'Cream Bead Floral Necklace Set (SJ-GLJ-008) — Gold-Plated Jewellery at SUJOG Boutique, New Delhi',
        },
        oxidized: {
          title: 'Oxidized Jewellery',
          subtitle: 'Artisanal statement sets for cotton sarees and everyday kurtis.',
          ctaLabel: 'Explore Oxidized',
          imageAlt:
            'Model wearing Teal and Red Geometric Panel Set (SJ-OXJ-002) — Oxidized Jewellery at SUJOG Boutique, New Delhi',
        },
      },
    },
    budgetGuidance: {
      eyebrow: 'Budget Suggestions',
      heading: 'Shopping Within a Specific Budget?',
      description:
        'Tell Sutapa what you need and your budget on WhatsApp — she will handpick options that fit.',
      ctaLabel: 'Ask for Budget Options',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp for designs within your budget',
    },
  },
  collections: {
    hero: {
      badge: 'Handpicked Ethnic & Everyday Fashion',
      h1Prefix: 'Explore the',
      h1Suffix: 'Collection',
      subtitle:
        "Welcome to SUJOG's digital showroom. Each look highlights our taste across sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) — WhatsApp Sutapa to check current colours, sizes and prices, or visit us in Mahavir Enclave.",
      pills: {
        traditionalSarees: 'Traditional Indian Sarees',
        dailyKurtis: 'Daily-Wear Kurtis',
        festiveWear: 'Festive & Occasion Wear',
        adJewellery: 'Fashion Jewellery',
        matchingOrnaments: 'Matching Ornaments',
        newArrivals: 'New Arrivals',
      },
    },
    dedicatedLinks: {
      sareesGuide: 'Sarees Guide',
      bengaliSarees: 'Bengali Sarees',
      weddingGuestSarees: 'Wedding Guest Sarees',
      festiveSarees: 'Festive Sarees',
      kurtisGuide: 'Kurtis Guide',
      cottonKurtis: 'Cotton Kurtis',
      adJewelleryGuide: 'AD Jewellery Guide',
      goldPlatedJewelleryGuide: 'Gold-Plated Jewellery',
      oxidizedJewelleryGuide: 'Oxidized Jewellery',
      sareeJewelleryGuide: 'Saree & Jewellery Matching Guide',
    },
    visitStoreBtn: 'Visit Store',
    adSpotlight: {
      fallbackBadge: 'Fashion Jewellery Highlight',
      fallbackTitle: 'American Diamond Jewellery',
      fallbackSubtitle:
        'Sparkling imitation fashion jewellery selected to pair with sarees, kurtis & festive attire.',
      eyebrow: 'Fashion Jewellery in Mahavir Enclave · AD Jewellery in Delhi',
      heading: 'Trendy AD Jewellery for Weddings, Sarees & Celebrations',
      descriptionPrefix:
        'Explore sparkling American Diamond fashion jewellery at',
      descriptionSuffix:
        'Boutique — selected for sarees, weddings, festive kurtis and evening celebrations. Message Sutapa on WhatsApp for current photos and prices, or visit our Mahavir Enclave boutique.',
      ctaLabel: 'Get AD Jewellery Photos',
    },
    checkPriceAvailabilityBtn: 'Ask Price & Availability',
    visitStoreTryBtn: 'Visit Store to Try',
    showroomNote:
      'Showroom Note: Boutique pieces refresh regularly. Message Sutapa on WhatsApp for current colours, prices and similar designs, or visit us in Bengali Colony.',
    accessoriesIllustrativeNote:
      'Images are illustrative. Please contact us on WhatsApp for current designs, actual product photographs, availability and prices.',
    accessoriesStylingLabel: 'Styling',
    accessoriesOccasionLabel: 'Occasion',
    enlargePhotoAria: 'View full image',
    closeLightboxAria: 'Close image preview',
    prevPhotoAria: 'Previous accessory image',
    nextPhotoAria: 'Next accessory image',
    zoomInAria: 'Zoom in image',
    zoomOutAria: 'Zoom out image',
    swipeHint: 'Swipe or use arrows to browse',
    bangleCollectionEyebrow: 'Curated Accent Trio',
    bangleCollectionHeading: 'The Bangle Collection',
    bangleCollectionSubtitle:
      'Explore three distinctive bangle styles photographed for pairing with Bengali sarees, festive drapes and celebration looks.',
    accessoriesCrossSellHeading: 'Complete Your Look With',
    accessoriesCrossSellLinks: {
      traditionalSarees: 'Traditional Indian Sarees',
      bengaliSarees: 'Bengali Sarees',
      festiveSarees: 'Festive Sarees',
      adJewellery: 'Trendy AD Jewellery',
      goldPlatedJewellery: 'Gold-Plated Jewellery',
      oxidizedJewellery: 'Oxidized Jewellery',
    },
    categories: {
      'traditional-indian-sarees': {
        title: '1. Traditional Indian Sarees',
        description:
          'Handpicked traditional Indian sarees across Bengali Tant, Jamdani and Baluchari weaves, breathable daily cottons and festive silks for women across traditions.',
        buttonLabel: 'Ask Available Sarees',
      },
      'daily-wear-kurtis': {
        title: '2. Daily-Wear Kurtis',
        description:
          "Thoughtfully tailored women's kurtis offering easy breathability, comfort and everyday style for work or home.",
        buttonLabel: 'Check Designs & Sizes',
      },
      'festive-wear': {
        title: '3. Festive and Occasion Wear',
        description:
          'Timeless sarees, embellished suits and celebration drapes for Durga Puja, Diwali, weddings and family functions.',
        buttonLabel: 'Ask Festive Wear',
      },
      'artificial-jewellery': {
        title: '4. Fashion Jewellery & Accessories',
        description:
          'Explore Trendy AD Jewellery, Gold-Plated Jewellery and Oxidized Jewellery selected to complement sarees, kurtis and festive outfits.',
        buttonLabel: 'Ask Fashion Jewellery',
      },
      'matching-ornaments': {
        title: '5. Matching Ornaments and Accessories',
        description:
          'Complete your look with Bengali Shakha Pola & bindis, cotton dupattas, festive potli bags & clutches, saree pins & hair accessories, and The Bangle Collection.',
        buttonLabel: 'Find Matching Pieces',
      },
      'new-arrivals': {
        title: '6. New Arrivals',
        description:
          'See the newest seasonal sarees, fresh weaves and latest kurti styles arriving at SUJOG.',
        buttonLabel: 'Get Fresh Arrivals',
      },
    },
    products: {
      'saree-1': {
        title: 'Red Handloom Squares Saree',
        tagline: 'Red Handloom Weave',
        description:
          'Classic red handloom-style saree featuring crisp square motifs for traditional daytime and festive wear.',
        badge: 'Handloom Style',
      },
      'saree-2': {
        title: 'Jamdani Cream Magenta Saree',
        tagline: 'Soft Cream & Magenta',
        description:
          'Graceful cream Jamdani-style saree accented with vibrant magenta detailing for morning rituals and family gatherings.',
        badge: 'Jamdani Style',
      },
      'saree-3': {
        title: 'Red Silk Silver Border Saree',
        tagline: 'Rich Red & Silver Border',
        description:
          'Refined red silk-style saree framed with a luminous silver border for pujas, receptions and festive evenings.',
        badge: 'Festive Classic',
      },
      'saree-4': {
        title: 'KTR Cotton Floral Saree',
        tagline: 'Breathable Cotton Floral',
        description:
          'Soft cotton drape patterned with delicate floral motifs for comfortable everyday grace.',
        badge: 'Everyday Wear',
      },
      'kurti-1': {
        title: 'Pure Cotton Indigo Print Kurti Pant Set',
        tagline: '2-Piece Pure Cotton Set',
        description:
          'Deep indigo printed pure cotton kurti paired with matching pants for workdays and casual comfort.',
        badge: 'Office & Daily',
      },
      'kurti-2': {
        title: 'Pure Cotton Block Print White Mustard Kurti',
        tagline: 'Floral Block Print',
        description:
          'Airy white and mustard floral block-print pure cotton kurti suited for warm-weather outings.',
        badge: 'Casual Chic',
      },
      'kurti-3': {
        title: 'Floral Embroidered 3-Piece Set — Cream Pink',
        tagline: 'Embroidered 3-Piece Set',
        description:
          'Soft cream and pink floral embroidered 3-piece set with coordinated dupatta for relaxed elegance.',
        badge: '3-Piece Comfort',
      },
      'kurti-4': {
        title: 'Pure Cotton Aubergine Floral V-Neck Set',
        tagline: '2-Piece V-Neck Cotton',
        description:
          'Rich aubergine pure cotton kurti pant set with floral print detailing and a comfortable V-neckline.',
        badge: 'Versatile',
      },
      'festive-1': {
        title: 'Durga Puja Festive Saree Look',
        tagline: 'Ceremonial Puja Styling',
        description:
          'Traditional festive saree styling curated for Durga Puja mornings, family rituals and joyful celebrations.',
        badge: 'Puja Collection',
      },
      'festive-2': {
        title: 'Jamdani Floral 3-Piece Set — Peach',
        tagline: 'Coordinated 3-Piece Set',
        description:
          'Soft peach Jamdani-style floral 3-piece set with coordinated dupatta for daytime festive gatherings.',
        badge: 'Festive Set',
      },
      'festive-3': {
        title: 'Tasar Beige Saree',
        tagline: 'Refined Neutral Sheen',
        description:
          'Elegant beige Tasar-style saree offering understated lustre for daytime receptions and festive visits.',
        badge: 'Classic Drape',
      },
      'festive-4': {
        title: 'Diwali & Festive Celebration Look',
        tagline: 'Celebration Edit',
        description:
          'Curated festive outfit inspiration styled for Diwali evenings, family hosting and milestone occasions.',
        badge: 'Occasion Special',
      },
      'jewel-1': {
        title: 'Gold-Tone Leaf Necklace Set',
        tagline: 'Fashion Necklace Set',
        description:
          'Delicate gold-tone leaf motif AD fashion necklace set paired with matching earrings for festive sarees and kurtis.',
        badge: 'Trendy AD',
      },
      'jewel-2': {
        title: 'Pink Drop Earrings',
        tagline: 'Lightweight Statement',
        description:
          'Sparkling pink-stone fashion drop earrings that brighten kurtis, festive suits and evening drapes.',
        badge: 'Drop Earrings',
      },
      'jewel-3': {
        title: 'Red AD Necklace Set',
        tagline: 'Matching Earrings Included',
        description:
          'Sparkling red-accent American Diamond fashion necklace set styled for weddings, pujas and celebrations.',
        badge: 'Statement Set',
      },
      'jewel-4': {
        title: 'Green AD Necklace Set',
        tagline: 'Emerald-Tone Accent',
        description:
          'Luminous green-accent AD fashion necklace set designed to coordinate cleanly with ivory, gold and festive sarees.',
        badge: 'Party Ready',
      },
      'ornament-1': {
        title: 'Bengali Shakha Pola & Bindis',
        tagline: 'Traditional & Ceremonial',
        description:
          'Classic white and red bangle pairs shown alongside assorted red bindis for pujas and traditional gatherings.',
        stylingNote:
          'Pair with red-bordered ivory, Jamdani or Tant sarees.',
        occasionNote: 'Durga Puja, Poila Boishakh & family rituals',
        imageAlt:
          'Bengali Shakha Pola & Bindis (SJ-ACC-001) — white and red bangle pairs with assorted red bindis curated at SUJOG Boutique, New Delhi',
        badge: 'Traditional',
      },
      'ornament-2': {
        title: 'Cotton Dupattas',
        tagline: 'Mix & Match Shades',
        description:
          'Lightweight textured dupattas in dusty blue, warm mustard and soft rose with bordered tasseled edges.',
        stylingNote:
          'Drape over solid or printed everyday kurtis for soft contrast.',
        occasionNote: 'Daily wear, workdays & casual outings',
        imageAlt:
          'Cotton Dupattas (SJ-ACC-002) — dusty blue, mustard and rose dupattas with bordered tasseled edges curated at SUJOG Boutique, New Delhi',
        badge: 'Mix & Match',
      },
      'ornament-3': {
        title: 'Festive Potli Bags & Clutches',
        tagline: 'Celebration Essentials',
        description:
          'Emerald floral potli bag with tassel drawstrings alongside an ivory and gold-toned floral box clutch.',
        stylingNote:
          'Coordinate with silk-style sarees, ethnic suits or evening drapes.',
        occasionNote: 'Weddings, receptions & Diwali evenings',
        imageAlt:
          'Festive Potli Bags & Clutches (SJ-ACC-003) — emerald floral potli bag and gold-toned floral clutch curated at SUJOG Boutique, New Delhi',
        badge: 'Festive Edit',
      },
      'ornament-4': {
        title: 'Saree Pins & Hair Accessories',
        tagline: 'Finishing Touches',
        description:
          'Gold-tone floral saree brooch pins, decorative hair comb and hairpins with pearl-style and ruby-tone accents.',
        stylingNote:
          'Secure pleats neatly or finish low buns and half-up hairstyles.',
        occasionNote: 'Weddings, pujas & festive hosting',
        imageAlt:
          'Saree Pins & Hair Accessories (SJ-ACC-004) — gold-tone floral saree pins, decorative hair comb and hairpins curated at SUJOG Boutique, New Delhi',
        badge: 'Essentials',
      },
      'ornament-5': {
        title: 'Designer Shakha Pola',
        tagline: 'The Bangle Collection',
        description:
          'Deep red and cream-white bangle pairs accented with raised gold-tone diamond motifs and subtle leaf details.',
        stylingNote:
          'Pair alongside traditional white-and-red or gold-bordered Bengali sarees.',
        occasionNote: 'Durga Puja, Lakshmi Puja & traditional family ceremonies',
        imageAlt:
          'Designer Shakha Pola (SJ-ACC-005) — red and white bangle pairs with raised gold-tone diamond motifs curated at SUJOG Boutique, New Delhi',
        badge: 'Bangle Edit',
      },
      'ornament-6': {
        title: 'Gold-Tone Floral Bangles',
        tagline: 'The Bangle Collection',
        description:
          'Coordinated trio of brushed gold-tone bangles featuring two floral-patterned bands flanking a wider center band with fine dark borders.',
        stylingNote:
          'Wear solo as a refined trio or layer beside red, maroon or silk-style sarees.',
        occasionNote: 'Festive gatherings, daytime receptions & dinner invitations',
        imageAlt:
          'Gold-Tone Floral Bangles (SJ-ACC-006) — trio of matte brushed gold-tone floral bangles curated at SUJOG Boutique, New Delhi',
        badge: 'Bangle Edit',
      },
      'ornament-7': {
        title: 'Red & Gold Scroll Bangles',
        tagline: 'The Bangle Collection',
        description:
          'Statement stack of deep maroon and crimson bangles accented with raised gold-tone scroll motifs, diagonal stripes and diamond details.',
        stylingNote:
          'Coordinate with Baluchari, Banarasi-style, Jamdani or rich festive sarees.',
        occasionNote: 'Weddings, Karwa Chauth, Kali Puja & Diwali celebrations',
        imageAlt:
          'Red & Gold Scroll Bangles (SJ-ACC-007) — maroon and crimson bangle stack with gold-tone scroll motifs curated at SUJOG Boutique, New Delhi',
        badge: 'Bangle Edit',
      },
      'SJ-SHW-001': {
        title: 'Red & Black Shantiniketan Woollen Kantha Shawl',
        tagline: 'SJ-SHW-001 · Pure Woollen Kantha Shawl',
        collectionLabel: 'Pure Woollen Kantha & Patchwork Shawls',
        description:
          'A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a red and black colour combination.',
        imageAlt:
          'Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
        additionalAlts: [
          'Red & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-001) flat-lay view showing full handcrafted Kantha and patchwork layout',
        ],
        badge: 'New Arrival',
      },
      'SJ-SHW-002': {
        title: 'Mustard & Black Shantiniketan Woollen Kantha Shawl',
        tagline: 'SJ-SHW-002 · Pure Woollen Kantha Shawl',
        collectionLabel: 'Pure Woollen Kantha & Patchwork Shawls',
        description:
          'A pure woollen shawl featuring handcrafted Kantha stitching and patchwork artwork from Shantiniketan in a mustard and black colour combination.',
        imageAlt:
          'Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) modelled showing handcrafted Kantha stitch and patchwork artwork at SUJOG Boutique',
        additionalAlts: [
          'Mustard & Black Shantiniketan Woollen Kantha Shawl (SJ-SHW-002) draped view highlighting mustard and black Kantha patchwork borders',
        ],
        badge: 'New Arrival',
      },
      'SJ-CPL-001': {
        title: 'Mustard & Black Handcrafted Chariot Couple Set',
        tagline: 'SJ-CPL-001 · Coordinated Saree & Panjabi',
        collectionLabel: 'Handcrafted Kolkata Couple Sets',
        description:
          "A coordinated traditional saree and men's Panjabi featuring handcrafted Kolkata-inspired chariot artwork from Shantiniketan.",
        sizingNote: 'Panjabi sizes: 40 and 42. Custom sizing available on enquiry.',
        imageAlt:
          "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) showing coordinated saree and men's Bengali Panjabi with Shantiniketan artwork at SUJOG Boutique",
        additionalAlts: [
          "Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) flat-lay showing the full coordinated saree and men's Panjabi set",
          'Mustard & Black Handcrafted Chariot Couple Set (SJ-CPL-001) close-up craftsmanship detail of handcrafted Kolkata-inspired chariot artwork',
        ],
        badge: 'New Arrival',
      },
      'SJ-CPL-002': {
        title: 'Handcrafted Kolkata Heritage Couple Set',
        tagline: 'SJ-CPL-002 · Coordinated Saree & Panjabi',
        collectionLabel: 'Handcrafted Kolkata Couple Sets',
        description:
          "A coordinated traditional saree and men's Panjabi featuring Kolkata-inspired handcrafted artwork from Shantiniketan.",
        sizingNote: 'Panjabi sizes: 40 and 42. Custom sizing available on enquiry.',
        imageAlt:
          "Handcrafted Kolkata Heritage Couple Set (SJ-CPL-002) showing coordinated saree and men's Bengali Panjabi with Shantiniketan heritage artwork at SUJOG Boutique",
        badge: 'New Arrival',
      },
      'SJ-TNT-001': {
        title: 'Red & Ivory Hand-Painted Dhonekhali Taant Saree',
        tagline: 'SJ-TNT-001 · Hand-Painted Dhonekhali Taant',
        collectionLabel: 'Hand-Painted Dhonekhali Taant Sarees',
        description:
          'A traditional Dhonekhali Taant saree featuring handcrafted fabric painting from Shantiniketan, with red paisley motifs and an ivory colour palette.',
        imageAlt:
          'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) modelled with Shantiniketan hand-painted red paisley motifs at SUJOG Boutique',
        additionalAlts: [
          'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) flat-lay view showing full ivory body, red border and paisley pallu artwork',
          'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) craftsmanship close-up of hand-painted red paisley motifs from Shantiniketan',
          'Red & Ivory Hand-Painted Dhonekhali Taant Saree (SJ-TNT-001) lifestyle drape view showing elegant traditional styling',
        ],
        badge: 'New Arrival',
      },
      'new-1': {
        title: 'Banarasi Linen Mint Navy Saree',
        tagline: 'Mint & Navy Drape',
        description:
          'Fresh mint-toned Banarasi linen-style saree contrasted with a rich navy border for modern elegance.',
        badge: 'Fresh Arrival',
      },
      'new-2': {
        title: 'Pure Cotton Crimson Batik-Style Set',
        tagline: '2-Piece Cotton Set',
        description:
          'Vibrant crimson pure cotton kurti pant set featuring batik-style patterning for easy everyday wear.',
        badge: 'New Season',
      },
      'new-3': {
        title: 'Jamdani Ivory Teal Saree',
        tagline: 'Ivory & Teal Palette',
        description:
          'Refined ivory Jamdani-style saree highlighted with calm teal accents for daytime functions.',
        badge: 'Featured Edit',
      },
      'new-4': {
        title: 'Green AD Necklace Set — Styled Look',
        tagline: 'Model View',
        description:
          'See how our sparkling emerald-tone AD fashion necklace set drapes gracefully with festive attire.',
        badge: 'Trendy Ethnic',
      },
    },
    bottomCta: {
      heading: 'See, Feel and Find the Right Choice',
      subtitlePrefix: 'Visit',
      subtitleSuffix:
        'to explore our collections in person and receive friendly assistance in selecting styles that suit your preferences, occasion and budget.',
      directionsBtn: 'Get Directions',
      contactUsBtn: 'Contact Us',
      addressCountry: `${siteConfig.address.fullText}, ${siteConfig.address.country}`,
    },
  },
  categoryTemplateChrome: {
    curatedByLine: 'Personally Curated by Sutapa · Mahavir Enclave, New Delhi',
    visitStoreLink: 'Visit Store',
    viewInCollectionLink: 'View in Collection',
    taxonomyEyebrow: 'Weaves & Regional Traditions',
    taxonomyHeading: 'Traditional Weaves & Specialist Saree Styles',
    taxonomyNote:
      'Traditional Indian Sarees is our main saree umbrella, with Bengali weaves as an enduring boutique specialism and room for additional regional traditions.',
    browseStyleLink: 'Browse Style',
    enquireWhatsAppBtn: 'Enquire on WhatsApp',
    taxonomyGroups: {
      'Specialist Focus': 'Specialist Focus',
      'Core Drapes': 'Core Drapes',
      'Future Specialist Expansion': 'Future Specialist Expansion',
    },
    taxonomyNodes: {
      'bengali-sarees': {
        name: 'Bengali Sarees',
        summary:
          'Rooted in SUJOG’s heritage — classic handloom Tant weaves, ceremonial red-white pairings and seasonal Puja favourites.',
      },
      'dhakai-jamdani': {
        name: 'Dhakai Jamdani',
        summary:
          'Fine, airy weaves with delicate floral motifs suited for morning rituals, family gatherings and festive grace.',
      },
      'tant-sarees': {
        name: 'Tant Sarees',
        summary:
          'Crisp, lightweight Bengali cotton handloom drapes cherished across Delhi summers and everyday traditional wear.',
      },
      'tussar-silk': {
        name: 'Tussar & Festive Silks',
        summary:
          'Richly bordered silk drapes and natural-textured Tussar picks curated for weddings, receptions and evening celebrations.',
      },
      'cotton-sarees': {
        name: 'Everyday Cotton Sarees',
        summary:
          'Breathable soft cotton and easy-drape sarees chosen for comfortable all-day wear at work, home and visits.',
      },
      'regional-indian-weaves': {
        name: 'Regional Indian Weaves (Expanding)',
        summary:
          'Our catalogue taxonomy is structured to welcome dedicated regional weaves — such as Banarasi Linen and Mangalagiri Sarees — as collections expand. Ask Sutapa on WhatsApp for current arrivals.',
      },
    },
    guideAssistHeading: 'Need Personalised Suggestions from Sutapa?',
    guideAssistBody:
      'Share your occasion, preferred colours or fabric comfort on WhatsApp for curated photographs and prices.',
    pairingAssistHeading: 'Need help completing your look?',
    pairingAssistBody:
      'Ask Sutapa for matching jewellery and personalised styling suggestions.',
    pairingAssistBtn: 'Ask for Matching Styling',
    faqEyebrow: 'Helpful Answers',
    faqMoreQuestionBtn: 'Have Another Question? Ask Sutapa on WhatsApp',
    visitEyebrow: 'Visit Our Boutique',
    visitHeadingPrefix: 'Visit',
    visitHeadingSuffix: 'Boutique in Mahavir Enclave, Delhi',
    addressCardLabel: 'Boutique Address',
    timingsCardLabel: 'Store Timings',
    openingHoursFull: siteConfig.openingHours,
    visitPageBtn: 'Visit Page',
  },
  categories: {
    'traditional-indian-sarees': {
      eyebrow: 'Traditional Indian Sarees · Mahavir Enclave, New Delhi',
      h1: 'Traditional Indian Sarees in Delhi',
      intro:
        'Explore handpicked traditional Indian sarees at SUJOG Boutique — bringing together festive silk drapes, breathable daily cottons and our dedicated Bengali Sarees collection. Message Sutapa on WhatsApp for available colours and prices.',
      primaryCtaLabel: 'Get Saree Photos on WhatsApp',
      primaryCtaAriaLabel:
        'Get latest Traditional Indian Sarees designs, colours and prices from Sutapa on WhatsApp',
      categoryName: 'Traditional Indian Sarees',
      secondaryLinkLabel: 'Explore Bengali Sarees',
      heroImageAlt:
        'Traditional Indian sarees curated by Sutapa at SUJOG Boutique in Mahavir Enclave, New Delhi',
      overviewEyebrow: 'Curated Saree Categories',
      overviewHeading: 'Graceful Sarees for Every Tradition & Occasion',
      overviewBody:
        'Because our boutique stock updates regularly, these photographs highlight our signature style rather than a fixed catalogue. Share your occasion and Sutapa will send currently available drapes and prices.',
      highlights: {
        'festive-silk-sarees': {
          title: 'Festive & Wedding Silk Sarees',
          tag: 'Silk & Zari Borders',
          description:
            'Lustrous silk drapes, refined zari borders and Tussar-inspired picks selected for weddings, receptions, Diwali and milestone celebrations.',
          imageAlt:
            'Traditional Indian silk and festive occasion sarees at SUJOG Boutique',
        },
        'bengali-sarees-specialism': {
          title: 'Bengali Sarees (Jamdani, Tant & Garad)',
          tag: 'Heritage Specialism',
          description:
            'Explore our dedicated Bengali Sarees page featuring authentic Bengali Tant cottons, delicate Jamdani weaves and ceremonial Puja classics.',
          imageAlt:
            'Handwoven Bengali Tant and Jamdani sarees curated within Traditional Indian Sarees at SUJOG Boutique',
        },
        'everyday-cotton-sarees': {
          title: 'Everyday Cotton & Lightweight Drapes',
          tag: 'All-Day Breathability',
          description:
            'Soft cotton and airy contemporary drapes chosen for effortless movement, gentle textures and comfortable wear through Delhi seasons.',
          imageAlt:
            'Lightweight breathable everyday sarees and comfortable ethnic textiles at SUJOG Boutique',
        },
      },
      guideEyebrow: 'Choosing the Right Saree',
      guideHeading: 'Personal Guidance for Your Occasion & Comfort',
      guideBody:
        'Every drape feels different in hand. Compare lightweight cottons, delicate weaves and festive borders comfortably in our boutique or ask Sutapa for current photographs and short videos before visiting.',
      guideCards: [
        {
          title: 'Daytime Rituals & Warm Afternoons',
          subtitle: 'Cotton, Tant & Jamdani',
          description:
            'Choose breathable handloom cottons, Tant sarees or delicate Jamdani weaves when you want crisp structure without heavy weight.',
        },
        {
          title: 'Weddings, Receptions & Festive Evenings',
          subtitle: 'Silk, Tussar & Rich Borders',
          description:
            'Select lustrous silk weaves and classic gold or crimson borders that hold their grace through family ceremonies and evening gatherings.',
        },
        {
          title: 'Office Wear & Everyday Elegance',
          subtitle: 'Soft Cottons & Subtle Prints',
          description:
            'Opt for easy-pleat cottons and pastel tones suited for long hours, comfortable movement and understated daily elegance.',
        },
      ],
      pairingEyebrow: 'Complete Your Look',
      pairingHeading: 'Pair Your Saree with AD Jewellery & Personal Styling',
      pairingBody:
        'Coordinate your saree with sparkling Trendy AD Fashion Jewellery or explore styling inspiration directly with Sutapa.',
      crossLinks: [
        {
          title: 'Trendy AD Jewellery',
          description:
            'Sparkling American Diamond fashion necklace sets, jhumkas and bangles chosen to complement silk and cotton sarees.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Style with Sutapa',
          description:
            'Watch Sutapa share saree draping looks, colour pairings and festive styling ideas before messaging on WhatsApp.',
          ctaLabel: 'Explore Style with Sutapa',
        },
        {
          title: 'Wedding Guest Sarees Guide',
          description:
            'Explore saree and outfit styling suggestions for Haldi, Mehendi, Sangeet, Wedding Ceremonies and Receptions.',
          ctaLabel: 'Explore Wedding Guest Sarees',
        },
        {
          title: 'Festive Sarees & Outfits',
          description:
            'Evergreen saree, kurti and AD jewellery styling across Diwali, Durga Puja, Karwa Chauth, Navratri and Indian festivals.',
          ctaLabel: 'Explore Festive Sarees',
        },
        {
          title: 'Saree & Jewellery Matching Guide',
          description:
            'Match silk, cotton and Jamdani sarees by colour and blouse neckline with Trendy AD Jewellery.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About Our Sarees',
      faqs: [
        {
          question:
            'What types of traditional Indian sarees are available at SUJOG Boutique?',
          answer:
            'SUJOG curates traditional Indian sarees across silk and festive drapes, everyday breathable cotton sarees, and our heritage specialism of Bengali weaves including Tant, Dhakai Jamdani and Garad sarees. Current availability changes regularly, so please message Sutapa on WhatsApp for latest photographs.',
        },
        {
          question:
            'Do you welcome women looking for non-Bengali traditional and festive sarees?',
          answer:
            'Yes. While Bengali Sarees remain a cherished part of SUJOG’s heritage, our boutique serves women across Indian communities with silk sarees, festive weaves, linen blends and comfortable everyday cotton sarees suited for weddings, pujas, Karva Chauth, Diwali and family celebrations.',
        },
        {
          question:
            'How can I check available saree colours, photographs and prices?',
          answer:
            'Simply click "Get Latest Saree Designs on WhatsApp" on this page to message Sutapa directly. She shares current boutique photographs, short videos and prices based on your occasion and preference.',
        },
        {
          question: 'Can I match jewellery with my saree at the same boutique?',
          answer:
            'Yes. You can pair your saree with our Trendy AD, Gold-Plated and Oxidized Fashion Jewellery in-store or over WhatsApp so colours, borders and neckpieces coordinate smoothly.',
        },
        {
          question: 'Can I visit the store in Mahavir Enclave to feel the fabrics first?',
          answer: `Of course. We are located at ${siteConfig.address.fullText} and are open ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}).`,
        },
        {
          question: 'How do cotton and silk sarees typically differ for styling?',
          answer:
            'Cotton sarees are often chosen for crisp structure and daytime versatility, while silk sarees typically offer natural sheen and fluid drape for festive or evening occasions. Actual comfort, breathability and durability vary by weave density, fibre composition (pure vs blended), finishing and blouse construction.',
        },
        {
          question: 'Is there one universal washing method for every saree?',
          answer:
            'No. Always check product-specific care instructions or confirm with the seller before cleaning. Delicate silks, zari work and heavily embellished drapes are commonly suited to professional dry cleaning, while some cotton weaves may tolerate gentle washing depending on dye fastness and weave.',
        },
      ],
      educationalSections: [
        {
          id: 'cotton-vs-silk',
          eyebrow: 'Fabric Selection Guide',
          heading: 'Cotton vs Silk Sarees: Key Differences to Consider',
          intro:
            'Choosing between cotton, silk and blended sarees depends on the occasion, climate, desired drape and care preference. Pure fibres behave differently from cotton-silk or synthetic blends.',
          items: [
            {
              subtitle: 'Everyday & Crisp Structure',
              title: 'Cotton Sarees',
              points: [
                'Fibre characteristics: Natural cellulose fibre; pure cotton feels matte and breathable in lighter weaves, though cotton blends can feel smoother or less prone to creasing.',
                'Typical drape and feel: Often holds pleats neatly with a crisp, structured silhouette depending on yarn count, starching and finishing.',
                'Weather & seasonal suitability: Widely preferred in warm or humid weather when woven lightly; heavier or densely woven cottons may feel warmer.',
                'Styling & occasions: Versatile for daytime outings, work settings, small family gatherings and festive morning pujas.',
                'General care: Follow product-specific instructions; some cottons suit gentle separate washing while deep dyes or ornate borders may benefit from colour-safe precautions or professional cleaning.',
              ],
            },
            {
              subtitle: 'Luminous & Occasion-Ready',
              title: 'Silk & Silk-Blend Sarees',
              points: [
                'Fibre characteristics: Natural protein fibre known for lustre and strength; silk blends mix silk with cotton or other fibres to adjust weight, sheen and upkeep.',
                'Typical drape and feel: Commonly offers fluid fall, soft lustre and rich border definition, though stiffness varies across weave types.',
                'Weather & seasonal suitability: Often favoured for cooler evenings, indoor celebrations and winter weddings; lighter silk blends can adapt well to transitional weather.',
                'Styling & occasions: Suited to weddings, receptions, evening pujas and milestone family celebrations paired with appropriate fashion jewellery.',
                'General care: Avoid rough home washing on delicate silks, zari or embellishments; professional dry cleaning is commonly recommended where specified.',
              ],
            },
          ],
          note:
            'Textile Note: Comfort, breathability, sheen and durability are never identical across all cottons or all silks—they depend on exact fibre composition (pure vs blend), weave density, finishing and garment construction. Ask on WhatsApp to confirm details for a specific saree.',
          link: {
            label: 'Explore Bengali Weaves & Tant / Jamdani Guide',
            href: '/bengali-sarees',
          },
        },
        {
          id: 'saree-care-storage',
          eyebrow: 'Garment Preservation',
          heading: 'General Saree Care & Storage Guidance',
          intro:
            'There is no single washing or cleaning method that suits every Indian saree. Use the practical guidelines below alongside product-specific instructions and seller advice.',
          items: [
            {
              title: 'Cleaning & Washing Precautions',
              points: [
                'Always check garment-specific care instructions or ask the seller before the first wash.',
                'Separate deep or contrasting borders when washing cottons that are cleared for gentle home care; test cautiously if colourfastness is unconfirmed.',
                'Seek professional dry cleaning for delicate silks, heavily embellished pieces or sarees with zari borders where recommended.',
              ],
            },
            {
              title: 'Zari, Borders & Sun Protection',
              points: [
                'Avoid spraying perfume, deodorant or water directly onto zari borders, delicate weaves or metallic accents.',
                'Keep sarees out of prolonged direct sunlight during drying and storage to help reduce fading risk.',
                'Iron cautiously from the reverse side using a protective press cloth and temperature suitable for the fibre.',
              ],
            },
            {
              title: 'Folding, Refolding & Dry Storage',
              points: [
                'Air worn sarees gently in the shade before folding them away so residual moisture dissipates.',
                'Store in a clean, dry, breathable cupboard or cloth cover (such as soft muslin or cotton) rather than trapping moisture in sealed damp spaces.',
                'Refold delicate silk and zari sarees periodically along different lines to reduce stress along fixed creases.',
              ],
            },
          ],
          link: {
            label: 'Explore Saree Styling & Fabric Guides on Style with Sutapa',
            href: '/style-with-sutapa',
          },
        },
      ],
      visitIntro:
        'Visit our neighbourhood boutique in Mahavir Enclave to see sarees in natural light, compare fabric softness in person and discuss styling freely with Sutapa.',
    },
    kurtis: {
      eyebrow: "Women's Kurtis · Comfortable Everyday Styles",
      h1: "Stylish Women's Kurtis in Delhi",
      intro:
        'Discover comfortable cotton kurtis, graceful printed styles and easy everyday silhouettes personally curated by Sutapa at SUJOG Boutique — made for workdays, neighbourhood visits, casual outings and relaxed festive mornings. Browse our showcase and confirm current sizes and colours on WhatsApp.',
      primaryCtaLabel: 'Check Latest Designs, Sizes & Prices',
      primaryCtaAriaLabel:
        "Check latest women's kurti designs, sizes and prices with Sutapa on WhatsApp",
      categoryName: "Women's Kurtis",
      secondaryLinkLabel: 'Explore Cotton Kurtis',
      heroImageAlt:
        "Stylish cotton and printed women's kurtis hung neatly at SUJOG Boutique in Mahavir Enclave, New Delhi",
      overviewEyebrow: 'Kurti Styles Curated at SUJOG',
      overviewHeading: 'Everyday Comfort Meets Composed Style',
      overviewBody:
        'From crisp straight cotton kurtis for office routines to flared A-line prints and coordinated kurti-dupatta sets, boutique racks refresh continually — message Sutapa for current sizes and photographs.',
      highlights: {
        'everyday-cotton-kurtis': {
          title: 'Everyday Cotton Straight Kurtis',
          tag: 'Office & Daily Wear',
          description:
            'Breathable straight-cut cotton kurtis with clean necklines and subtle thread accents built for comfortable movement throughout the day.',
          imageAlt:
            'Everyday cotton straight kurtis curated for office and daily comfort at SUJOG Boutique',
        },
        'printed-a-line-kurtis': {
          title: 'Printed & Flared A-Line Kurtis',
          tag: 'Casual Elegance',
          description:
            'Easy-draping printed A-line and relaxed Anarkali cuts crafted for shopping trips, family visits and warm-weather gatherings.',
          imageAlt:
            'Printed A-line everyday kurtis at SUJOG Boutique, Mahavir Enclave, Delhi',
        },
        'festive-kurti-sets': {
          title: 'Festive Kurti & Dupatta Ensembles',
          tag: 'Occasion Ready',
          description:
            'Embellished kurti sets paired with coordinated dupattas when you want festive polish with effortless comfort.',
          imageAlt: 'Festive embellished kurti and dupatta ensembles at SUJOG Boutique',
        },
      },
      guideEyebrow: 'Fit & Fabric Selection',
      guideHeading: 'Choosing Your Preferred Fit, Cut & Pairing',
      guideBody:
        'Because kurti comfort depends on cut and fabric fall, we confirm current designs and size availability individually on WhatsApp and welcome comfortable in-store trials.',
      guideCards: [
        {
          title: 'Work & Daily Routine Cuts',
          subtitle: 'Straight Fits & Breathable Cotton',
          description:
            'Structured straight kurtis pair cleanly with trousers, palazzos or leggings and remain composed across busy mornings and commutes.',
        },
        {
          title: 'Relaxed Casual & Home Comfort',
          subtitle: 'A-Line & Soft Prints',
          description:
            'Soft printed and A-line kurtis give gentle flare and airflow during Delhi summers while looking neat for impromptu guests.',
        },
        {
          title: 'Quick Size & Colour Check',
          subtitle: 'Direct WhatsApp Confirmation',
          description:
            'Message Sutapa with your usual preferred size and favourite colours to receive photos of what is currently available on the rack.',
        },
      ],
      pairingEyebrow: 'Complete Your Outfit',
      pairingHeading: 'Style Your Kurtis with AD Jewellery & Handloom Dupattas',
      pairingBody:
        'Pair a simple cotton kurti with sparkling AD studs, a contrasting cotton dupatta or explore our traditional Indian sarees for special occasions.',
      crossLinks: [
        {
          title: 'Trendy AD Jewellery',
          description:
            'Add subtle everyday sparkle with lightweight American Diamond fashion earrings and delicate pendants.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Traditional Indian Sarees',
          description:
            'Explore festive silk sarees, Bengali Tant, Jamdani and breathable daily cotton sarees at SUJOG.',
          ctaLabel: 'Explore Sarees',
        },
        {
          title: 'Matching Ornaments & Dupattas',
          description:
            'Mix and match handwoven cotton dupattas, potlis and accessories to refresh everyday kurtis.',
          ctaLabel: 'Explore Accessories',
        },
        {
          title: 'Festive Sarees & Kurtis',
          description:
            'Browse seasonal celebration dressing for Raksha Bandhan, Basanta Utsav, Diwali, Navratri and family pujas.',
          ctaLabel: 'Explore Festive Collection',
        },
        {
          title: 'Kurti & Jewellery Matching Guide',
          description:
            'See lightweight Trendy AD studs, drops and bangles paired cleanly with office, printed and festive kurtis.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: "Frequently Asked Questions About Women's Kurtis",
      faqs: [
        {
          question: 'What types of kurtis does SUJOG Boutique offer?',
          answer:
            'We curate comfortable everyday cotton straight kurtis, printed A-line kurtis, relaxed Anarkali cuts, embroidered cotton tunics and coordinated festive kurti-dupatta sets.',
        },
        {
          question:
            'How do I know which sizes and colours are currently available?',
          answer:
            'Tap "Check Latest Designs, Sizes & Prices" to WhatsApp Sutapa with your preferred size or fit. She will share current photographs and available options directly.',
        },
        {
          question:
            'Do you carry kurtis suitable for office and daily wear in Delhi weather?',
          answer:
            'Yes. Breathable everyday cottons and composed straight or A-line cuts for work and daily comfort are core to our kurti curation.',
        },
        {
          question:
            'Can I pair my kurtis with matching jewellery or dupattas at SUJOG?',
          answer:
            'Yes, you can explore handwoven cotton dupattas and Trendy AD Fashion Jewellery right alongside our kurtis for complete coordination.',
        },
        {
          question:
            'Can I visit the Mahavir Enclave boutique to check fabric softness and fit?',
          answer: `Yes, please visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
        },
      ],
      educationalSections: [
        {
          id: 'everyday-vs-occasion-kurtis',
          eyebrow: 'Styling & Selection Guide',
          heading: 'Everyday vs Occasion-Wear Kurtis & Seasonal Styling',
          intro:
            'Choosing a kurti silhouette and accessory pairing depends on where you are wearing it, the season and how relaxed or dressed-up you want the look to feel.',
          items: [
            {
              subtitle: 'Daily & Office Wear',
              title: 'Everyday & Work-Ready Kurtis',
              points: [
                'Silhouettes & styling: Clean straight cuts, subtle prints and comfortable lengths pair neatly with straight pants, palazzos or light dupattas for work and daily errands.',
                'Jewellery pairing: Compact studs, small drops or understated oxidized earrings keep the neckline uncluttered through long work hours.',
                'Seasonal tip: Lighter weaves suit warmer months; in cooler weather, layer easily under a shawl, light cardigan or structured dupatta.',
              ],
            },
            {
              subtitle: 'Festive & Family Gatherings',
              title: 'Occasion-Wear Kurtis & Sets',
              points: [
                'Silhouettes & styling: Richer hues, textured borders, flared cuts or coordinated 3-piece sets feel elevated for pujas, lunches and evening celebrations.',
                'Jewellery pairing: Statement jhumkas, delicate Trendy AD sets or warm Gold-Plated necklaces frame festive necklines without overwhelming embroidery.',
                'Seasonal tip: Choose airy silhouettes for daytime celebrations and deeper tones or layered dupattas for cooler festive evenings.',
              ],
            },
          ],
          link: {
            label: 'Explore Cotton Kurtis & General Care Guidance',
            href: '/cotton-kurtis',
          },
        },
      ],
      visitIntro:
        'Stop by our Mahavir Enclave boutique to feel cotton weaves in person, compare cuts comfortably and get personal guidance from Sutapa.',
    },
    'american-diamond-jewellery': {
      eyebrow: 'Trendy AD Fashion Jewellery · SUJOG Boutique, Delhi',
      h1: 'Trendy American Diamond Jewellery in Delhi',
      intro:
        'Discover sparkling American Diamond fashion jewellery at SUJOG Boutique — curated to pair gracefully with sarees, festive kurtis and wedding outfits without feeling heavy. Ask Sutapa on WhatsApp for available sets and prices.',
      primaryCtaLabel: 'Get AD Jewellery Photos',
      primaryCtaAriaLabel:
        'Explore Trendy AD Jewellery designs and prices with Sutapa on WhatsApp',
      categoryName: 'Trendy AD Jewellery',
      secondaryLinkLabel: 'Browse in Collection',
      heroImageAlt:
        'Trendy AD Jewellery — sparkling American Diamond fashion jewellery curated at SUJOG Boutique in New Delhi',
      heroFallbackBadge: 'Fashion Jewellery Curation',
      heroFallbackTitle: 'Trendy AD Jewellery Showcase',
      heroFallbackSubtitle:
        'Authentic AD fashion jewellery photographs are showcased below and shared directly by Sutapa on WhatsApp when you enquire.',
      overviewEyebrow: 'Fashion Jewellery Styles',
      overviewHeading: 'Sparkling AD Fashion Jewellery for Every Outfit',
      overviewBody:
        'Our Trendy AD Jewellery range consists of curated artificial fashion jewellery crafted with sparkling American Diamond stones — chosen for weddings, cocktail evenings, Pujas and elevated everyday kurtis.',
      highlights: {
        'ad-necklace-sets': {
          title: 'AD Chokers & Necklace Sets',
          tag: 'Fashion Neckpieces',
          description:
            'Delicate and statement American Diamond fashion necklaces paired with coordinated earrings to highlight saree borders and festive necklines.',
        },
        'ad-earrings-jhumkas': {
          title: 'Sparkling AD Earrings & Drops',
          tag: 'Lightweight Statement',
          description:
            'Versatile studs, floral drops and elongated chandelier earrings that brighten cotton kurtis, evening receptions and family get-togethers.',
        },
        'ad-bangles-bracelets': {
          title: 'Festive & Reception AD Sets',
          tag: 'Complete Styling',
          description:
            'Coordinated red, green, champagne and clear stone-accented fashion jewellery sets selected to pair gracefully with silk sarees and celebratory drapes.',
        },
      },
      guideEyebrow: 'Styling & Care Guidance',
      guideHeading: 'How to Pair & Care for Your AD Fashion Jewellery',
      guideBody:
        'All American Diamond pieces at SUJOG are fashion jewellery curated for visual brilliance and comfortable wear. A few thoughtful habits keep their shine clear across celebrations.',
      guideCards: [
        {
          title: 'Pair with Sarees & Weddings',
          subtitle: 'Rich Silk, Organza & Festive Drapes',
          description:
            'Share a photograph of your saree on WhatsApp so Sutapa can hold AD necklaces and earrings alongside similar tones and borders before you choose.',
        },
        {
          title: 'Elevate Cotton & Festive Kurtis',
          subtitle: 'Subtle Drops & Delicate Sets',
          description:
            'Lightweight AD earrings or a sleek fashion pendant add instant polish to office-to-evening kurtis without overpowering the print.',
        },
        {
          title: 'Simple Fashion Jewellery Care',
          subtitle: 'Store Dry & Wear Last',
          description:
            'Apply perfume or hairspray before wearing fashion jewellery, wipe gently with a soft dry cloth after use and store pieces individually away from moisture.',
        },
      ],
      pairingEyebrow: 'Cross-Category Discovery',
      pairingHeading: 'Complete Your Look',
      pairingBody:
        'Pair your Trendy AD Jewellery with curated sarees, festive edits and kurtis — or explore our practical styling guide for effortless coordination.',
      crossLinks: [
        {
          title: 'Traditional Indian Sarees',
          description:
            'Discover festive silk, Bengali Jamdani, Tant and cotton sarees to pair with matching AD jewellery.',
          ctaLabel: 'Explore Sarees',
        },
        {
          title: 'Festive Sarees',
          description:
            'Coordinate sparkling AD necklace sets and drop earrings with Diwali, Durga Puja, Karwa Chauth and Kali Puja looks.',
          ctaLabel: 'Explore Festive Sarees',
        },
        {
          title: 'Bengali Sarees',
          description:
            'Pair Jamdani, Tant and Baluchari Bengali sarees with warm champagne, red or clear AD fashion pieces.',
          ctaLabel: 'Explore Bengali Sarees',
        },
        {
          title: "Women's Kurtis",
          description:
            'Explore breathable cotton, printed and 3-piece kurti sets that style effortlessly with lightweight AD earrings.',
          ctaLabel: 'Explore Kurtis',
        },
        {
          title: 'Gold-Plated Jewellery',
          description:
            'Browse classic gold-plated necklace sets, floral jhumkas and lattice bangles for traditional Puja and wedding styling.',
          ctaLabel: 'Explore Gold-Plated Jewellery',
        },
        {
          title: 'Oxidized Jewellery',
          description:
            'Discover artisanal oxidized-finish statement sets with vibrant enamel-style accents suited to cotton sarees and kurtis.',
          ctaLabel: 'Explore Oxidized Jewellery',
        },
        {
          title: 'Saree and Jewellery Matching Guide',
          description:
            'Match sarees and kurtis by fabric, colour and neckline—or share an outfit photo with Sutapa for ideas.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About AD Fashion Jewellery',
      faqs: [
        {
          question: 'Is AD jewellery real diamond or fashion jewellery?',
          answer:
            'Trendy American Diamond (AD) fashion jewellery at SUJOG Boutique is designed to add sparkle to traditional and contemporary outfits. It is curated as stylish, accessible artificial fashion jewellery rather than genuine diamond or precious-metal jewellery.',
        },
        {
          question:
            'Can I see photographs of current AD jewellery designs and prices on WhatsApp?',
          answer:
            'Yes. Click "Explore AD Jewellery on WhatsApp" and share whether you are looking for necklace sets, earrings or bangles, along with the outfit colour or occasion.',
        },
        {
          question: 'Do you help match AD jewellery with my saree or kurti?',
          answer:
            'Yes, Sutapa personally helps match fashion jewellery to your saree border, kurti neckline and function timing — either on WhatsApp or when you bring your outfit to the boutique.',
        },
        {
          question:
            'Are AD jewellery pieces suitable for weddings and festive occasions?',
          answer:
            'Yes. We curate sparkly fashion necklace sets, statement earrings and bangles well suited for weddings, receptions, Puja evenings and family functions.',
        },
        {
          question: 'Where can I view AD jewellery in person in Delhi?',
          answer: `You can browse our fashion jewellery at ${siteConfig.address.fullText} (${siteConfig.hours.days}, ${siteConfig.hours.sessionsAnd}).`,
        },
      ],
      educationalSections: [
        {
          id: 'compare-jewellery-finishes',
          eyebrow: 'Compare Finishes',
          heading: 'Comparing Trendy AD, Gold-Plated & Oxidized Jewellery',
          intro:
            'Not sure whether crystal sparkle, warm gold-tone lustre or oxidized contrast suits your outfit best? See our full side-by-side comparison and styling guide.',
          items: [
            {
              title: 'Explore the 3-Way Fashion Jewellery Guide',
              points: [
                'Compare typical appearance, outfit pairings, occasion suitability, styling preferences and general care across Trendy AD, Gold-Plated and Oxidized Jewellery in one place.',
              ],
            },
          ],
          link: {
            label: 'Open Fashion Jewellery Comparison',
            href: '/saree-jewellery-matching-guide#jewellery-comparison',
          },
        },
      ],
      visitIntro:
        'Visit our Mahavir Enclave boutique to see stone sparkle under natural light and match AD fashion jewellery directly alongside your favourite saree or kurti.',
    },
    'gold-plated-jewellery': {
      eyebrow: 'Gold-Plated Jewellery · SUJOG Boutique, Delhi',
      h1: 'Gold-Plated Jewellery in Delhi',
      intro:
        'Explore warm gold-plated fashion jewellery at SUJOG Boutique — curated necklace sets, floral jhumkas, lattice bangles and beaded harams crafted to complement traditional Indian sarees and festive wear. Message Sutapa on WhatsApp for actual product photographs, availability and prices.',
      primaryCtaLabel: 'Explore Gold-Plated Jewellery',
      primaryCtaAriaLabel:
        'Explore Gold-Plated Jewellery designs, availability and prices with Sutapa on WhatsApp',
      categoryName: 'Gold-Plated Jewellery',
      secondaryLinkLabel: 'Browse All Jewellery',
      heroImageAlt:
        'Cream Bead Floral Necklace Set (SJ-GLJ-008) — Gold-Plated Jewellery curated at SUJOG Boutique in New Delhi',
      heroFallbackBadge: 'Gold-Plated Curation',
      heroFallbackTitle: 'Gold-Plated Jewellery Showcase',
      heroFallbackSubtitle:
        'Warm gold-plated fashion jewellery designs are displayed below and shared directly by Sutapa on WhatsApp.',
      overviewEyebrow: 'Classic Gold-Plated Styles',
      overviewHeading: 'Timeless Gold-Plated Sets for Pujas, Weddings & Celebrations',
      overviewBody:
        'Our Gold-Plated Jewellery range consists of curated artificial fashion pieces — never solid gold — chosen for their balanced warmth alongside Bengali Tant, Jamdani, Baluchari and festive silk sarees.',
      highlights: {
        'glj-necklace-sets': {
          title: 'Floral & Crescent Necklace Sets',
          tag: 'Statement Neckpieces',
          description:
            'Long medallion chains, beaded harams and filigree collar sets paired with matching earrings for sarees and celebratory drapes.',
        },
        'glj-jhumkas': {
          title: 'Floral Jhumka Earrings',
          tag: 'Classic Earrings',
          description:
            'Sculpted floral-stud jhumkas with tiered lattice domes and delicate bead drops that frame festive sarees and embroidered kurtis.',
        },
        'glj-bangles': {
          title: 'Floral Lattice Bangles',
          tag: 'Wrist Accents',
          description:
            'Wide hinged gold-plated bangle pairs featuring pierced floral medallion panels that layer effortlessly with red-white Shakha Pola or silks.',
        },
      },
      guideEyebrow: 'Styling & Care Guidance',
      guideHeading: 'How to Pair & Care for Gold-Plated Jewellery',
      guideBody:
        'Thoughtful pairing brings out the quiet sheen of gold-plated fashion jewellery while simple dry storage helps preserve its warm finish across seasons.',
      guideCards: [
        {
          title: 'Pair with Silk & Bengali Sarees',
          subtitle: 'Warm Borders & Classic Weaves',
          description:
            'Balance crimson, ivory, plum or mustard silk borders with long beaded harams or crescent lattice sets for Durga Puja and weddings.',
        },
        {
          title: 'Mix with Minimal Kurtis',
          subtitle: 'Delicate Chains & Jhumkas',
          description:
            'Pair everyday cotton kurtis or plain festive suits with the Beaded Chain Tassel Set or Floral Jhumka Earrings for effortless polish.',
        },
        {
          title: 'Simple Fashion Jewellery Care',
          subtitle: 'Keep Dry & Store Safely',
          description:
            'Apply perfume and sprays before wearing, wipe gently with a soft dry cloth after use and store each piece separately away from moisture.',
        },
      ],
      pairingEyebrow: 'Cross-Category Discovery',
      pairingHeading: 'Explore More Jewellery & Matching Outfits',
      pairingBody:
        'Compare our three curated jewellery collections or pair your gold-plated picks with traditional sarees and styling guidance.',
      crossLinks: [
        {
          title: 'Trendy AD Jewellery',
          description:
            'Sparkling American Diamond fashion necklace sets and drop earrings ideal for receptions and evening celebrations.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Oxidized Jewellery',
          description:
            'Artisanal oxidized-finish statement sets with vibrant enamel-style accents suited to cotton sarees and kurtis.',
          ctaLabel: 'Explore Oxidized Jewellery',
        },
        {
          title: 'Bengali & Traditional Sarees',
          description:
            'Coordinate gold-plated sets and floral bangles with Tant, Jamdani, Baluchari and festive silk drapes.',
          ctaLabel: 'Explore Traditional Sarees',
        },
        {
          title: 'Saree and Jewellery Matching Guide',
          description:
            'Match Trendy AD, Gold-Plated and Oxidized Jewellery by saree fabric, colour and neckline.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About Gold-Plated Jewellery',
      faqs: [
        {
          question: 'Is this solid gold or gold-plated fashion jewellery?',
          answer:
            'All pieces in this collection are curated gold-plated fashion jewellery designed for traditional and festive styling. They are artificial fashion ornaments rather than solid gold or hallmarked precious-metal jewellery.',
        },
        {
          question: 'How can I check availability, actual photographs and prices?',
          answer:
            'Tap "Enquire About This Design" beneath any item or message us on WhatsApp with the reference code (for example, SJ-GLJ-008). Sutapa will share availability, actual product photographs and prices directly.',
        },
        {
          question: 'Which sarees pair best with gold-plated jewellery?',
          answer:
            'Traditional silk sarees, Baluchari, Gadwal, red-border Bengali Tant and festive cotton drapes pair beautifully with warm gold-plated necklaces, jhumkas and bangles.',
        },
        {
          question: 'Can I view gold-plated jewellery in person in Mahavir Enclave?',
          answer: `Yes, please visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
        },
      ],
      educationalSections: [
        {
          id: 'compare-jewellery-finishes',
          eyebrow: 'Compare Finishes',
          heading: 'Comparing Gold-Plated, Trendy AD & Oxidized Jewellery',
          intro:
            'Deciding between warm gold-plated finishes, sparkling AD stones or bold oxidized tones? Review our side-by-side fashion jewellery comparison before shortlisting.',
          items: [
            {
              title: 'Explore the 3-Way Fashion Jewellery Guide',
              points: [
                'See visual character, saree and kurti pairing notes, occasion guidance and general care considerations across all three collections in one guide.',
              ],
            },
          ],
          link: {
            label: 'Open Fashion Jewellery Comparison',
            href: '/saree-jewellery-matching-guide#jewellery-comparison',
          },
        },
      ],
      visitIntro:
        'Visit our Mahavir Enclave boutique to compare gold-plated necklaces, jhumkas and bangles alongside your favourite saree or festive outfit.',
    },
    'oxidized-jewellery': {
      eyebrow: 'Oxidized Jewellery · SUJOG Boutique, Delhi',
      h1: 'Oxidized Jewellery in Delhi',
      intro:
        'Discover expressive oxidized-finish fashion jewellery at SUJOG Boutique — statement necklace sets accented with teal, terracotta-red, mustard and deep blue details that bring instant character to cotton sarees, handloom drapes and everyday kurtis. Enquire on WhatsApp for actual photographs, availability and prices.',
      primaryCtaLabel: 'Explore Oxidized Jewellery',
      primaryCtaAriaLabel:
        'Explore Oxidized Jewellery designs, availability and prices with Sutapa on WhatsApp',
      categoryName: 'Oxidized Jewellery',
      secondaryLinkLabel: 'Browse All Jewellery',
      heroImageAlt:
        'Model wearing Teal and Red Geometric Panel Set (SJ-OXJ-002) oxidized jewellery with an ivory cotton-linen saree at SUJOG Boutique',
      heroFallbackBadge: 'Oxidized Curation',
      heroFallbackTitle: 'Oxidized Jewellery Showcase',
      heroFallbackSubtitle:
        'Statement oxidized-finish fashion jewellery sets are showcased below with product and model-styled views.',
      overviewEyebrow: 'Expressive Oxidized Finishes',
      overviewHeading: 'Statement Necklaces with Colourful Enamel-Style Accents',
      overviewBody:
        'Each oxidized-finish set pairs antique metallic tones with coordinated earrings and earthy colour accents — easy to style across solid kurtis, cotton-linen sarees, office ethnic wear and Navratri evenings.',
      highlights: {
        'oxj-crescent': {
          title: 'Multicolour Crescent Styles',
          tag: 'Vibrant Accents',
          description:
            'Triple crescent pendants with metallic bead drops that add instant brightness to mustard, indigo and cream cotton kurtis.',
        },
        'oxj-geometric': {
          title: 'Geometric Panel Necklaces',
          tag: 'Artisanal Silhouette',
          description:
            'Structured square and diamond-mosaic drops in teal and terracotta-red that frame ivory linen and deep maroon sarees cleanly.',
        },
        'oxj-antique-medallion': {
          title: 'Antique Triple Medallion Set',
          tag: 'Everyday Statement',
          description:
            'Muted slate-teal and rust concentric medallions ideal for charcoal-black textured sarees and minimalist handlooms.',
        },
      },
      guideEyebrow: 'Styling & Care Guidance',
      guideHeading: 'How to Pair & Care for Oxidized Jewellery',
      guideBody:
        'Oxidized-finish fashion jewellery shines brightest against breathable handloom weaves, solid cotton kurtis and rich contrast borders.',
      guideCards: [
        {
          title: 'Handloom & Cotton-Linen Sarees',
          subtitle: 'Ivory, Indigo & Earthy Tones',
          description:
            'Pair geometric oxidized sets with ivory, charcoal or maroon cotton-linen and Tant drapes for balanced artistic character.',
        },
        {
          title: 'Solid & Printed Cotton Kurtis',
          subtitle: 'Mustard, Teal & Neutral Palettes',
          description:
            'Pick a multicolour crescent necklace set to lift a plain cotton kurti for office ethnic days, college or cultural gatherings.',
        },
        {
          title: 'Simple Care Routine',
          subtitle: 'Store Sealed & Dry',
          description:
            'Keep oxidized fashion pieces away from water, perfumes and direct humidity. Wipe lightly with a soft dry cloth and store in a zip pouch.',
        },
      ],
      pairingEyebrow: 'Cross-Category Discovery',
      pairingHeading: 'Explore More Jewellery & Handloom Outfits',
      pairingBody:
        'Compare Oxidized Jewellery with our sparkling AD and warm Gold-Plated collections — or pair directly with everyday kurtis and cotton sarees.',
      crossLinks: [
        {
          title: 'Trendy AD Jewellery',
          description:
            'Sparkling American Diamond fashion necklace sets and drop earrings for weddings, receptions and evening celebrations.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Gold-Plated Jewellery',
          description:
            'Classic gold-plated necklace sets, floral jhumkas and lattice bangles crafted for festive sarees and pujas.',
          ctaLabel: 'Explore Gold-Plated Jewellery',
        },
        {
          title: 'Cotton & Everyday Kurtis',
          description:
            'Breathable cotton and printed kurtis designed to pair effortlessly with oxidized necklace sets.',
          ctaLabel: 'Explore Cotton Kurtis',
        },
        {
          title: 'Saree and Jewellery Matching Guide',
          description:
            'Discover which sarees and kurtis suit AD, Gold-Plated or Oxidized Jewellery best.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About Oxidized Jewellery',
      faqs: [
        {
          question: 'Is this solid silver or oxidized-finish fashion jewellery?',
          answer:
            'These sets are curated oxidized-finish artificial fashion jewellery designed to pair with cotton sarees, kurtis and festive wear. They are not solid silver or hallmarked precious-metal jewellery.',
        },
        {
          question: 'Can I see both the product view and how each set looks worn?',
          answer:
            'Yes. Each featured oxidized design (SJ-OXJ-001 to SJ-OXJ-004) includes both a close-up product view and a model-styled view inside the gallery and zoom lightbox above.',
        },
        {
          question: 'How do I check prices and current designs from the overview banner?',
          answer:
            'Enquire directly on WhatsApp with the design code or share a screenshot from the collection overview banner. Sutapa will confirm availability, actual product photographs and prices.',
        },
        {
          question: 'Where can I see oxidized jewellery in person in Delhi?',
          answer: `Visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
        },
      ],
      educationalSections: [
        {
          id: 'compare-jewellery-finishes',
          eyebrow: 'Compare Finishes',
          heading: 'Comparing Oxidized, Gold-Plated & Trendy AD Jewellery',
          intro:
            'Wondering when oxidized jewellery shines best compared with sparkling AD or classic gold-plated pieces? Check our consolidated comparison guide.',
          items: [
            {
              title: 'Explore the 3-Way Fashion Jewellery Guide',
              points: [
                'Compare finish look, everyday and festive outfit pairings, styling ideas and general care precautions across Trendy AD, Gold-Plated and Oxidized Jewellery.',
              ],
            },
          ],
          link: {
            label: 'Open Fashion Jewellery Comparison',
            href: '/saree-jewellery-matching-guide#jewellery-comparison',
          },
        },
      ],
      visitIntro:
        'Stop by our Mahavir Enclave boutique to explore oxidized-finish necklace sets alongside handloom cotton sarees and everyday kurtis.',
    },
    'bengali-sarees': {
      eyebrow: 'Bengali Sarees · Heritage Boutique Selection, Delhi',
      h1: 'Bengali Sarees in Delhi',
      intro:
        'Rooted in Bengali Colony, Mahavir Enclave, SUJOG Boutique curates classic Bengali Tant cotton sarees, Jamdani weaves and Durga Puja favourites with personal attention from Sutapa. Message on WhatsApp for available colours, patterns and prices.',
      primaryCtaLabel: 'Get Bengali Sarees on WhatsApp',
      primaryCtaAriaLabel:
        'Explore currently available Bengali sarees, colours and prices with Sutapa on WhatsApp',
      categoryName: 'Bengali Sarees',
      secondaryLinkLabel: 'View Traditional Indian Sarees',
      heroImageAlt:
        'Handpicked Bengali Tant and traditional border sarees at SUJOG Boutique in Bengali Colony, New Delhi',
      overviewEyebrow: 'Cherished Bengali Drapes',
      overviewHeading:
        'Graceful Bengali Weaves for Puja, Celebrations & Daily Wear',
      overviewBody:
        'Our Bengali saree curation evolves week by week across light cotton weaves, delicate Jamdani motifs and traditional celebratory borders. Because pieces turn over continually in-store, Sutapa shares current boutique photographs and prices directly on WhatsApp.',
      highlights: {
        'bengali-tant-cotton': {
          title: 'Classic Bengali Tant Sarees',
          tag: 'Lightweight Cotton',
          description:
            'Crisp, airy Tant cotton sarees with clean temple and zari-accent borders ideal for Delhi warmth, morning rituals and Poila Boishakh.',
          imageAlt:
            'Crisp Bengali Tant cotton saree with woven border curated at SUJOG Boutique',
        },
        'bengali-puja-garad': {
          title: 'Festive Garad & Puja Classics',
          tag: 'Durga Puja Special',
          description:
            'Traditional red-bordered celebratory drapes and festive Bengali silks curated for Ashtami mornings, Sindoor Khela and family ceremonies.',
          imageAlt:
            'Festive Bengali Garad and red-bordered Puja sarees curated at SUJOG Boutique',
        },
        'bengali-jamdani-weaves': {
          title: 'Jamdani & Fine Motif Sarees',
          tag: 'Artisanal Grace',
          description:
            'Delicate woven floral patterns on sheer, lightweight fabrics chosen for family receptions, Saraswati Puja and thoughtful gifting.',
        },
      },
      guideEyebrow: 'Styling & Choosing',
      guideHeading: 'Choosing a Bengali Saree with Personal Guidance',
      guideBody:
        'Whether you prefer crisp starch finishes for classic pleats or soft unstarched comfort, Sutapa helps you check border width, blouse coordination and fabric drape before you visit or confirm.',
      guideCards: [
        {
          title: 'Durga Puja & Ashtami Mornings',
          subtitle: 'Red-White Borders & Garad Style',
          description:
            'Pair classic cream or off-white bodies with deep crimson borders and traditional Shakha Pola or subtle Trendy AD accents.',
        },
        {
          title: 'Saraswati Puja & Poila Boishakh',
          subtitle: 'Tant Cottons & Sunlit Hues',
          description:
            'Bright Basanti yellows, coral tones and airy cotton weaves keep daytime celebrations comfortable in Delhi’s changing seasons.',
        },
        {
          title: 'Gifting & Family Ceremonies',
          subtitle: 'Honest Guidance on WhatsApp',
          description:
            'Tell Sutapa who you are shopping for and your preferred colour family — she will send short close-up clips and available price options.',
        },
      ],
      pairingEyebrow: 'Complete the Look',
      pairingHeading:
        'Explore Traditional Sarees, AD Jewellery & Styling Videos',
      pairingBody:
        'Bengali Sarees sit within our broader Traditional Indian Sarees collection and pair smoothly with Trendy AD Fashion Jewellery or classic red-white ornaments.',
      crossLinks: [
        {
          title: 'Traditional Indian Sarees',
          description:
            'Browse festive silks, everyday cotton sarees and expanding Indian regional drapes under our main saree umbrella.',
          ctaLabel: 'Explore Traditional Sarees',
        },
        {
          title: 'Trendy AD Jewellery',
          description:
            'Sparkling American Diamond necklace sets, chokers and earrings that complement silk and Tant saree borders cleanly.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Shakha Pola & Matching Accessories',
          description:
            'Traditional red-and-white Bengali bangle pairings, bindis and saree pins curated alongside our saree counter.',
          ctaLabel: 'View Matching Ornaments',
        },
        {
          title: 'Durga Puja & Festive Guide',
          description:
            'Explore celebration styling for Durga Puja, Saraswati Puja, Poila Boishakh and seasonal gatherings.',
          ctaLabel: 'Explore Festive Sarees',
        },
        {
          title: 'Saree & Jewellery Matching Guide',
          description:
            'Style Tant, Jamdani and silk weaves by colour, border and blouse neckline with Trendy AD Jewellery.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About Bengali Sarees',
      faqs: [
        {
          question: 'Where can I find Bengali sarees in South or West Delhi?',
          answer:
            'SUJOG Boutique is located in Bengali Colony, Mahavir Enclave Part-1 (near Kali Mandir), New Delhi — an easy neighbourhood visit from Dwarka, Palam and Janakpuri.',
        },
        {
          question: 'Which Bengali saree styles are featured at SUJOG Boutique?',
          answer:
            'We curate Bengali Tant cotton sarees, Jamdani motif weaves, festive Garad classics and soft everyday cotton drapes. Availability evolves weekly, so message Sutapa on WhatsApp for latest photos.',
        },
        {
          question:
            'How do I check current saree colours and prices before visiting?',
          answer:
            'Tap "Explore Bengali Sarees on WhatsApp" above or click "Enquire About This Design" beneath any gallery photograph to check current options with Sutapa.',
        },
        {
          question:
            'Can I match Shakha Pola or Trendy AD jewellery with my Bengali saree?',
          answer:
            'Yes. Alongside Bengali sarees, we curate traditional Shakha Pola and bindi sets as well as sparkling Trendy AD Fashion Jewellery for weddings and Puja evenings.',
        },
        {
          question: 'Are Tant and Jamdani completely separate types of sarees?',
          answer:
            'Not necessarily. Tant is a traditional Bengali handloom-related term commonly used for woven sarees, whereas Jamdani refers to a patterned weaving technique. Because one term relates to weaving tradition and the other to pattern technique, they can overlap rather than always being mutually exclusive fibre categories.',
        },
        {
          question: 'How can I confirm weave details and provenance before buying a Bengali saree?',
          answer:
            'No single visual cue alone proves authentic handloom production. Before deciding, ask the seller to confirm the weave details, fibre composition (pure or blend), provenance and any available documentation for the exact piece.',
        },
      ],
      educationalSections: [
        {
          id: 'tant-and-jamdani-guide',
          eyebrow: 'Weave & Technique Guide',
          heading: 'Understanding Tant & Jamdani Sarees',
          intro:
            'Shoppers often compare Tant and Jamdani side by side. Importantly, Tant is a traditional handloom-related term commonly associated with Bengali woven sarees, while Jamdani is a patterned weaving technique—so these terms are not necessarily mutually exclusive or distinct fibre types.',
          items: [
            {
              subtitle: 'Traditional Woven Term',
              title: 'Tant Sarees',
              points: [
                'Traditional association: Closely linked with West Bengal and Bangladesh weaving traditions and widely worn for daily elegance, cultural gatherings and pujas.',
                'Typical weaving & fabric choices: Commonly woven in cotton or cotton-blend yarns with structured borders; exact fibre composition and handloom vs powerloom origin vary by piece.',
                'Visual & drape feel: Often crisp, airy and structured when lightly starched, softening gradually with gentle wear depending on yarn and finish.',
                'General care: Check garment-specific instructions; gentle cold washing or careful starching is used for some cotton pieces, while contrasting borders may need colour-safe precautions.',
              ],
            },
            {
              subtitle: 'Patterned Weaving Technique',
              title: 'Jamdani Sarees',
              points: [
                'Traditional association: Celebrated for decorative motifs woven directly into fine muslin, cotton, silk or blended ground fabrics for festivals, pujas and family occasions.',
                'Typical weaving & fabric choices: The Jamdani motif technique can be executed on cotton, cotton-silk, silk or blended bases—so always confirm the base fibre.',
                'Visual & drape feel: Recognised for intricate geometric, floral or traditional motifs; drape ranges from featherlight to lightly structured depending on the base weave.',
                'General care: Store clean and dry away from prolonged sunlight, fold neatly to protect motifs and follow product-specific cleaning advice (often gentle care or professional cleaning for delicate silk blends).',
              ],
            },
          ],
          note:
            'Authenticity & Verification Note: A single visual trait cannot prove handloom authenticity on its own. Confirm weave details, fibre composition, provenance and any available documentation directly with the seller on WhatsApp before purchasing. We do not make blanket GI certification or Handloom Mark claims across all displayed pieces.',
          link: {
            label: 'Read Cotton vs Silk & General Saree Care Guide',
            href: '/traditional-indian-sarees#saree-care-storage',
          },
        },
      ],
      visitIntro:
        'Located right in Bengali Colony, Mahavir Enclave Part-1, SUJOG Boutique welcomes you to examine Bengali saree borders and weave lightness in person.',
    },
    'cotton-kurtis': {
      eyebrow: 'Cotton Kurtis · Breathable Everyday Wear, Delhi',
      h1: 'Comfortable Cotton Kurtis for Women',
      intro:
        'Stay comfortable through Delhi workdays, warm afternoons and daily errands with breathable cotton kurtis at SUJOG Boutique. Share your size on WhatsApp to see current designs, colours and prices.',
      primaryCtaLabel: 'Get Cotton Kurti Photos',
      primaryCtaAriaLabel:
        'Check available cotton kurti designs, sizes and prices with Sutapa on WhatsApp',
      categoryName: 'Cotton Kurtis',
      secondaryLinkLabel: "View All Women's Kurtis",
      heroImageAlt:
        "Comfortable women's cotton kurtis neatly hung on display at SUJOG Boutique in Mahavir Enclave, New Delhi",
      overviewEyebrow: 'Breathable Cotton Styles',
      overviewHeading: 'Everyday Cotton Kurtis Designed for Comfort & Ease',
      overviewBody:
        'Because cotton kurti sizes and prints move fast at our boutique, our website highlights the silhouettes we keep rather than static stock counts. Message Sutapa with your size to view fresh photos from today’s rack.',
      highlights: {
        'pure-cotton-straight': {
          title: 'Cotton Straight Kurtis',
          tag: 'Work & Office Ready',
          description:
            'Minimalist straight-cut cotton kurtis with tidy neck embroidery and breathable side slits for polished all-day comfort.',
        },
        'cotton-tunic-tops': {
          title: 'Embroidered Cotton Tunics',
          tag: 'Subtle Threadwork',
          description:
            'Short and mid-length cotton tunics with understated thread detailing that pair effortlessly with palazzos, leggings or trousers.',
        },
        'casual-cotton-prints': {
          title: 'Printed Daily & Summer Cuts',
          tag: 'Soft Airy Feel',
          description:
            'Gentle floral and geometric everyday prints chosen for home comfort, market outings and relaxed family visits.',
        },
      },
      guideEyebrow: 'Fit, Fabric & Styling',
      guideHeading: 'Finding Your Right Cotton Kurti Fit & Pairing',
      guideBody:
        'Different cuts suit different days. Ask Sutapa to check bust/hip comfort and length across current cotton kurtis in your preferred size.',
      guideCards: [
        {
          title: 'Office & Teaching Routines',
          subtitle: 'Breathable Straight Cuts',
          description:
            'Choose structured cotton straight kurtis in muted pastels, indigo or earthy tones that stay neat from morning commute to evening.',
        },
        {
          title: 'Warm Delhi Afternoons',
          subtitle: 'Soft Light-Weave Cottons',
          description:
            'Prioritise soft everyday cotton silhouettes with relaxed arm movement and skin-friendly stitching for daily indoor and outdoor wear.',
        },
        {
          title: 'Check Your Exact Size First',
          subtitle: 'Direct WhatsApp Photo Check',
          description:
            'Message Sutapa with your preferred size and colour choice before visiting so she can share photographs of what is ready on the rack.',
        },
      ],
      pairingEyebrow: 'Complete Your Daily Look',
      pairingHeading:
        'Style Cotton Kurtis with Dupattas & Everyday Accessories',
      pairingBody:
        'Refresh a simple cotton kurti in seconds with a contrasting handwoven dupatta or lightweight Trendy AD studs — explore complementary categories below.',
      crossLinks: [
        {
          title: "All Women's Kurtis",
          description:
            'Explore printed A-line silhouettes, Anarkali cuts and coordinated festive kurti-dupatta sets at SUJOG.',
          ctaLabel: 'Explore All Kurtis',
        },
        {
          title: 'Handwoven Dupattas & Accessories',
          description:
            'Mix and match soft cotton dupattas, everyday accessories and bindis to expand your kurti wardrobe.',
          ctaLabel: 'Browse Accessories',
        },
        {
          title: 'Trendy AD Jewellery',
          description:
            'Add subtle everyday sparkle with lightweight American Diamond fashion studs and delicate pendants.',
          ctaLabel: 'Explore AD Jewellery',
        },
        {
          title: 'Kurti & Jewellery Matching Guide',
          description:
            'Match everyday cotton and office kurtis with subtle AD earrings and accessories.',
          ctaLabel: 'Explore Matching Guide',
        },
      ],
      faqHeading: 'Frequently Asked Questions About Cotton Kurtis',
      faqs: [
        {
          question:
            'Are these cotton kurtis suitable for hot Delhi summers and office wear?',
          answer:
            'Yes. Our cotton kurtis are selected specifically for breathable daily wear, office routines and comfortable movement across warm weather.',
        },
        {
          question: 'How can I check which sizes are currently available?',
          answer:
            'Click "Check Cotton Kurti Designs on WhatsApp" and share your usual size or fit preference. Sutapa will send photos of pieces currently available in-store.',
        },
        {
          question:
            'Can I pair my cotton kurti with matching dupattas or light earrings?',
          answer:
            'Yes. We carry soft cotton dupattas and lightweight Trendy AD Jewellery earrings you can coordinate together in-store or over WhatsApp.',
        },
        {
          question:
            'Can I visit the boutique in Mahavir Enclave to check fabric quality in person?',
          answer: `Yes, visit us ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) at ${siteConfig.address.fullText}.`,
        },
        {
          question: 'How should I care for cotton kurtis so they stay neat longer?',
          answer:
            'Always follow the garment care label or seller instructions first. In general, separating dark or bright shades, using mild detergent in cool or lukewarm water when machine/hand washing is permitted, drying in shade and ironing on the suitable setting can help maintain fabric appearance.',
        },
      ],
      educationalSections: [
        {
          id: 'cotton-kurti-care-styling',
          eyebrow: 'Care & Everyday Styling',
          heading: 'General Cotton Garment Care & Office / Casual Styling',
          intro:
            'Thoughtful everyday care and simple styling choices help cotton and cotton-blend kurtis remain comfortable and presentable across workdays and casual outings.',
          items: [
            {
              subtitle: 'Care Precautions',
              title: 'Washing, Colour & Drying Care',
              points: [
                'Follow the specific garment care instructions before washing; exact fibre composition varies across cotton and cotton-blend styles.',
                'Wash dark, bright or freshly dyed garments separately at first, as colourfastness and shrinkage behaviour cannot be assumed for every fabric.',
                'Dry in shade away from harsh direct sunlight to help protect colours, and iron carefully on an appropriate heat setting (inside-out for prints).',
              ],
            },
            {
              subtitle: 'Versatile Outfit Pairing',
              title: 'Office & Casual Styling Ideas',
              points: [
                'Office-ready pairing: Match neat straight kurtis with solid cotton trousers, compact earrings and a structured everyday tote.',
                'Casual weekend look: Pair breezy kurtis with palazzos or comfortable flats and lightweight oxidized studs or minimal bangles.',
                'Seasonal layering: Add a lightweight scarf or stole indoors or a soft shawl/cardigan when temperatures drop.',
              ],
            },
          ],
          note:
            'Care Note: Not every cotton-style kurti is pure 100% cotton, handcrafted, shrink-resistant or colourfast. Always confirm exact fabric composition and care guidance for a specific design on WhatsApp.',
          link: {
            label: 'Compare Everyday vs Occasion-Wear Kurtis',
            href: '/kurtis#everyday-vs-occasion-kurtis',
          },
        },
      ],
      visitIntro:
        'Drop by our neighbourhood boutique in Mahavir Enclave Part-1 to feel cotton weaves in person, compare lengths and find comfortable daily fits.',
    },
  },
  weddingGuestSarees: {
    videoTopicName: 'Wedding Guest Sarees',
    hero: {
      eyebrow: 'Evergreen Celebration Styling · SUJOG Boutique, Delhi',
      h1: 'Wedding Guest Sarees for Every Celebration',
      intro:
        'Thoughtfully curated sarees and wedding outfits for Haldi, Mehendi, Sangeet, Wedding Ceremonies and Receptions — personally guided by Sutapa at SUJOG Boutique, Mahavir Enclave, New Delhi.',
      primaryCtaLabel: 'Get Wedding Saree Photos on WhatsApp',
      primaryCtaAriaLabel:
        'Get wedding guest saree photos, colours and prices from Sutapa on WhatsApp',
      secondaryCtaLabel: 'Explore Traditional Indian Sarees',
      heroImageAlt:
        'Festive silk and embroidered wedding guest sarees curated by Sutapa at SUJOG Boutique in Mahavir Enclave, New Delhi',
      curatedByLine: 'Curated personally by Sutapa Sanyal',
      visitStoreLink: 'Visit Mahavir Enclave Boutique',
    },
    functions: {
      eyebrow: 'Shop by Wedding Function',
      heading: 'Styling Ideas for Every Wedding Ceremony',
      subtitle:
        'Because our boutique curation refreshes regularly rather than following fixed stock catalogues, tap any celebration below to receive currently available sarees, outfit options and styling suggestions directly on WhatsApp.',
      items: {
        haldi: {
          tag: 'Daytime Ceremony',
          title: 'Haldi Ceremony',
          subtitle: 'Yellow, mustard & breathable light drapes',
          guidance:
            'Sunlit marigold, turmeric yellow and soft ivory cotton-silk blends keep daytime outdoor or terrace rituals breezy, easy to pleat and effortless to re-wear for Pujas later.',
          ctaLabel: 'Ask for Haldi Saree Ideas',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Haldi ceremony saree and colour ideas',
          imageAlt:
            'Mustard gold and bordered light sarees suited for sunlit Haldi wedding celebrations at SUJOG Boutique',
        },
        mehendi: {
          tag: 'Garden & Afternoon Festivities',
          title: 'Mehendi Ceremony',
          subtitle: 'Greens, florals, cotton silks & light kurtis',
          guidance:
            'Leaf green, lime, coral prints and comfortable kurti-dupatta ensembles give freedom of movement while henna sets — ideal when paired with light AD stud earrings.',
          ctaLabel: 'Explore Mehendi Outfit Ideas',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Mehendi ceremony saree and kurti styling ideas',
          imageAlt:
            'Comfortable printed cotton kurtis and coordinated ethnic styles suited for Mehendi afternoons at SUJOG Boutique',
        },
        sangeet: {
          tag: 'Music, Dance & Celebration',
          title: 'Sangeet Evening',
          subtitle: 'Festive drapes, shimmering borders & sparkle',
          guidance:
            'Look for fluid festive weaves and neat, secure-pinning borders that move gracefully during performances, styled cleanly with Trendy AD fashion chokers or statement earrings.',
          ctaLabel: 'Ask for Sangeet Styling Ideas',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Sangeet evening saree and AD jewellery styling ideas',
          editorialBadge: 'Evening Music & Dance',
        },
        wedding_ceremony: {
          tag: 'Main Celebration',
          title: 'Wedding Ceremony',
          subtitle: 'Classic silk weaves, rich borders & elegance',
          guidance:
            'Graceful traditional Indian silk blends, festive woven borders and classic Bengali Tant or Jamdani-inspired sarees tailored for guests who want timeless elegance without bridal heaviness.',
          ctaLabel: 'Request Wedding Saree Designs',
          ctaAriaLabel:
            'Request available wedding ceremony guest saree designs and prices from Sutapa on WhatsApp',
          imageAlt:
            'Festive traditional Indian silk and richly bordered wedding ceremony sarees curated at SUJOG Boutique, New Delhi',
        },
        reception: {
          tag: 'Evening Banquet',
          title: 'Reception Evening',
          subtitle: 'Elegant tones, graceful fall & AD sparkle',
          guidance:
            'Deep jewel shades, wine, emerald, soft metallics and luminous stone-bordered sarees that drape cleanly under evening lights when paired with sleek American Diamond necklace sets.',
          ctaLabel: 'Explore Reception Saree Ideas',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for evening reception saree designs and prices',
          editorialBadge: 'Evening Elegance',
        },
      },
    },
    buyingGuide: {
      eyebrow: 'Practical Buying Guidance',
      heading: 'How to Choose a Wedding Guest Saree',
      intro:
        'Choosing an outfit you genuinely enjoy wearing matters as much as colour. Keep these eight practical considerations in mind — or share your function notes with Sutapa for quick shortlists.',
      factors: [
        {
          numberLabel: '01',
          title: 'Daytime vs Evening Functions',
          description:
            'Fresh yellows, sage greens, peaches and crisp cotton-silks photograph naturally in daylight, while jewel tones, wine, royal blue and zari shimmer shine after sunset.',
        },
        {
          numberLabel: '02',
          title: 'Indoor vs Outdoor Venues',
          description:
            'Lawn terraces and open pandals favour lighter borders and manageable pallus that avoid dust, whereas indoor banquet halls comfortably support richer silk textures.',
        },
        {
          numberLabel: '03',
          title: 'Seasonal Comfort',
          description:
            'In Delhi summers or humid monsoon gatherings, breathable cotton-silk, linen-blends and soft weaves prevent fatigue; winter evenings let richer textured silk drapes feel warm.',
        },
        {
          numberLabel: '04',
          title: 'Fabric Weight & Movement',
          description:
            'Test how easily pleats fold and stay pinned if you will be welcoming elders, carrying gifts or joining family group dances through multi-hour functions.',
        },
        {
          numberLabel: '05',
          title: 'Colour Coordination',
          description:
            'Pick flattering hues around your family dress code without clashing with the bride’s red, maroon or pastel palette when closer family photos are planned.',
        },
        {
          numberLabel: '06',
          title: 'Balancing Jewellery & Work',
          description:
            'Heavily woven zari or pallu detail pairs cleanly with focused statement earrings, while simpler solid or tonal sarees leave room for a classic AD choker set.',
        },
        {
          numberLabel: '07',
          title: 'Re-Wearability Beyond One Wedding',
          description:
            'Timeless weaves and tasteful borders style effortlessly again for Durga Puja, Diwali, family anniversaries and formal dinners instead of sitting unworn in a cupboard.',
        },
        {
          numberLabel: '08',
          title: 'Smart Budget Planning',
          description:
            'Decide roughly how much you wish to set aside across two or three functions first so Sutapa can show honest, best-value pieces in your preferred price comfort zone.',
        },
      ],
    },
    adJewellery: {
      eyebrow: 'Trendy AD, Gold-Plated & Oxidized Jewellery',
      heading: 'Complete Your Wedding Look',
      intro:
        'Pair your wedding guest saree with sparkling Trendy AD for evening receptions, warm Gold-Plated Jewellery for daytime rituals, or expressive Oxidized Jewellery for Haldi and festive gatherings.',
      clarificationNote:
        'All three categories at SUJOG Boutique are artificial fashion jewellery — not natural diamonds or solid gold. Please confirm exact finishes, available designs and prices directly on WhatsApp.',
      tips: [
        {
          title: 'Statement Earrings for Ornate Drapes',
          description:
            'When your saree already has a bold woven border or detailed pallu, pair it with sparkling AD drops, gold-plated jhumkas or oxidized statements and skip the heavy necklace.',
        },
        {
          title: 'Necklace Sets for Clean Necklines',
          description:
            'Subtle silk or monochrome reception sarees come alive with a delicate Trendy AD collar set, classic gold-plated necklace or bold oxidized accent depending on the mood.',
        },
        {
          title: 'Border & Colour Coordination',
          description:
            'Share a daylight photo of your saree on WhatsApp so Sutapa can compare Trendy AD, Gold-Plated and Oxidized options alongside your border before you decide.',
        },
      ],
      ctaLabel: 'Ask Sutapa for Matching Jewellery',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp for matching Trendy AD, Gold-Plated or Oxidized fashion jewellery for your wedding saree',
      exploreAdLinkLabel: 'Explore Trendy AD Jewellery',
      fallbackBadge: 'Fashion Jewellery Curation',
      fallbackTitle: 'Wedding Fashion Jewellery',
      fallbackSubtitle:
        'Photos of currently available Trendy AD, Gold-Plated & Oxidized jewellery are shared personally by Sutapa on WhatsApp.',
    },
    budgetCard: {
      eyebrow: 'Personalised Shortlists',
      heading: 'Have a Budget in Mind?',
      description:
        'Shopping for one ceremony or two to three back-to-back family functions? Tell Sutapa your preferred price range, occasion and colours on WhatsApp — she will share photographs of currently available sarees and matching AD jewellery that fit comfortably without guesswork.',
      ctaLabel: 'Find Wedding Designs Within My Budget',
      ctaAriaLabel:
        'Message Sutapa on WhatsApp to find wedding guest sarees within your preferred budget',
    },
    crossLinks: {
      eyebrow: 'Explore Related Categories',
      heading: 'Browse Our Core Boutique Collections',
      items: [
        {
          title: 'Traditional Indian Sarees',
          description:
            'Explore classic Indian silk blends, Bengali weaves, festive borders and breathable cotton drapes curated in-store.',
          ctaLabel: 'Explore Traditional Sarees',
          href: '/traditional-indian-sarees',
        },
        {
          title: 'Trendy AD Jewellery',
          description:
            'Discover sparkling American Diamond fashion necklace sets, earrings and bangles selected for celebrations.',
          ctaLabel: 'Explore AD Jewellery',
          href: '/american-diamond-jewellery',
        },
        {
          title: 'Gold-Plated Jewellery',
          description:
            'Browse classic gold-plated necklace sets, bangles and traditional earrings that complement silk and wedding sarees.',
          ctaLabel: 'Explore Gold-Plated Jewellery',
          href: '/gold-plated-jewellery',
        },
        {
          title: 'Oxidized Jewellery',
          description:
            'Add understated antique-silver charm with oxidized earrings, jhumkas and sets for daytime wedding events.',
          ctaLabel: 'Explore Oxidized Jewellery',
          href: '/oxidized-jewellery',
        },
        {
          title: 'Style with Sutapa',
          description:
            'Browse practical fabric notes, saree draping advice and jewellery matching videos from Sutapa.',
          ctaLabel: 'Read Styling Guides',
          href: '/style-with-sutapa',
        },
        {
          title: 'Saree & Jewellery Matching Guide',
          description:
            'Match your wedding saree by colour, fabric and neckline with Trendy AD, Gold-Plated and Oxidized fashion jewellery.',
          ctaLabel: 'Open Matching Guide',
          href: '/saree-jewellery-matching-guide',
        },
      ],
    },
    localVisit: {
      eyebrow: 'Mahavir Enclave Showroom',
      headingPrefix: 'Explore Wedding Sarees at',
      headingSuffix: 'Boutique',
      intro:
        'Prefer seeing silk sheen and border tones in natural light? Visit our neighbourhood showroom in Bengali Colony, Mahavir Enclave Part-1, New Delhi — convenient from Dwarka, Palam and Janakpuri.',
      addressLabel: 'Boutique Address',
      timingsLabel: 'Boutique Hours',
      openingHours: siteConfig.openingHours,
      appointmentCategoryName: 'Wedding Guest Sarees',
      visitPageBtn: 'Store Guide & Landmarks',
    },
    faqs: {
      eyebrow: 'Common Questions',
      heading: 'Frequently Asked Questions About Wedding Guest Sarees',
      items: [
        {
          question:
            'Do you curate sarees for Haldi, Mehendi, Sangeet and Reception functions?',
          answer:
            'Yes. While SUJOG is a curated neighbourhood boutique rather than heavy bridal couture, we regularly keep festive sarees, silk weaves, light cotton-silks, comfortable kurtis and matching AD fashion jewellery suitable for wedding guests attending Haldi, Mehendi, Sangeet, wedding ceremonies and receptions.',
        },
        {
          question: 'How do I check current wedding saree colours and prices?',
          answer:
            'Simply tap any WhatsApp button on this page to message Sutapa directly. She shares photos, short videos and current prices of pieces available at the boutique right now.',
        },
        {
          question: 'Can I choose matching AD jewellery along with my saree?',
          answer:
            'Yes. You can share your chosen saree colour or function timing on WhatsApp—or bring your blouse/saree to our Mahavir Enclave boutique—so Sutapa can suggest matching Trendy AD Jewellery sets and earrings.',
        },
        {
          question:
            'Are your wedding sarees also suitable for festive events like Durga Puja or Diwali later?',
          answer:
            'Yes. Most of our handpicked weaves and bordered festive drapes are chosen for timeless taste so you can wear them joyfully again at Pujas, Diwali gatherings and family celebrations.',
        },
        {
          question:
            'Can you suggest options if I share a specific budget on WhatsApp?',
          answer:
            'Of course. Tell Sutapa your approximate budget range and which wedding function you are attending, and she will narrow down suitable saree or kurti designs straight away.',
        },
        {
          question:
            'Can I visit SUJOG Boutique in Mahavir Enclave to see fabrics in person?',
          answer: `Yes, we welcome walk-in visits and pre-arranged timings at ${siteConfig.address.fullText}. We are open ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}).`,
        },
      ],
      moreHelpLabel: 'Ask Sutapa Another Wedding Question',
      moreHelpAriaLabel:
        'Chat with Sutapa on WhatsApp with another wedding guest saree question',
    },
  },
  festiveSarees: {
    videoTopicName: 'Festive Sarees & Outfits',
    hero: {
      eyebrow: 'Evergreen Festival Collection · SUJOG Boutique, New Delhi',
      h1: 'Festive Sarees, Kurtis & Jewellery for Every Indian Celebration',
      intro:
        'Celebrate Diwali, Karwa Chauth, Durga Puja, Navratri, Raksha Bandhan and every cherished family gathering with handpicked traditional Indian sarees, comfortable kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) personally selected by Sutapa Sanyal.',
      primaryCtaLabel: 'Explore Festive Designs on WhatsApp',
      primaryCtaAriaLabel:
        'Message Sutapa on WhatsApp for currently available festive sarees, kurtis and fashion jewellery',
      secondaryCtaLabel: 'Explore Traditional Sarees',
      heroImageAlt:
        'Traditional Indian festive sarees and celebration wear curated at SUJOG Boutique in New Delhi',
      curatedByLine: 'Personally Curated by Sutapa',
      visitStoreLink: 'Visit Mahavir Enclave Store',
    },
    anchorNav: {
      eyebrow: 'Jump to Your Occasion',
      heading: 'Explore by Festival',
      helperText:
        'Select any festival below to jump straight to fabric guidance, styling ideas and WhatsApp shortlists.',
      shortLabels: {
        diwali: 'Diwali',
        'karwa-chauth': 'Karwa Chauth',
        'durga-puja': 'Durga Puja',
        navratri: 'Navratri',
        'raksha-bandhan': 'Raksha Bandhan',
        teej: 'Teej',
        'saraswati-puja': 'Saraswati Puja',
        'poila-boishakh': 'Poila Boishakh',
        lohri: 'Lohri',
        'kali-puja': 'Kali Puja',
        'kojagori-lakshmi-puja': 'Kojagori Lakshmi Puja',
        'basanta-utsav': 'Basanta Utsav',
      },
    },
    festivals: {
      eyebrow: 'Year-Round Festive Styling',
      heading: 'Sarees, Kurtis & Jewellery by Celebration',
      subtitle:
        'Every festival brings its own pace, ritual light and family warmth. Open any festival guide for fabric and colour advice, or message Sutapa directly for what is in the boutique right now.',
      guidanceSummaryLabel: 'Fabrics, Colours & Best Match',
      bestMatchLabel: 'Best Boutique Match',
      items: {
        diwali: {
          tag: 'Festival of Lights',
          title: 'Diwali Sarees & Festive Outfits',
          subtitle: 'Luminous zari borders, festive kurtis & evening sparkle',
          intro:
            'Dress for Lakshmi Puja lamps, family dinners and card-party evenings in graceful drapes and comfortable festive sets that glow warmly without feeling cumbersome.',
          fabricsAndDrapes:
            'Soft silk blends, Banarasi-inspired borders, lightweight organza drapes and embroidered festive kurti-dupatta sets keep you poised through puja and entertaining.',
          colourAndStyling:
            'Jewel tones like emerald, ruby, marigold gold, royal blue and warm wine shine beautifully beside diyas—pair cleanly with bright sparkling or champagne-toned AD necklace sets.',
          bestMatch:
            'Traditional Indian Sarees, Festive Kurti Sets & Trendy AD Chokers',
          ctaLabel: 'See Diwali Sarees & Prices',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Diwali sarees, kurtis and matching AD jewellery',
          secondaryLinkLabel: 'Explore Traditional Sarees',
          imageAlt:
            'Traditional Indian sarees and festive celebration outfits for Diwali at SUJOG Boutique, New Delhi',
        },
        'karwa-chauth': {
          tag: 'Ceremonial Red & Gold',
          title: 'Karwa Chauth Special Sarees',
          subtitle: 'Timeless crimson, maroon & zari borders with AD sparkle',
          intro:
            'From early-morning Sargi to evening moonrise rituals, choose classic bordered sarees selected for richness, breathable comfort and effortless pleating.',
          fabricsAndDrapes:
            'Rich zari-bordered silk sarees, Tussar weaves, soft georgette-inspired drapes and bordered festive silks let you move gracefully through day-long rituals.',
          colourAndStyling:
            'Deep sindoor red, auspicious maroon, rani pink, coral and antique gold borders pair naturally with sparkling AD chokers, drops and delicate festive bangles.',
          bestMatch:
            'Bordered Silk Sarees & Sparkling AD Necklace Sets',
          ctaLabel: 'See Karwa Chauth Sarees',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Karwa Chauth red and silk sarees',
          secondaryLinkLabel: 'Explore Traditional Sarees',
          imageAlt:
            'Crimson and gold zari-bordered Karwa Chauth saree with matching AD jewellery at SUJOG Boutique',
        },
        'durga-puja': {
          tag: 'Sharadotsav Heritage',
          title: 'Durga Puja Collection (Saptami to Dashami)',
          subtitle: 'Bengali Tant, Dhakai Jamdani, Garad & festive silks',
          intro:
            'Celebrate Anjali mornings, pandal hopping and Bijoya Dashami greetings in authentic Bengali weaves curated closely by Sutapa in Mahavir Enclave, Bengali Colony.',
          fabricsAndDrapes:
            'Crisp handloom Tant for morning Pushpanjali, airy Dhakai Jamdani for Ashtami evenings, and classic cream-and-red silk weaves for Sindoor Khela and Dashami.',
          colourAndStyling:
            'Off-white with traditional red borders, serene pastels, vibrant magenta, mustard and antique gold—styled effortlessly with jhumkas, chokers and classic red-white bangles.',
          bestMatch:
            'Bengali Tant, Dhakai Jamdani, Silk Weaves & AD Jhumkas',
          ctaLabel: 'Ask Durga Puja Sarees',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Durga Puja Bengali sarees and festive weaves',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Traditional Bengali sarees including Tant and Jamdani weaves for Durga Puja at SUJOG Boutique',
        },
        navratri: {
          tag: 'Nine Nights of Devotion & Dance',
          title: 'Navratri Sarees & Vibrant Kurtis',
          subtitle: 'Breathable weaves & spirited colours made for long evenings',
          intro:
            'Whether attending morning mata ki chowki or energetic evening Garba and family get-togethers, look for drapes and kurtis that stay cool and effortless all evening.',
          fabricsAndDrapes:
            'Featherlight cotton-silks, breathable cotton and cotton-blend kurtis, flared A-line silhouettes and soft linen sarees allow comfortable movement across hours.',
          colourAndStyling:
            'Keep an evergreen festive palette handy—turmeric yellow, peacock blue, emerald green, crimson, ivory and cheerful coral—finished with lightweight AD drops or jhumkas.',
          bestMatch:
            'Lightweight Sarees, Flared Kurtis & Statement AD Earrings',
          ctaLabel: 'See Navratri Colours & Styles',
          ctaAriaLabel:
            'Message Sutapa on WhatsApp for Navratri sarees and festive kurtis',
          secondaryLinkLabel: 'Explore Traditional Sarees',
          imageAlt:
            'Vibrant Navratri sarees, kurtis and festive styling curated at SUJOG Boutique, New Delhi',
        },
        'raksha-bandhan': {
          tag: 'Warm Family Gatherings',
          title: 'Raksha Bandhan Kurtis & Light Sarees',
          subtitle: 'Composed daytime silhouettes & thoughtful festive pieces',
          intro:
            'Dress comfortably for sunlit Rakhi mornings, family lunches and affectionate sibling traditions in breathable kurtis and easy-to-drape sarees.',
          fabricsAndDrapes:
            'Soft cotton and cotton-blend kurtis, printed A-line sets, delicate threadwork tunics and light linen or cotton-silk sarees keep morning hosting relaxed and composed.',
          colourAndStyling:
            'Warm peach, dusty rose, sage green, sky blue, sunshine yellow and classic cream look fresh in daytime family photos alongside delicate AD studs.',
          bestMatch:
            "Women's Kurtis, Cotton Kurti Sets & Light Festive Sarees",
          ctaLabel: 'Check Rakhi Kurtis & Sarees',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Raksha Bandhan kurtis and lightweight sarees',
          secondaryLinkLabel: "Explore Women's Kurtis",
          imageAlt:
            'Comfortable women’s kurtis and lightweight sarees for Raksha Bandhan gatherings at SUJOG Boutique',
        },
        teej: {
          tag: 'Monsoon Festivities',
          title: 'Hariyali & Hartalika Teej Styles',
          subtitle: 'Fresh festive greens, lime hues & airy monsoon drapes',
          intro:
            'Celebrate Teej rituals and joyous family gatherings in vibrant greens and easy-breeze festive sarees chosen to stay comfortable even in humid weather.',
          fabricsAndDrapes:
            'Breathable cotton-silk sarees, crisp linen blends, lightweight traditional drapes and breezy kurti-dupatta sets resist heaviness during warm afternoons.',
          colourAndStyling:
            'Emerald green, mehendi olive, parrot green and bright pink-gold borders shine alongside sparkling AD bangles and floral-inspired AD earrings.',
          bestMatch:
            'Green Festive Sarees, Kurti Sets & AD Bangles',
          ctaLabel: 'Ask Teej Green Designs',
          ctaAriaLabel:
            'Message Sutapa on WhatsApp for Teej green sarees and festive kurtis',
          secondaryLinkLabel: 'Explore Traditional Sarees',
          imageAlt:
            'Fresh green festive sarees and ethnic wear for Hariyali and Hartalika Teej at SUJOG Boutique',
        },
        'saraswati-puja': {
          tag: 'Basant Panchami Traditions',
          title: 'Saraswati Puja Yellow & Gold Sarees',
          subtitle: 'Basanti yellow Tant, Jamdani & soft cottons',
          intro:
            'Honour Basant Panchami morning pujas in sunlit yellow tones that capture spring warmth and graceful simplicity.',
          fabricsAndDrapes:
            'Handwoven Basanti Tant, airy cotton Jamdani, light cotton-silk sarees and yellow embroidered cotton kurtis ideal for serene morning rituals.',
          colourAndStyling:
            'Mustard yellow, haldi marigold, lemon-gold and off-white paired with subtle red borders, understated AD studs and neat floral hairpins.',
          bestMatch:
            'Yellow Bengali Tant, Jamdani & Cotton Kurtis',
          ctaLabel: 'See Yellow Saraswati Puja Picks',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Basanti yellow Saraswati Puja sarees and kurtis',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Basanti yellow traditional sarees and serene festive attire for Saraswati Puja at SUJOG Boutique',
        },
        'poila-boishakh': {
          tag: 'Bengali New Year · Noboborsho',
          title: 'Poila Boishakh Weaves & Classics',
          subtitle: 'Crisp summer handloom Tant, Jamdani & red-white borders',
          intro:
            'Welcome Noboborsho and spring family lunches in crisp, breathable Bengali weaves that embody heritage charm in Delhi warmth.',
          fabricsAndDrapes:
            'Fine handloom cotton Tant, Jamdani motif weaves and airy cotton sarees keep every step light throughout afternoon visits.',
          colourAndStyling:
            'Iconic white-and-red temple borders, sandalwood ivory, terracotta rust and soft coral styled with lightweight fashion jhumkas.',
          bestMatch:
            'Handloom Bengali Tant, Jamdani & Light Cotton Sarees',
          ctaLabel: 'See Poila Boishakh Sarees',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Poila Boishakh Bengali Tant and Jamdani sarees',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Handloom white-and-red bordered Bengali saree for Poila Boishakh Noboborsho at SUJOG Boutique',
        },
        lohri: {
          tag: 'Joyous Harvest Gatherings',
          title: 'Lohri Celebratory Sarees & Outfits',
          subtitle: 'Vibrant silk drapes, rich festive colours & lively sparkle',
          intro:
            'Celebrate lively Lohri evenings around family bonfires and music in richly textured silk weaves and spirited festive kurti sets.',
          fabricsAndDrapes:
            'Structured Tussar silk weaves, zari-woven festive sarees, rich silk blends and coordinated embroidered kurti-dupatta sets suited for festive layering.',
          colourAndStyling:
            'Bright mustard, vermilion red, fuchsia, burnt orange and rich plum come alive in warm firelight alongside statement AD earrings and bangles.',
          bestMatch:
            'Vibrant Silk Sarees, Festive Kurtis & AD Earrings',
          ctaLabel: 'See Lohri Festive Styles',
          ctaAriaLabel:
            'Message Sutapa on WhatsApp for Lohri festive sarees and celebratory outfits',
          secondaryLinkLabel: 'Explore Traditional Sarees',
          imageAlt:
            'Vibrant silk festive sarees and celebratory ethnic wear for Lohri at SUJOG Boutique, New Delhi',
        },
        'kali-puja': {
          tag: 'Deepanvita · Shyama Puja',
          title: 'Kali Puja Evening Sarees & AD Sets',
          subtitle: 'Deep crimson, midnight tones, zari borders & luminous sparkle',
          intro:
            'Step into candlelit Shyama Puja nights and late-evening temple visits in graceful silk drapes and rich festive weaves balanced for effortless elegance.',
          fabricsAndDrapes:
            'Traditional silk weaves, classic zari-bordered festive drapes, rich cotton-silk sarees and Bengali Tant or Jamdani options suited for cool autumn evenings.',
          colourAndStyling:
            'Auspicious crimson, deep maroon, royal black-and-gold borders, midnight navy and antique zari tones glow warmly beside diyas—finished with sparkling Trendy AD chokers and drop earrings.',
          bestMatch:
            'Evening Silk Sarees, Bengali Festive Weaves & Trendy AD Chokers',
          ctaLabel: 'Enquire for Kali Puja Styles',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Kali Puja sarees and matching Trendy AD jewellery',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Richly bordered festive silk saree with sparkling AD jewellery for Kali Puja at SUJOG Boutique, New Delhi',
        },
        'kojagori-lakshmi-puja': {
          tag: 'Sharad Purnima Heritage',
          title: 'Kojagori Lakshmi Puja Sarees',
          subtitle: 'Classic ivory, red-bordered weaves & serene golden elegance',
          intro:
            'Celebrate full-moon evening rituals, alpona courtyards and warm family hosting in timeless Bengali and traditional Indian sarees that feel calm, auspicious and graceful.',
          fabricsAndDrapes:
            'Crisp Bengali Tant, delicate Jamdani motifs, soft cotton-silk drapes and lightweight bordered silk sarees ideal for hosting evening prayers comfortably at home.',
          colourAndStyling:
            'Kora ivory, off-white with classic red or maroon borders, warm turmeric yellow, muted gold and soft rose—accented cleanly with understated AD studs, bangles or delicate necklaces.',
          bestMatch:
            'Bengali Tant, Jamdani, Cotton-Silk Sarees & Subtle AD Jewellery',
          ctaLabel: 'Enquire for Lakshmi Puja Sarees',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Kojagori Lakshmi Puja sarees and festive options',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Traditional Bengali saree in serene festive colours for Kojagori Lakshmi Puja at SUJOG Boutique',
        },
        'basanta-utsav': {
          tag: 'Springtime & Dol Purnima',
          title: 'Basanta Utsav Sarees & Fresh Kurtis',
          subtitle: 'Sunlit yellows, spring pastels & airy handloom drapes',
          intro:
            'Welcome spring melodies, morning cultural gatherings and joyful daytime celebrations in breezy handloom sarees and vibrant cotton kurtis curated for Delhi sunshine.',
          fabricsAndDrapes:
            'Airy Bengali cotton Tant, featherlight Jamdani weaves, soft cotton-silk sarees and breathable printed cotton kurtis that keep you relaxed all morning.',
          colourAndStyling:
            'Palash orange, sunlit mustard yellow, cheerful marigold, pastel pink, crisp ivory and red-bordered accents pair effortlessly with lightweight AD drops or floral-inspired earrings.',
          bestMatch:
            'Yellow Bengali Tant, Breathable Cotton Kurtis & Lightweight AD Drops',
          ctaLabel: 'Enquire for Basanta Utsav Picks',
          ctaAriaLabel:
            'Ask Sutapa on WhatsApp for Basanta Utsav sarees, Bengali weaves and cotton kurtis',
          secondaryLinkLabel: 'Explore Bengali Sarees',
          imageAlt:
            'Bright spring yellow Bengali saree and lightweight festive wear for Basanta Utsav at SUJOG Boutique',
        },
      },
    },
    adJewellery: {
      eyebrow: 'Trendy AD Fashion Jewellery',
      heading: 'Pair Your Festive Outfit with Sparkling AD Jewellery',
      intro:
        'Complete every celebration look under one roof—explore lightweight American Diamond necklace sets, chokers, festive jhumkas and bangles chosen to coordinate with saree zari and kurti necklines.',
      clarificationNote:
        'Jewellery Note: Trendy American Diamond (AD) fashion jewellery at SUJOG Boutique is designed to add sparkle to traditional and contemporary outfits — curated as accessible artificial fashion accessories rather than genuine diamond, gold or silver jewellery.',
      tips: [
        {
          title: 'Match Your Border & Sparkle Tone',
          description:
            'Bright, crisp sparkling AD sets enhance pastels and jewel tones, while warmer festive tones complement classic red-and-gold borders.',
        },
        {
          title: 'Daytime vs Evening Scale',
          description:
            'Choose sleek AD studs or lightweight drops for morning pujas and Rakhi; switch to statement chokers and bangles for Diwali nights or Kali Puja evenings.',
        },
        {
          title: 'Side-by-Side Photo Check',
          description:
            'Send Sutapa a photo of your saree or kurti on WhatsApp—she can place matching AD jewellery sets next to your colours before you decide.',
        },
      ],
      ctaLabel: 'Ask Sutapa for Festive AD Sets',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp for Trendy American Diamond jewellery to match festive sarees and kurtis',
      exploreAdLinkLabel: 'Explore AD Jewellery Guide',
      fallbackBadge: 'Fashion Jewellery Curation',
      fallbackTitle: 'Sparkling AD Festive Sets',
      fallbackSubtitle:
        'Photos of currently available Trendy AD chokers, earrings & bangles are shared directly by Sutapa on WhatsApp.',
    },
    budgetCard: {
      eyebrow: 'Thoughtful Budget Planning',
      heading: 'Celebrate in Your Style, Within Your Budget',
      description:
        'Shopping for one family puja or preparing outfits for an entire festive week? Share your preferred budget, festival and favourite colours on WhatsApp—Sutapa will handpick current boutique sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated or Oxidized) that suit you comfortably.',
      ctaLabel: 'See Festive Picks in My Budget',
      ctaAriaLabel:
        'Message Sutapa on WhatsApp to see festive sarees, kurtis and fashion jewellery within your budget',
    },
    updatesBanner: {
      eyebrow: 'Optional Boutique Alerts',
      heading: 'Stay Updated Before the Next Celebration',
      description:
        'Fresh festive sarees, cotton kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) arrive in small curated batches ahead of major seasons. Let Sutapa know on WhatsApp if you would occasionally like new arrival photographs sent directly to your phone.',
      permissionNote:
        'Only when you request it — personal WhatsApp messages from Sutapa, no automated spam.',
      ctaLabel: 'Get Festive Arrival Updates on WhatsApp',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp to receive occasional updates when new festive stock arrives',
    },
    crossLinks: {
      eyebrow: 'Continue Exploring',
      heading: 'Browse Our Core & Occasion Collections',
      items: [
        {
          title: 'Traditional Indian Sarees',
          description:
            'Explore classic Tussar silks, Bengali Tant & Jamdani weaves, zari-bordered festive drapes and breathable cotton sarees.',
          ctaLabel: 'Explore Traditional Sarees',
          href: '/traditional-indian-sarees',
        },
        {
          title: "Women's Kurtis",
          description:
            'Discover comfortable straight cotton kurtis, printed A-line styles and festive kurti-dupatta ensembles.',
          ctaLabel: "Explore Women's Kurtis",
          href: '/kurtis',
        },
        {
          title: 'Wedding Guest Sarees',
          description:
            'Dressing for Haldi, Mehendi, Sangeet, wedding ceremonies or receptions? View our wedding guest guide.',
          ctaLabel: 'Explore Wedding Guest Sarees',
          href: '/wedding-guest-sarees',
        },
        {
          title: 'Gold-Plated Jewellery',
          description:
            'Pair silk and zari-bordered festive sarees with timeless gold-plated necklaces, bangles and earrings.',
          ctaLabel: 'Explore Gold-Plated Jewellery',
          href: '/gold-plated-jewellery',
        },
        {
          title: 'Oxidized Jewellery',
          description:
            'Explore oxidized earrings, chokers and statement sets ideal for daytime pujas, cotton drapes and kurtis.',
          ctaLabel: 'Explore Oxidized Jewellery',
          href: '/oxidized-jewellery',
        },
        {
          title: 'Saree & Jewellery Matching Guide',
          description:
            'Pair your festive saree or kurti by colour and neckline with Trendy AD, Gold-Plated and Oxidized fashion jewellery.',
          ctaLabel: 'Open Matching Guide',
          href: '/saree-jewellery-matching-guide',
        },
      ],
    },
    faqs: {
      eyebrow: 'Helpful Answers',
      heading: 'Frequently Asked Questions About Festive Shopping at SUJOG',
      items: [
        {
          question:
            'What festive ethnic wear can I find at SUJOG Boutique?',
          answer:
            'SUJOG curates traditional Indian sarees (silk weaves, zari-bordered festive drapes, cotton-silks and Bengali Tant & Jamdani), comfortable women’s kurtis and kurti-dupatta sets, alongside matching Trendy AD fashion jewellery for celebrations year-round.',
        },
        {
          question:
            'How do I check current designs, colours and prices for a specific festival?',
          answer:
            'Tap the WhatsApp button on any festival card above (such as Diwali, Karwa Chauth or Durga Puja). Your message pre-fills that festival so Sutapa can share current boutique photos, short video clips and prices directly.',
        },
        {
          question:
            'Do you stock Bengali festival sarees like Durga Puja Tant, Jamdani and Saraswati Puja yellow weaves?',
          answer:
            'Yes. Situated in Bengali Colony, Mahavir Enclave, SUJOG keeps a cherished selection of Bengali Tant, Dhakai Jamdani, Garad and Basanti yellow weaves alongside traditional Indian sarees suited for communities across India.',
        },
        {
          question:
            'Can I match Trendy AD Jewellery with my own saree or festive kurti?',
          answer:
            'Yes! Share a daylight photograph of your outfit with Sutapa on WhatsApp or bring it into our Mahavir Enclave boutique so we can place suitable sparkling American Diamond imitation chokers, earrings or bangles next to your fabric.',
        },
        {
          question:
            'Can Sutapa help if I am shopping for multiple family festivals within a set budget?',
          answer:
            'Certainly. Tell Sutapa on WhatsApp which festivals you are dressing for and your comfortable price range, and she will put together tailored options in sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated and Oxidized).',
        },
        {
          question:
            'Can I visit SUJOG Boutique in person before a festival?',
          answer: `Yes! Visit us at ${siteConfig.address.fullText}. We are open ${siteConfig.hours.days} (${siteConfig.hours.sessionsAnd}) for relaxed browsing and in-person fabric checks.`,
        },
      ],
      moreHelpLabel: 'Ask Sutapa a Festive Styling Question',
      moreHelpAriaLabel:
        'Message Sutapa on WhatsApp with any festive saree, kurti or jewellery question',
    },
    localVisit: {
      eyebrow: 'Mahavir Enclave Showroom',
      headingPrefix: 'Shop Festive Styles in Person at',
      headingSuffix: 'Boutique',
      intro:
        'Prefer seeing festive zari sheen, woven textures and matching Trendy AD, Gold-Plated and Oxidized fashion jewellery in daylight? Visit our neighbourhood showroom in Bengali Colony, Mahavir Enclave Part-1, New Delhi — easy to reach from Dwarka, Palam, Janakpuri and Dabri.',
      addressLabel: 'Boutique Address',
      timingsLabel: 'Boutique Hours',
      openingHours: siteConfig.openingHours,
      appointmentCategoryName: 'Festive Sarees & Outfits',
      visitPageBtn: 'Store Guide & Landmarks',
    },
  },
  sareeJewelleryGuide: {
    videoTopicName: 'Saree & Jewellery Matching',
    hero: {
      eyebrow: 'Personal Styling & Matching Guide · SUJOG Boutique, New Delhi',
      h1: 'Saree and Jewellery Matching Guide',
      intro:
        'Unsure whether Trendy AD, Gold-Plated or Oxidized fashion jewellery complements your saree colour, border weave or blouse neckline? Follow this practical styling guide — or message us a daylight photo of your saree on WhatsApp for tailored boutique suggestions.',
      primaryCtaLabel: 'Share Your Outfit on WhatsApp',
      primaryCtaAriaLabel:
        'Open WhatsApp to share a photo of your saree or kurti for personal jewellery matching advice from Sutapa',
      secondaryCtaLabel: 'Match by Saree Colour',
      shareOutfitJumpLabel: 'Already have a saree?',
      heroImageAlt:
        'Handpicked traditional Indian sarees at SUJOG Boutique ready for complementary fashion jewellery styling',
      curatedByLine: 'Styling Advice by Sutapa Sanyal',
      visitStoreLink: 'Visit Mahavir Enclave Store',
    },
    anchorNav: {
      eyebrow: 'Jump to Styling Advice',
      heading: 'Quick Matching Sections',
      helperText:
        'Pick any topic below to explore fabric matching, 10 saree colour rules or neckline balance.',
      shortLabels: {
        'share-your-outfit': 'Share Outfit Photo',
        'fabric-matching': 'By Saree Fabric',
        'colour-matching': 'By Saree Colour',
        'neckline-guide': 'Blouse Neckline',
        'kurti-jewellery': 'Kurti Jewellery',
        'ad-jewellery': 'Trendy AD Sets',
        'styling-videos': 'Styling Videos',
      },
    },
    shareOutfit: {
      eyebrow: '1-on-1 Personal Matching on WhatsApp',
      heading: "Already Have a Saree? Let's Complete Your Look.",
      description:
        'You do not have to guess from crowded shelves. Snap a quick picture of the saree or kurti you already own and message Sutapa on WhatsApp. She pairs your border tone, weave and occasion with sparkling Trendy AD Jewellery pieces right in our Mahavir Enclave boutique.',
      garmentOnlyNote:
        'Please share a photo of your garment, saree border or kurti flat-lay only — no face or personal photos are required.',
      howItWorksLabel: 'How Outfit Matching Works',
      steps: [
        'Take a clear daylight photo of your saree border, pallu or kurti.',
        'Tap the WhatsApp button below and tell Sutapa your occasion and budget comfort.',
        'Receive photos of matching AD earrings, chokers or sets alongside prices.',
      ],
      ctaLabel: 'Share Your Outfit on WhatsApp',
      ctaAriaLabel:
        'Message Sutapa on WhatsApp to share a photo of your garment for matching jewellery advice',
      attachmentNote:
        'Opens WhatsApp directly so you can attach a garment photo from your phone. No photos are uploaded or stored on this website.',
    },
    fabricMatching: {
      eyebrow: 'Match Texture & Border Weight',
      heading: 'How to Pair Jewellery by Saree Fabric',
      subtitle:
        'The drape weight and border richness of your saree decide whether statement necklaces or breezy earrings look most balanced.',
      jewelleryPairingLabel: 'Jewellery Balance',
      cautionLabel: 'Keep It Balanced',
      items: {
        silk: {
          tag: 'Rich Sheen & Zari Weaves',
          title: 'Silk Sarees',
          guidance:
            'Traditional silk blends and woven celebratory sarees already carry lustre along the pallu and border, so jewellery works best when it mirrors that warmth without crowding.',
          adPairing:
            'Pair clean silk borders with sparkling Trendy AD necklace sets, layered chokers or neat traditional jhumkas matched to the border tone.',
          cautionNote:
            'If both the saree border and blouse carry heavy motifs, skip oversized long chains and focus on structured earrings.',
          ctaLabel: 'Explore Traditional Sarees',
        },
        cotton: {
          tag: 'Breathable Everyday & Daytime Comfort',
          title: 'Cotton Sarees',
          guidance:
            'Crisp or soft cotton sarees look effortlessly poised when styled with lightweight, unhurried ornaments that keep daytime wear airy.',
          adPairing:
            'Understated Trendy AD studs, sleek drop earrings or compact everyday pendants suit cotton sarees seamlessly.',
          cautionNote:
            'Avoid bulky layered necklaces on casual daytime cottons that pull attention away from clean woven borders.',
          ctaLabel: 'Explore Cotton & Everyday Sarees',
        },
        'jamdani-woven': {
          tag: 'Artisanal Bengali Heritage',
          title: 'Jamdani & Woven Sarees',
          guidance:
            'Dhakai Jamdani, Bengali Tant and artisanal motifs carry intricate handwoven texture across the body — subtle jewellery lets the weave take centre stage.',
          adPairing:
            'Try delicate AD drop earrings, medium floral studs or a sleek single choker paired with classic bangle accents.',
          cautionNote:
            'Skip heavy cascading bib necklaces over busy all-over Jamdani butis so the woven motifs stay clear.',
          ctaLabel: 'Explore Bengali & Jamdani Sarees',
        },
        'printed-floral': {
          tag: 'Cheerful Prints & Flowing Drapes',
          title: 'Printed & Floral Sarees',
          guidance:
            'Floral prints and multi-toned patterns naturally carry movement and colour, so unified neutral sparkle creates an instant anchor.',
          adPairing:
            'Crisp, clear Trendy AD studs, slender hoops or clean solid drops echo one dominant accent hue without adding visual noise.',
          cautionNote:
            'Avoid busy multi-stone statement sets stacked over dense all-over floral or geometric prints.',
          ctaLabel: 'Explore Saree Styles',
        },
        'festive-wedding': {
          tag: 'Receptions, Sangeet & Pujas',
          title: 'Festive & Wedding Guest Sarees',
          guidance:
            'Evening lights and celebratory family venues call for crisp brilliance that photographs gracefully from ceremony to dinner.',
          adPairing:
            'Match festive and wedding guest sarees with shimmering Trendy AD choker sets, statement drops and sparkling bracelets matched to blouse necklines.',
          cautionNote:
            'Choose either heavy dramatic earrings or a full choker set — wearing the largest of everything at once can feel tiring.',
          ctaLabel: 'Explore Wedding Guest Sarees',
        },
      },
    },
    colourMatching: {
      eyebrow: 'Interactive Saree Colour Guide',
      heading: 'What Jewellery Goes with Your Saree Colour?',
      subtitle:
        'Select your saree shade below to see Sutapa’s jewellery tone, earring, necklace and accessory pairing ideas — then ask for current boutique options on WhatsApp.',
      selectorLabel: 'Choose your saree colour',
      allCombinationsDetailsLabel: 'View All 10 Saree Colour Combinations at a Glance',
      fields: {
        toneLabel: 'Best Jewellery Tone',
        earringsLabel: 'Earrings to Try',
        necklaceLabel: 'Necklace Guidance',
        occasionLabel: 'Evening vs Daytime Note',
        minimalLabel: 'Minimal Finishing Touch',
      },
      ctaLabel: 'Ask Sutapa About This Combination',
      ctaAriaLabelTemplate:
        'Ask Sutapa on WhatsApp for matching jewellery ideas for a {colour} saree',
      items: {
        'red-maroon': {
          name: 'Red and Maroon',
          swatchDescription: 'Crimson, sindoor red & deep wine maroon',
          bestTone:
            'Warm festive AD sparkle, antique golden tones or bright classic pearl-and-AD contrast.',
          earrings:
            'Statement Trendy AD jhumkas, chandbalis or sparkling teardrop earrings.',
          necklace:
            'A structured single-row AD choker for lower necklines, or skip the necklace if wearing heavy borders.',
          occasionNote:
            'Rich for Karwa Chauth, weddings and Sindoor Khela mornings; go lighter on earrings for daytime temple visits.',
          minimalAdvice:
            'Pair with classic red/white or sleek AD bangles rather than stacking multiple rings.',
        },
        green: {
          name: 'Green',
          swatchDescription: 'Emerald, bottle green, mehendi & parrot green',
          bestTone:
            'Crisp, clear Trendy AD sparkle adds luminous contrast against rich jewel greens.',
          earrings:
            'Shimmering AD drops, floral clusters or medium traditional jhumkas.',
          necklace:
            'A delicate collar AD necklace lifts plain green silks; skip the necklace with embroidered collars.',
          occasionNote:
            'Ideal for Mehendi afternoons and Teej celebrations — choose breezy drops by day, choker sets by night.',
          minimalAdvice:
            'Keep bracelets slim so green bangles or mehendi work remains visible.',
        },
        'yellow-mustard': {
          name: 'Yellow and Mustard',
          swatchDescription: 'Haldi yellow, marigold, basanti & mustard gold',
          bestTone:
            'Warm golden accents or pearl-accented Trendy AD sparkle that feels joyful yet refined.',
          earrings:
            'Medium jhumkas, pearl-drop earrings or sunny floral AD studs.',
          necklace:
            'Light single-line pearl or delicate AD strand for round/sweetheart necklines.',
          occasionNote:
            'Beloved for Haldi, Saraswati Puja and daytime visits — avoid overly heavy evening pieces before noon.',
          minimalAdvice:
            'Let your yellow drape shine with a crisp bindi and one delicate bangle set.',
        },
        'blue-navy': {
          name: 'Blue and Navy',
          swatchDescription: 'Royal blue, midnight navy & peacock teal',
          bestTone:
            'Bright, cool crystal-clear Trendy AD sets stand out effortlessly against deep blue.',
          earrings:
            'Sleek vertical AD drop earrings or angular geometric chandelier drops.',
          necklace:
            'Fitted clear AD collar necklace looks striking against evening navy silk or reception drapes.',
          occasionNote:
            'Daytime peacock blues shine in crisp AD studs; evening midnight blues dazzle with full AD choker sets.',
          minimalAdvice:
            'A single sparkling AD bracelet keeps blue evening styling crisp and modern.',
        },
        pink: {
          name: 'Pink',
          swatchDescription: 'Rani pink, rose magenta, blush & dusty rose',
          bestTone:
            'Bright clear Trendy AD sets freshen rani pinks; soft pearl-and-AD tones flatter rose blushes.',
          earrings:
            'Sparkling AD chandbalis for rani magenta; dainty stud-drops for soft rose pink.',
          necklace:
            'A dainty curved AD necklace works gracefully on clean pink pallus and V-necks.',
          occasionNote:
            'Fresh for Sangeet evenings and family receptions — balance festive rani with airy drop earrings.',
          minimalAdvice:
            'Pair with neutral festive clutch tones and restrained wristwear.',
        },
        black: {
          name: 'Black',
          swatchDescription: 'Classic charcoal black & evening black drapes',
          bestTone:
            'Full-sparkle clear Trendy AD fashion jewellery creates iconic high-contrast evening radiance.',
          earrings:
            'Long sparkling AD danglers or bold solitaire-look AD studs.',
          necklace:
            'Sleek choker or fine cascading AD V-necklace paired with a tailored black blouse.',
          occasionNote:
            'Designed especially for cocktail evenings, dinner gatherings and modern festive nights.',
          minimalAdvice:
            'Keep hair neatly pinned or swept to one side so crisp AD earrings catch every bit of light.',
        },
        'white-ivory': {
          name: 'White and Ivory',
          swatchDescription: 'Milk white, off-white, cream & lal-paar ivory',
          bestTone:
            'Clear AD sparkle looks crisp on ivory reception wear; warm accents or pearl touches enrich cream borders.',
          earrings:
            'Medium jhumkas or pearl-drop AD earrings for classic Bengali lal-paar or festive off-white weaves.',
          necklace:
            'Subtle multi-strand or medium traditional AD choker fills bare cream necklines gracefully.',
          occasionNote:
            'Effortless for morning Ashtami pujas, Poila Boishakh and serene daytime elegance.',
          minimalAdvice:
            'Add one classic bangle accent or red-white ceremonial touch and keep rings minimal.',
        },
        purple: {
          name: 'Purple',
          swatchDescription: 'Deep plum, wine violet, jamuni & mauve',
          bestTone:
            'Cool, luminous Trendy AD sparkle brings brightness without competing with royal purple.',
          earrings:
            'Medium AD chandelier drops or clean teardrop studs.',
          necklace:
            'Fitted single-line AD choker or delicate pendant chain depending on border richness.',
          occasionNote:
            'Well suited for Diwali parties, winter receptions and celebratory evening dinners.',
          minimalAdvice:
            'Avoid introducing extra competing colours on fingers or wrists — stay with clear AD sparkle.',
        },
        pastel: {
          name: 'Pastel shades',
          swatchDescription: 'Mint, peach, powder blue, lilac & soft ivory-pink',
          bestTone:
            'Delicate, bright clear Trendy AD pieces preserve the breezy delicacy of soft pastels.',
          earrings:
            'Dainty AD drop earrings, featherlight leaf motifs or refined cluster studs.',
          necklace:
            'Slim collar AD necklace or light chain pendant that leaves airy breathing room on the collarbone.',
          occasionNote:
            'Gorgeous for sunlit weddings, engagement lunches and warm-weather celebrations.',
          minimalAdvice:
            'Skip heavy armfuls of stacked bangles; a single thin sparkling AD bracelet looks graceful.',
        },
        'multicoloured-prints': {
          name: 'Multicoloured prints',
          swatchDescription: 'Printed florals, Kalamkari motifs & vibrant multi-hues',
          bestTone:
            'Neutral crisp Trendy AD sparkle ties multiple saree hues together calmly.',
          earrings:
            'Clean AD solitaire-style studs, short neat drops or compact jhumkas matching one accent colour.',
          necklace:
            'Usually skip necklaces on busy prints so the chest does not look visually crowded.',
          occasionNote:
            'Great for daytime get-togethers, office festivities and casual outings.',
          minimalAdvice:
            'Let the print lead — stick to tidy earrings and a watch or slim bangle.',
        },
      },
    },
    necklineGuide: {
      eyebrow: 'Easy Visual Proportion Reference',
      heading: 'Blouse Neckline & Jewellery Balance Guide',
      subtitle:
        'A simple guide to matching neckpiece silhouettes with how your blouse is tailored.',
      flexibilityNote:
        'These are friendly starting proportions rather than strict rules — choose whatever makes you feel poised and comfortable.',
      ctaLabel: 'Ask About Your Blouse Neckline',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp for jewellery styling based on your blouse neckline',
      items: {
        round: {
          title: 'Round Neck',
          suggestion:
            'Curved chokers or short collar AD necklaces follow the natural curve of a round neckline cleanly.',
          balanceTip:
            'Pair a short curved neckpiece with neat studs rather than overly long drops.',
        },
        'v-neck': {
          title: 'V-Neck',
          suggestion:
            'Y-shaped pendants or gently tapering AD necklaces echo the V-line and elongate the neckline gracefully.',
          balanceTip:
            'Or leave the V-neck clear and frame the face with sleek vertical drop earrings.',
        },
        boat: {
          title: 'Boat Neck',
          suggestion:
            'Wide boat necklines look cleanest when the collarbone stays open — highlight with expressive jhumkas or AD chandelier earrings.',
          balanceTip:
            'Usually skips necklaces so the horizontal shoulder line feels crisp and intentional.',
        },
        high: {
          title: 'High Neck / Collar',
          suggestion:
            'Focus all attention near the face with statement AD drop earrings, studs or festive chandbalis.',
          balanceTip:
            'A slim bracelet or bangle completes the outfit cleanly without competing near the chin.',
        },
        square: {
          title: 'Square Neck',
          suggestion:
            'Clean geometric AD chokers or structured short necklaces frame open square necklines neatly.',
          balanceTip:
            'Avoid necklaces longer than the blouse edge so it sits cleanly inside the frame.',
        },
        deep: {
          title: 'Deep Neck',
          suggestion:
            'Fill wide evening necklines with a balanced Trendy AD collar set or paired medium necklace and matching drops.',
          balanceTip:
            'Keep earrings proportional to your pallu pinning style (free-flowing vs neatly pleated).',
        },
      },
    },
    kurtiJewellery: {
      eyebrow: 'Everyday to Festive Styling',
      heading: 'Matching Jewellery with Kurtis',
      subtitle:
        'Kurtis do not need a saree to shine — small changes in earrings and finishing pieces elevate the exact same silhouette from weekday to celebration.',
      ctaLabel: 'Ask Jewellery Tips for Kurtis',
      ctaAriaLabel:
        'Ask Sutapa on WhatsApp for jewellery styling and earrings for women’s kurtis',
      links: {
        kurtis: "Explore Women's Kurtis",
        cottonKurtis: 'Explore Cotton Kurtis',
        adJewellery: 'Explore AD Jewellery',
        goldPlatedJewellery: 'Explore Gold-Plated Jewellery',
        oxidizedJewellery: 'Explore Oxidized Jewellery',
      },
      items: {
        'everyday-cotton': {
          title: 'Everyday Cotton Kurtis',
          recommendation:
            'Lightweight AD studs, tiny drops or clean everyday hoop earrings keep cotton styling fresh and practical.',
          accessoryTip: 'Skip neckpieces during warm errands; focus on comfy studs.',
        },
        'office-wear': {
          title: 'Office Wear Kurtis',
          recommendation:
            'Refined solitaire-style AD studs or sleek short bar-drops maintain crisp professionalism from morning meetings onward.',
          accessoryTip: 'A single delicate AD bracelet beside your watch looks composed.',
        },
        printed: {
          title: 'Printed Kurtis',
          recommendation:
            'Compact, solid-sparkle AD earrings create calm visual anchor points against vibrant Kalamkari or floral prints.',
          accessoryTip: 'Match one background shade rather than multiple coloured stones.',
        },
        embroidered: {
          title: 'Embroidered Kurtis',
          recommendation:
            'Medium jhumkas or neat AD chandbalis highlight detailed yoke embroidery while leaving the chest embroidery visible.',
          accessoryTip: 'Let the yoke work act as your built-in necklace.',
        },
        festive: {
          title: 'Festive Kurtis',
          recommendation:
            'Pair solid or zari-touched festive kurti-dupatta sets with a sparkling Trendy AD choker or statement earrings and bangles.',
          accessoryTip: 'Drape the dupatta slightly to one side if wearing a statement AD choker.',
        },
      },
    },
    adJewellery: {
      eyebrow: 'Curated at SUJOG Boutique',
      heading: 'Add a Little Sparkle with Trendy AD Jewellery',
      intro:
        'Looking for one place to match your saree, blouse or festive kurti without hunting through crowded jewellery markets? Explore SUJOG’s handpicked Trendy AD fashion jewellery sets, earrings and bracelets — curated directly alongside our ethnic outfits.',
      clarificationNote:
        'What is Trendy AD Jewellery? Trendy American Diamond (AD) fashion jewellery at SUJOG Boutique is designed to add sparkle to traditional and contemporary outfits. It is curated as accessible artificial fashion jewellery rather than genuine diamond, gold or silver jewellery.',
      budgetNote:
        'Flexible Options Across Budgets: Whether you want everyday AD studs or a full sparkling evening necklace set for weddings and pujas, Sutapa shares current boutique photographs and prices across comfortable budget ranges on WhatsApp.',
      primaryCtaLabel: 'Get AD Jewellery Photos & Prices',
      primaryCtaAriaLabel:
        'Message Sutapa on WhatsApp for available Trendy AD fashion jewellery photos and prices',
      budgetCtaLabel: 'Ask Jewellery Within My Budget',
      budgetCtaAriaLabel:
        'Ask Sutapa on WhatsApp for Trendy AD fashion jewellery sets within your budget',
      exploreAdLinkLabel: 'Explore AD Jewellery',
      exploreGoldPlatedLinkLabel: 'Explore Gold-Plated Jewellery',
      exploreOxidizedLinkLabel: 'Explore Oxidized Jewellery',
      trioEyebrow: 'Three Matching Jewellery Collections',
      trioHeading: 'Choose the Finish That Matches Your Outfit',
      trioSubtitle:
        'Compare sparkling Trendy AD for evening celebrations, warm Gold-Plated Jewellery for classic silks and Pujas, and expressive Oxidized Jewellery for handloom cotton sarees and kurtis.',
      fallbackBadge: 'Fashion Jewellery Curation',
      fallbackTitle: 'Sparkling Trendy AD Sets',
      fallbackSubtitle:
        'Send your saree or kurti photo on WhatsApp so Sutapa can show available AD earrings, chokers & bracelets side by side.',
    },
    finishComparison: {
      eyebrow: 'Side-by-Side Comparison',
      heading: 'Trendy AD vs Gold-Plated vs Oxidized Jewellery',
      intro:
        'Compare SUJOG’s three fashion jewellery collections by overall look, outfit pairing, occasion suitability and general care considerations.',
      clarificationNote:
        'Important note: These categories describe broad decorative finishes and styles that can overlap. Trendy AD is artificial fashion jewellery (not natural diamonds) and Gold-Plated Jewellery is not solid gold. We do not make blanket claims regarding base metal composition, plating thickness, tarnish resistance, hypoallergenic properties or longevity — please confirm details for any specific piece on WhatsApp.',
      fields: {
        appearanceLabel: 'General appearance',
        outfitLabel: 'Outfit pairing',
        occasionLabel: 'Suitable occasions',
        stylingLabel: 'Styling preference',
        careLabel: 'General care',
      },
      items: [
        {
          id: 'ad',
          name: 'Trendy AD Jewellery',
          appearance: 'Bright, crisp crystal-like sparkle inspired by a diamond-look finish.',
          outfitPairing: 'Reception drapes, evening silk sarees, pastel weaves and dressy festive kurtis.',
          occasionSuitability: 'Evening parties, receptions, sangeet functions and celebratory dinners.',
          stylingPreference: 'Studs or slender drops for subtle shimmer, or a fitted choker set for full glamour.',
          careConsiderations: 'Apply perfume first, wipe gently with a soft dry cloth and store separately away from moisture.',
          href: '/american-diamond-jewellery',
          ctaLabel: 'Explore Trendy AD Jewellery',
        },
        {
          id: 'gold-plated',
          name: 'Gold-Plated Jewellery',
          appearance: 'Warm golden tone across traditional motifs, jhumkas and coordinated necklace sets.',
          outfitPairing: 'Classic silk sarees, red-and-gold borders, Bengali festive drapes and ethnic kurtas.',
          occasionSuitability: 'Pujas, Diwali, Karwa Chauth, daytime wedding ceremonies and family festivals.',
          stylingPreference: 'Pairs naturally with zari borders and classic bun or open-hair traditional styling.',
          careConsiderations: 'Keep away from sprays, sweat and water; store individually inside a dry pouch or box.',
          href: '/gold-plated-jewellery',
          ctaLabel: 'Explore Gold-Plated Jewellery',
        },
        {
          id: 'oxidized',
          name: 'Oxidized Jewellery',
          appearance: 'Darkened, vintage-inspired metallic finish, often with bold motifs or subtle enamel-style accents.',
          outfitPairing: 'Cotton and handloom sarees, Tant weaves, solid everyday kurtis and Indo-western silhouettes.',
          occasionSuitability: 'Daytime events, office wear, college, Navratri and artistic festive styling.',
          stylingPreference: 'Anchor minimal prints with one statement necklace or pair of oversized earrings without heavy glare.',
          careConsiderations: 'Avoid water and harsh cleaners; wipe dry after wearing and keep sealed from humidity.',
          href: '/oxidized-jewellery',
          ctaLabel: 'Explore Oxidized Jewellery',
        },
      ],
    },
    videosFallback: {
      eyebrow: 'Style with Sutapa on YouTube',
      heading: 'See Draping, Colour & Styling Ideas in Motion',
      description:
        'Explore our Style with Sutapa video corner and YouTube channel for practical styling insights, or message Sutapa directly on WhatsApp for quick pairing advice for your saree.',
      styleWithSutapaBtn: 'Explore Style with Sutapa',
      youtubeBtn: 'Watch on YouTube',
      whatsappBtn: 'Ask Sutapa on WhatsApp',
      whatsappAriaLabel:
        'Chat with Sutapa on WhatsApp for saree and jewellery styling advice',
    },
    crossLinks: {
      eyebrow: 'Explore Complete Outfits',
      heading: 'Continue Browsing SUJOG Collections',
      items: [
        {
          title: 'Traditional Indian Sarees',
          description:
            'Explore handpicked silk weaves, Bengali Tant, Jamdani and classic drapes suited for every saree colour above.',
          ctaLabel: 'Explore Sarees',
          href: '/traditional-indian-sarees',
        },
        {
          title: "Women's Kurtis in Delhi",
          description:
            'Find everyday cotton, printed and festive kurtis that pair seamlessly with light AD earrings.',
          ctaLabel: 'Explore Kurtis',
          href: '/kurtis',
        },
        {
          title: 'Trendy AD Jewellery',
          description:
            'Browse neckpieces, chokers, statement earrings and festive bangles designed to sparkle effortlessly.',
          ctaLabel: 'Explore AD Jewellery',
          href: '/american-diamond-jewellery',
        },
        {
          title: 'Wedding Guest Sarees',
          description:
            'Plan Haldi, Mehendi, Sangeet and Reception drapes alongside sparkling wedding jewellery matches.',
          ctaLabel: 'Wedding Guest Guide',
          href: '/wedding-guest-sarees',
        },
        {
          title: 'Festive Sarees & Outfits',
          description:
            'Discover colour and jewellery suggestions tailored for Diwali, Karwa Chauth, Durga Puja and Kojagori Lakshmi Puja.',
          ctaLabel: 'Festive Collection',
          href: '/festive-sarees',
        },
        {
          title: 'Style with Sutapa',
          description:
            'Discover Indian fabric guides, draping comfort tips and boutique styling videos.',
          ctaLabel: 'Watch Style with Sutapa',
          href: '/style-with-sutapa',
        },
      ],
    },
    faqs: {
      eyebrow: 'Styling Questions Answered',
      heading: 'Frequently Asked Questions on Saree & Jewellery Matching',
      items: [
        {
          question: 'How do I choose the right jewellery for a saree?',
          answer:
            'Start by balancing two details: fabric weight and border work. Heavy silk or broad zari borders already draw the eye, so a structured AD necklace or focused jhumkas work best, while lighter cottons, Jamdani weaves or florals glow with delicate AD drops or studs.',
        },
        {
          question: 'What jewellery goes well with silk sarees?',
          answer:
            'Silk sarees look poised with sparkling Trendy AD choker sets, structured medium necklaces or classic traditional jhumkas matched to the border hue. If your blouse neckline and pallu are heavily woven, let statement earrings take the lead.',
        },
        {
          question: 'Can I wear AD jewellery with traditional sarees?',
          answer:
            'Yes — Trendy American Diamond (AD) fashion jewellery pairs wonderfully with traditional silk, Tant, Jamdani and festive bordered sarees because its clean sparkle brightens deep jewel tones, red-maroon drapes and soft pastels alike without heavy weight.',
        },
        {
          question: 'Should I wear a necklace or just earrings with a saree?',
          answer:
            'Follow your blouse neckline and comfort: high-neck, boat-neck or heavy-collar blouses usually shine best with statement earrings alone, whereas open round, square or deep necklines give a clean frame for an AD choker or sleek necklace.',
        },
        {
          question: 'Can I share a photo of my saree to get matching suggestions?',
          answer:
            'Yes! Simply tap "Share Your Outfit on WhatsApp" above and send a clear daylight photograph of your saree, border or kurti garment. Sutapa will show you matching Trendy AD jewellery pieces right alongside prices.',
        },
        {
          question: 'Do you have matching options across different budgets?',
          answer:
            'Yes. Whether you are looking for neat everyday earrings, light festive drops or sparkling wedding choker sets, share your comfortable budget range on WhatsApp and Sutapa will shortlist available pieces that fit cleanly.',
        },
      ],
      moreHelpLabel: 'Ask Sutapa Another Styling Question',
      moreHelpAriaLabel:
        'Message Sutapa on WhatsApp with another saree and jewellery matching question',
    },
    localVisit: {
      eyebrow: 'Try Matching Pieces In Person',
      headingPrefix: 'Style Your Outfit at',
      headingSuffix: 'Boutique',
      intro:
        'Want to hold sparkling AD sets beside your saree border before choosing? Bring your saree or blouse to our showroom in Bengali Colony, Mahavir Enclave Part-1, New Delhi — easy to reach from Dwarka, Palam and Janakpuri.',
      addressLabel: 'Boutique Address',
      timingsLabel: 'Boutique Hours',
      openingHours: siteConfig.openingHours,
      appointmentCategoryName: 'Saree & Jewellery Matching Session',
      visitPageBtn: 'Store Guide & Landmarks',
    },
  },
  visitUs: {
    hero: {
      eyebrow: `Neighbourhood Fashion Boutique · ${siteConfig.address.locality}, ${siteConfig.address.city}`,
      h1Prefix: 'Visit',
      h1Suffix: 'Boutique in Mahavir Enclave, Delhi',
      subtitle: `Welcome to our neighbourhood boutique in ${siteConfig.address.colony} (${siteConfig.address.landmark}), ${siteConfig.address.locality}, where women and families across communities can examine saree weaves in natural daylight, compare comfortable kurtis and receive warm, personal guidance from ${siteConfig.founder.name}.`,
      directionsBtn: 'Get Directions',
      whatsappDirectionsBtn: 'WhatsApp for Directions',
    },
    details: {
      addressEyebrow: 'Address & Landmark',
      addressHeadingSuffix: 'Boutique Address',
      addressLines: {
        street: siteConfig.address.street,
        colony: siteConfig.address.colony,
        landmark: siteConfig.address.landmark,
        locality: siteConfig.address.locality,
        cityPinCountry: `${siteConfig.address.cityPin}, ${siteConfig.address.country}`,
      },
      copyAddressBtn: 'Copy Address',
      copiedAddressBtn: 'Address Copied',
      copyConfirmMessage: 'Full boutique address copied to your clipboard.',
      copyFallbackNote: 'Please select and copy the address lines shown above.',
      directionsBtn: 'Get Directions',
      viewOnGooglePrefix: 'View',
      viewOnGoogleSuffix: 'on Google Maps',
      hoursCardTitle: 'Opening Hours',
      daysValue: siteConfig.hours.days,
      morningTime: siteConfig.hours.morning,
      eveningTime: siteConfig.hours.evening,
      closedNote: siteConfig.hours.closedNote,
      walkInNote: 'Walk-ins welcome during boutique hours.',
      callBoutiqueBtn: 'Call Boutique',
      whatsappAssistBtn: 'WhatsApp for Assistance',
      verifiedMapPrefix: '— Google Maps',
      openInMapsShort: 'Open in Google Maps',
      landmarkEyebrow: 'Directions & Landmark Guide',
      landmarkHeadingPrefix: 'Find',
      landmarkHeadingMid: 'Near Kali Mandir',
      landmarkBody:
        'Use Google Maps directions below or message Sutapa directly on WhatsApp if you would like landmark guidance before heading to the boutique.',
      landmarkCards: [
        {
          title: `Landmark: ${siteConfig.address.landmark}`,
          description: `Located on the ground floor at ${siteConfig.address.street} in ${siteConfig.address.colony}, ${siteConfig.address.locality}.`,
        },
        {
          title: 'Warm In-Person Guidance',
          description: `Feel authentic saree fabrics, compare comfortable daily kurti fits and coordinate Trendy AD Jewellery directly with ${siteConfig.founder.name}.`,
        },
      ],
      openMapsCardBtn: 'Open Google Maps Directions',
    },
    preVisit: {
      eyebrow: 'Plan Ahead or Drop In',
      heading: 'Request a Boutique Appointment or Preview Designs First',
      subtitle:
        'Appointments are completely optional — you are always welcome to visit during opening hours. If you would like personal timing or want to preview current pieces beforehand, message Sutapa directly on WhatsApp.',
      cardEyebrow: 'Pre-Visit Collection Enquiry',
      cardTitle: 'See Recent Sarees, Kurtis & AD Jewellery Before You Visit',
      cardBody: `Want to check current photographs, colours and prices before coming to ${siteConfig.address.locality}? Ask Sutapa to share recent boutique designs on WhatsApp.`,
      cardBtn: 'Ask for Recent Designs & Prices',
      cardNote:
        'Sutapa replies personally with photographs of currently available pieces.',
    },
    explore: {
      eyebrow: 'Inside the Boutique',
      headingPrefix: 'What You Can Explore at',
      headingSuffix: '',
      subtitle:
        'Discover a curated selection of sarees, comfortable kurtis and matching fashion jewellery selected personally for quality, comfort and graceful presentation.',
      cards: [
        {
          title: 'Traditional Indian Sarees',
          tag: 'Silk, Jamdani, Tant & Cotton',
          description:
            'Compare handpicked Bengali Tant cotton sarees, artisanal Jamdani motifs, celebratory festive silks and light everyday drapes in natural daylight.',
          ctaLabel: 'Explore Sarees',
          href: '/traditional-indian-sarees',
        },
        {
          title: "Women's Kurtis",
          tag: 'Cotton, Printed & Festive Cuts',
          description:
            'Browse breathable daily cotton kurtis, comfortable A-line cuts, embroidered tunics and coordinated festive kurti-dupatta sets.',
          ctaLabel: 'Explore Kurtis',
          href: '/kurtis',
        },
        {
          title: 'Trendy AD Jewellery',
          tag: 'American Diamond Fashion Sets',
          description:
            'Discover sparkling American Diamond fashion necklaces, earrings and bangles designed to complement sarees, kurtis and celebration wear.',
          ctaLabel: 'Explore AD Jewellery',
          href: '/american-diamond-jewellery',
        },
      ],
      alsoExploreLabel: 'Also explore:',
      alsoExploreBengali: 'Bengali Sarees',
      alsoExploreCotton: 'Cotton Kurtis',
      alsoExploreFull: 'Full Collection Showcase',
    },
    nearby: {
      eyebrow: 'South-West & West Delhi Visitors',
      headingPrefix: 'Visiting',
      headingSuffix: 'from Nearby Neighbourhoods',
      body: 'Planning a visit from Dwarka, Palam, Dashrathpuri, Janakpuri or Dabri? Drop by our Mahavir Enclave Part-1 boutique in person — or, if you are shopping from CR Park, South Delhi, Gurugram, Noida or elsewhere in Delhi-NCR, explore our Delhi-NCR Shopping & Delivery guide for WhatsApp-assisted orders and ₹1,000+ free shipping.',
      whatsappDirectionsBtn: 'WhatsApp for Directions',
      directionsBtn: 'Get Directions',
    },
    faqs: {
      eyebrow: 'Visitor Information',
      headingPrefix: 'Frequently Asked Questions About Visiting',
      headingSuffix: '',
      items: [
        {
          question: 'Where is SUJOG Boutique located?',
          answer: `${siteConfig.officialName} is located at ${siteConfig.address.fullText}, ${siteConfig.address.country}. It is situated on the ground floor near Kali Mandir in Bengali Colony.`,
        },
        {
          question: 'What are the boutique opening hours?',
          answer: `We are open ${siteConfig.hours.days} in two convenient sessions: ${siteConfig.hours.morning} in the morning and ${siteConfig.hours.evening} in the evening (${siteConfig.hours.closedNote}).`,
        },
        {
          question: 'Is SUJOG open on Sundays?',
          answer: `Yes, ${siteConfig.officialName} is open on Sundays during regular boutique hours (${siteConfig.hours.morning} and ${siteConfig.hours.evening}).`,
        },
        {
          question: 'Is SUJOG closed on Mondays?',
          answer: `Yes, the boutique remains closed on Mondays (${siteConfig.hours.closedNote}). You can still message Sutapa on WhatsApp on Mondays to share collection queries for the rest of the week.`,
        },
        {
          question: 'Do I need an appointment before visiting?',
          answer: `No appointment is mandatory — walk-in visits are warmly welcomed ${siteConfig.hours.days} during boutique hours. If you prefer personalised assistance or want Sutapa to keep specific saree or kurti styles ready, you may optionally request a boutique visit time on WhatsApp.`,
        },
        {
          question: 'Can I enquire about sarees and kurtis before visiting?',
          answer:
            'Yes. You are welcome to connect with Sutapa on WhatsApp before visiting to ask about traditional Indian sarees, Bengali weaves, everyday cotton kurtis or fashion jewellery (Trendy AD, Gold-Plated & Oxidized) suited to your occasion.',
        },
        {
          question: 'Can I request photographs and prices through WhatsApp?',
          answer:
            'Yes. SUJOG operates as a digital showroom supported by personal WhatsApp assistance — Sutapa shares current photographs, colour options, short fabric clips and prices directly on WhatsApp.',
        },
        {
          question: 'Can Sutapa help me select matching jewellery?',
          answer:
            'Yes. You can bring your saree or kurti in person or send a photograph on WhatsApp, and Sutapa will help coordinate matching Trendy AD, Gold-Plated or Oxidized fashion jewellery, bangles or Bengali ceremonial accents.',
        },
      ],
    },
    bottomAssist: {
      eyebrow: 'Direct Boutique Assistance',
      heading: 'Need Help Finding the Boutique or Planning Your Visit?',
      subtitle: `Call or WhatsApp ${siteConfig.founder.name} directly at ${siteConfig.phone} during our opening hours (${siteConfig.hours.summary}), or send an enquiry online.`,
      whatsappBtn: 'WhatsApp for Assistance',
      callBtn: 'Call Boutique',
      contactFormBtn: 'Contact Form',
    },
    gallery: {
      eyebrow: 'Real Boutique Views',
      heading: 'A Glimpse Inside Our Boutique',
      subtitle:
        "Step through our showroom in Mahavir Enclave, New Delhi — from curated traditional Indian sarees and women's kurtis to our illuminated AD jewellery collection.",
      viewLarger: 'View larger photo',
      viewShort: 'Enlarge',
      prevAria: 'Previous boutique photograph',
      nextAria: 'Next boutique photograph',
      lightboxSubtitle: 'Boutique Gallery',
      lightboxCloseAria: 'Close enlarged boutique photograph',
      items: {
        'SJ-BTQ-013': {
          title: 'Showroom and Counter',
          caption:
            'Our welcoming showroom floor and assistance counter ready for relaxed in-person visits.',
          alt: 'Showroom interior and assistance counter at SUJOG Boutique in New Delhi',
        },
        'SJ-BTQ-002': {
          title: 'Illuminated Jewellery Wall',
          caption:
            'Our curated AD jewellery collection displayed on an illuminated wall for easy comparison alongside your outfit.',
          alt: 'Illuminated wall showcasing the AD jewellery collection at SUJOG Boutique in New Delhi',
        },
        'SJ-BTQ-007': {
          title: 'Kurti and Saree Rack',
          caption:
            "Everyday and festive women's kurtis displayed neatly beside curated saree selections.",
          alt: "Kurti and saree display rack featuring women's kurtis in Delhi at SUJOG Boutique",
        },
        'SJ-BTQ-008': {
          title: 'Saree Showcase',
          caption:
            'A vibrant selection of drapes arranged so you can inspect borders, weaves and colour tones comfortably.',
          alt: 'Saree showcase inside our traditional Indian saree boutique at SUJOG Boutique in New Delhi',
        },
        'SJ-BTQ-010': {
          title: 'Hanging Sarees',
          caption:
            'Curated sarees hung for a clear view of drape, contrast borders and pallu styling.',
          alt: 'Hanging saree display inside SUJOG Boutique in New Delhi',
        },
        'SJ-BTQ-012': {
          title: 'Saree Display Table',
          caption:
            'Spacious table setup where our team unfolds sarees so you can examine colours and details up close.',
          alt: 'Saree display table for personal viewing at SUJOG Boutique in New Delhi',
        },
      },
    },
    streetSign: {
      eyebrow: 'Easy Street Landmark',
      title: 'Spot Our Signboard in Mahavir Enclave',
      caption:
        'Look for our exterior SUJOG Boutique signboard in Bengali Colony, near Kali Mandir, to find the entrance easily.',
      alt: 'Exterior street signboard helping visitors locate SUJOG Boutique in New Delhi',
    },
  },
  styleWithSutapa: {
    hero: {
      eyebrowSuffix: 'Styling & Fabric Knowledge',
      h1: 'Style with Sutapa',
      subtitle:
        'Practical saree styling, fabric identification and jewellery pairing guides from Sutapa Sanyal, founder of SUJOG Boutique in Mahavir Enclave, New Delhi. Watch short videos or message us on WhatsApp (+91 85888 64841) for personal styling advice.',
      primaryCta: 'Ask Sutapa for Personal Styling',
      primaryCtaAria:
        'Ask Sutapa on WhatsApp for personal saree styling and fashion advice',
      uniqueCtaPrefix: 'Explore',
      uniqueCtaSuffix: 'Unique Collection',
      watchYouTubeBtn: 'Watch on YouTube',
    },
    videoGallery: {
      eyebrow: 'Video Guidance & Lookbook',
      heading: 'Watch Styling & Fabric Videos',
      subtitle:
        'Tap any video to watch directly here without leaving the page, or ask Sutapa on WhatsApp for personal suggestions.',
      swipeHint: 'Swipe to browse styling videos',
      prevAria: 'Previous styling video',
      nextAria: 'Next styling video',
      regionAria: 'Style with Sutapa playlist videos',
      fallbackHeadingPrefix: 'Explore',
      fallbackHeadingSuffix: 'Styling Videos on YouTube',
      fallbackDescriptionPrefix: 'Visit our official YouTube channel',
      fallbackDescriptionSuffix:
        'to watch saree draping ideas, fabric stories and styling videos, or message Sutapa directly on WhatsApp for personal advice.',
      openChannelBtn: 'Open YouTube Channel',
      askSutapaBtn: 'Ask Sutapa on WhatsApp',
      askSutapaAria:
        'Ask Sutapa on WhatsApp for personal fashion and saree recommendations',
    },
    stylingTips: {
      eyebrow: 'Draping & Finishing',
      heading: 'Saree Styling Tips',
      subtitle:
        'Thoughtful details transform how a saree feels and carries across long celebrations, workdays and family gatherings.',
      items: [
        {
          title: 'Balanced Pleating & Pallu Drape',
          detail:
            'Keep waist pleats even and crisp for handloom Tant and cotton sarees so the border frames cleanly, while letting Tussar or silk weaves flow with a pinned shoulder or softly pleated pallu.',
        },
        {
          title: 'Matching Blouse Necklines & Sleeves',
          detail:
            'Pair delicate Jamdani motifs with understated elbow-length cotton or raw-silk blouses, allowing the weave’s craftsmanship to remain the natural focal point.',
        },
        {
          title: 'All-Day Comfort in Delhi Weather',
          detail:
            'Choose breathable cottons and airy cotton-silk blends for warm afternoons, reserving heavier zari weaves and structured drapes for shaded family venues and evening celebrations.',
        },
      ],
    },
    fabricGuides: {
      eyebrow: 'Textile Knowledge',
      heading: 'Understanding Indian Fabrics',
      subtitle:
        'Every weave carries its own texture, breathability and occasion character. Here is how Sutapa helps guests select fabrics suited to the season and setting.',
      items: [
        {
          name: 'Handloom Tant & Bengal Cotton',
          summary:
            'Celebrated for crisp starch structure, featherlight breathability and traditional bordered elegance suited to daytime pujas, work and summer gatherings.',
        },
        {
          name: 'Jamdani Inspired Weaves',
          summary:
            'Known for delicate geometric and floral motifs woven across fine translucent cotton and muslin-style textures that drape gracefully from morning ceremonies into evening dinners.',
        },
        {
          name: 'Tussar Silk & Festive Silk Blends',
          summary:
            'Rich natural golden sheen, subtle slub texture and celebratory borders that pair effortlessly with refined accessories for weddings and receptions.',
        },
        {
          name: 'Combed Cotton & Kalamkari Prints for Kurtis',
          summary:
            'Skin-friendly everyday cottons crafted for ease of movement across office hours, neighbourhood errands and casual family get-togethers.',
        },
      ],
    },
    jewelleryPairings: {
      eyebrow: 'Finish the Look',
      heading: 'Jewellery Matching Ideas',
      items: [
        {
          heading: 'Subtle Daywear Kurtis & Cotton Sarees',
          suggestion:
            'Keep accessories light with sleek Trendy AD stud earrings, delicate pendants or thin single bracelets for an effortless, polished finish.',
        },
        {
          heading: 'Festive Handloom & Puja Drapes',
          suggestion:
            'Add a sparkling AD drop earring or lightweight collar necklace to brighten deep jewel tones, white-and-red celebratory sarees and contrast borders.',
        },
        {
          heading: 'Weddings & Evening Celebrations',
          suggestion:
            'Choose statement American Diamond choker sets matched cleanly to your saree pallu tones without overwhelming delicate weave motifs.',
        },
      ],
    },
    occasionGuides: {
      eyebrow: 'Celebrations & Daily Wear',
      heading: 'Dressing for Special Occasions',
      items: [
        {
          occasion: 'Weddings & Receptions',
          guidance:
            'Pair vibrant silk blends or richly bordered traditional Indian sarees with luminous AD necklace sets that photograph beautifully under evening lights.',
        },
        {
          occasion: 'Festivals & Family Pujas',
          guidance:
            'Reach for classic Bengali weaves, festive yellows, creams and vermilion reds styled comfortably for hours of welcoming guests and rituals.',
        },
        {
          occasion: 'Work, Travel & Casual Visits',
          guidance:
            'Explore breathable cotton kurtis and lightweight cotton sarees in versatile earth tones and block prints that stay comfortable all day.',
        },
      ],
      weddingGuestCtaLabel: 'Explore Wedding Guest Sarees Guide',
      festiveSareesCtaLabel: 'Explore Festive Sarees & Outfits',
      sareeJewelleryGuideCtaLabel: 'Saree & Jewellery Matching Guide',
    },
    exploreCategories: {
      headingPrefix: 'Explore',
      headingSuffix: 'Categories Mentioned in Our Guides',
      cards: {
        sarees: {
          title: 'Traditional Indian Sarees',
          description:
            'Bengali weaves, Jamdani inspirations, silk blends and festive drapes.',
          ctaLabel: 'Explore Sarees',
        },
        kurtis: {
          title: "Women's Kurtis",
          description:
            'Comfortable cotton, block-printed and everyday tailored kurtis.',
          ctaLabel: 'Explore Kurtis',
        },
        adJewellery: {
          title: 'Trendy AD Jewellery',
          description:
            'Sparkling American Diamond sets, earrings and bracelets for every look.',
          ctaLabel: 'Explore AD Jewellery',
        },
        uniqueCollection: {
          titleSuffix: 'Unique Collection',
          description:
            'Watch product showcases and enquire on WhatsApp for available designs.',
          ctaLabel: 'Watch Showcases',
        },
      },
    },
    bottomCta: {
      eyebrow: 'One-on-One Boutique Guidance',
      heading: 'Personal Styling Assistance',
      subtitle:
        'Tell Sutapa your upcoming occasion, preferred fabrics or colour palette. Receive tailored saree, kurti and matching fashion jewellery (Trendy AD, Gold-Plated & Oxidized) suggestions directly on WhatsApp or in person at our Mahavir Enclave boutique.',
      whatsappBtn: 'Chat with Sutapa on WhatsApp',
      whatsappAria:
        'Chat with Sutapa on WhatsApp for personal styling assistance',
      visitBtn: 'Visit Boutique',
      enquiryFormBtn: 'Enquiry Form',
    },
    aboutSeries: {
      eyebrow: 'About This Hub',
      heading: 'Practical Styling & Fabric Guidance in One Place',
      paragraphs: [
        'Style with Sutapa pairs short styling videos from our @SujogBoutique YouTube channel with independent written educational guides on sarees, fabrics, kurtis and fashion jewellery.',
        'Video cards above refresh automatically when new YouTube Shorts are published. The written guides linked below are independent general educational resources designed to help you compare options before visiting our Mahavir Enclave boutique or messaging us on WhatsApp.',
      ],
      quickLinks: [
        { label: 'Cotton vs Silk & Saree Care', href: '/traditional-indian-sarees#cotton-vs-silk' },
        { label: 'Tant & Jamdani Guide', href: '/bengali-sarees#tant-and-jamdani-guide' },
        { label: 'Jewellery Finish Comparison', href: '/saree-jewellery-matching-guide#jewellery-comparison' },
        { label: 'Kurti Styling Guide', href: '/kurtis#everyday-vs-occasion-kurtis' },
        { label: 'Meet Founder Sutapa Sanyal', href: '/our-inspiration#founder' },
      ],
    },
    faqs: {
      eyebrow: 'Frequently Asked Questions',
      heading: 'Questions About Style with Sutapa & Personal Styling',
      items: [
        {
          question: 'What kind of content is featured on Style with Sutapa?',
          answer:
            'This hub combines short styling videos from our @SujogBoutique YouTube playlist with written guides covering saree fabrics, occasion dressing, jewellery pairing and general garment care.',
        },
        {
          question: 'Are the written tips on this page transcripts of the YouTube videos?',
          answer:
            'No. The written guides are independent general educational material. Please watch an individual video directly to see the exact visuals or advice shared inside that Short.',
        },
        {
          question: 'Can I ask Sutapa for personal styling help on WhatsApp?',
          answer:
            'Yes. Send your occasion, preferred colours or an outfit photo to +91 85888 64841 on WhatsApp and Sutapa can suggest coordinating sarees, kurtis or fashion jewellery.',
        },
        {
          question: 'How do I check if a design shown in a video is currently available?',
          answer:
            'Share the video title, link or a screenshot on WhatsApp. Boutique stock rotates regularly, so current availability and prices are always confirmed individually.',
        },
      ],
    },
  },
  uniqueCollection: {
    hero: {
      eyebrowSuffix: 'Digital Showroom',
      h1Prefix: 'Explore Our',
      h1Suffix: 'New Arrivals & Unique Collection',
      h1: 'Explore Our New Arrivals & Unique Collection',
      subtitle:
        'Discover handcrafted New Arrivals alongside short video showcases from SUJOG Boutique, our physical ethnic fashion boutique in Mahavir Enclave, New Delhi. Browse Shantiniketan Kantha shawls, Kolkata couple sets, hand-painted Dhonekhali Taant sarees, kurtis and fashion jewellery, then WhatsApp +91 85888 64841 to confirm availability, prices and India-wide delivery.',
      evolvingNotice:
        'These product photographs and showcase videos highlight curated arrivals and styling inspiration — not a live inventory of currently available pieces. Please confirm availability, colours, sizes and prices with Sutapa on WhatsApp.',
      primaryCta: 'Ask Price & Availability',
      primaryCtaAria:
        'Check current availability, prices and similar designs with Sutapa on WhatsApp',
      jumpToArrivalsBtn: 'View New Arrivals',
      browseCollectionsBtn: 'Browse All Collections',
      watchStylingBtn: 'Watch Styling Tips',
    },
    featuredVideo: {
      eyebrow: 'Featured Showcase Video',
      heading: 'Watch the Latest Unique Collection Highlight',
      subtitle:
        'Preview fabric fall, border detailing and styling in motion, then message Sutapa on WhatsApp for current availability and similar designs.',
    },
    categoriesSection: {
      eyebrow: 'Explore by Category',
      heading: 'Browse Our Boutique Collections',
    },
    videoGallery: {
      eyebrow: 'More Recent Videos',
      heading: 'Watch More Unique Collection Showcases',
      subtitle:
        'Tap any video to inspect drape and detailing, then tap “Ask Price & Availability” to message Sutapa with the video link.',
      swipeHint: 'Swipe to browse design showcases',
      prevAria: 'Previous showcase video',
      nextAria: 'Next showcase video',
      regionAria: 'Sujog Unique Collection showcase videos',
      fallbackHeadingPrefix: 'Ask Sutapa for Latest',
      fallbackHeadingSuffix: 'Photographs & Videos',
      fallbackDescription:
        'Our boutique assortment evolves regularly across sarees, kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized). Message Sutapa on WhatsApp for currently available options, or explore our showcases on YouTube.',
      checkDesignsBtn: 'Get Current Photos on WhatsApp',
      checkDesignsAria:
        'Message Sutapa on WhatsApp for available sarees, kurtis and jewellery with prices',
      openChannelBtn: 'Open YouTube Channel',
    },
    howItWorks: {
      eyebrow: 'Personal Boutique Service',
      heading: 'Enquire Directly with Sutapa',
      steps: [
        {
          stepLabel: '1 · Browse & Shortlist',
          title: 'Inspect Drape & Detailing',
          description:
            'Explore multi-angle New Arrivals photos and video showcases revealing border richness, fabric fall and handcrafted detailing so you can pick the look you love.',
        },
        {
          stepLabel: '2 · Confirm on WhatsApp',
          title: 'Check Availability & Price',
          description:
            'Tap Enquire on WhatsApp on any arrival card or Ask Price & Availability on any video to confirm current availability, actual product photos and prices directly with Sutapa. If a featured piece is sold out, she shares closest available options.',
        },
        {
          stepLabel: '3 · Visit or Order',
          title: 'Boutique Visit or Pan-India Delivery',
          description:
            'Visit our Mahavir Enclave boutique in New Delhi to match Trendy AD, Gold-Plated & Oxidized Jewellery in person, or enquire on WhatsApp for Pan-India delivery.',
        },
      ],
      quickLinks: {
        traditionalSarees: 'Traditional Indian Sarees',
        bengaliSarees: 'Bengali Sarees',
        kurtis: "Women's Kurtis",
        adJewellery: 'Trendy AD Jewellery',
        goldPlatedJewellery: 'Gold-Plated Jewellery',
        oxidizedJewellery: 'Oxidized Jewellery',
      },
    },
    bottomCta: {
      heading: 'Want to See Similar Available Designs?',
      subtitle:
        'Tell Sutapa what caught your eye and receive curated photographs, current prices and boutique visit timings on WhatsApp.',
      whatsappBtn: 'Message Sutapa on WhatsApp',
      whatsappAria:
        'Message Sutapa on WhatsApp for available designs and prices',
      visitBtn: 'Visit Boutique',
      enquiryFormBtn: 'Enquiry Form',
    },
    showroomInfo: {
      eyebrow: 'Digital Showroom Guide',
      heading: 'Showcase Inspiration vs Current Availability',
      body:
        'SUJOG New Arrivals & Unique Collection brings together curated product photographs and short video showcases of sarees, kurtis, shawls, couple sets and fashion jewellery from our physical boutique. It is intended for discovery and styling inspiration rather than live inventory or online checkout.',
      note:
        'Shipping & payment summary: Confirmed WhatsApp orders ship pan-India (free shipping on final merchandise value after discounts of ₹1,000+ in Delhi-NCR and ₹5,000+ across the rest of India). Online payments are accepted via UPI only; Cash on Delivery is not available.',
    },
    faqs: {
      eyebrow: 'Frequently Asked Questions',
      heading: 'Common Questions About New Arrivals & Unique Collection',
      items: [
        {
          question: 'What is included in New Arrivals & Unique Collection?',
          answer:
            'It combines our curated New Arrivals product gallery—handcrafted Shantiniketan Kantha shawls, Kolkata couple sets and hand-painted Dhonekhali Taant sarees—with short Unique Collection showcase videos so you can preview pieces before visiting the boutique or messaging on WhatsApp.',
        },
        {
          question: 'Is every piece shown in the gallery or videos currently in stock?',
          answer:
            'Not necessarily. Photographs and videos present curated collection highlights rather than live stock. Individual pieces may sell out, so please confirm availability, sizes and colours on WhatsApp.',
        },
        {
          question: 'How can I enquire about a new arrival or design seen in a video?',
          answer:
            'Use the WhatsApp button on any product or video card—which includes the product name and code or video link—or send a screenshot to +91 85888 64841 for personalised assistance.',
        },
        {
          question: 'How are prices, payment and delivery confirmed?',
          answer:
            'Current prices, pincode-based shipping charges for below-threshold orders and estimated delivery timelines are confirmed individually on WhatsApp. Online payments are accepted via UPI only; COD is not available.',
        },
      ],
    },
  },
  contactUs: {
    hero: {
      badge: 'Get in Touch',
      h1Prefix: 'Contact',
      h1Suffix: '',
      subtitle: 'If you have any queries, please reach out to us.',
    },
    whatsappCard: {
      eyebrow: 'Primary Enquiry Channel',
      heading: 'Prefer to Chat on WhatsApp?',
      subtitle:
        'Connect with Sutapa for product photographs, prices, availability and personalised suggestions.',
      buttonLabel: 'Chat with Sutapa',
      buttonAria:
        'Chat with Sutapa on WhatsApp for product photographs, prices and suggestions',
      numberPrefix: 'WhatsApp:',
    },
    form: {
      heading: 'Send an Enquiry',
      subtitle:
        'Fill in the details below and Sutapa Sanyal or our team will get back to you promptly.',
      iframeTitle: 'SUJOG Contact Form',
      iframeLoading: 'Loading form…',
      successHeadingPrefix: 'Thank you for contacting',
      successHeadingSuffix: 'Boutique.',
      successBody:
        'Your enquiry has been submitted successfully. Our team will get in touch with you.',
      sendAnotherBtn: 'Send Another Message',
      errorHeading: "We couldn't confirm your enquiry submission.",
      errorBody:
        'Please try again or contact Sutapa directly on WhatsApp.',
      errorWhatsAppBtn: 'Continue on WhatsApp',
      errorWhatsAppAria: 'Continue enquiry with Sutapa on WhatsApp',
      errorEmailPrefix: 'Email',
      labels: {
        fullName: 'Full Name',
        phoneWhatsapp: 'Phone / WhatsApp',
        email: 'Email',
        optionalTag: '(optional)',
        subject: 'Subject',
        message: 'Message',
      },
      placeholders: {
        fullName: 'e.g. Ananya Das',
        phoneWhatsapp: 'e.g. 9876543210 or +91 9876543210',
        email: 'e.g. ananya@example.com',
        message: 'Please write your query here...',
      },
      subjects: [
        { value: 'General Inquiry', label: 'General Inquiry' },
        {
          value: 'Traditional Indian Sarees Query',
          label: 'Traditional Indian Sarees Query',
        },
        { value: 'Everyday Kurtis Query', label: 'Everyday Kurtis Query' },
        { value: 'Festive Collection', label: 'Festive Collection' },
        {
          value: 'Trendy AD Jewellery & Ornaments',
          label: 'Trendy AD Jewellery & Ornaments',
        },
        { value: 'Gold-Plated Jewellery', label: 'Gold-Plated Jewellery' },
        { value: 'Oxidized Jewellery', label: 'Oxidized Jewellery' },
        {
          value: 'Delivery & Shipping Enquiries',
          label: 'Delivery & Shipping Enquiries',
        },
        { value: 'Visit Store Direction', label: 'Visit Store Direction' },
      ],
      validation: {
        fullNameRequired: 'Full Name is required.',
        fullNameMinLength: 'Full Name must be at least 2 characters.',
        fullNameInvalidChars:
          'Full Name should contain letters and spaces only.',
        phoneRequired: 'Phone / WhatsApp number is required.',
        phoneInvalid:
          'Please enter a valid 10-digit mobile number (e.g., 9876543210 or +91 9876543210).',
        emailInvalid:
          'Please enter a valid email address containing "@" (e.g., name@example.com).',
        messageRequired: 'Please enter your message or query.',
        messageMinLength: 'Message must be at least 10 characters long.',
      },
      submitBtn: 'Send Enquiry to SUJOG',
      submittingBtn: 'Submitting Enquiry...',
      submittingStatus: 'Sending your enquiry, please wait...',
      privacyNote:
        'Your enquiry is forwarded to info@sujog.in via FormSubmit.co and used only to respond to your request. See our Privacy Policy for details.',
    },
    directChannels: {
      heading: 'Direct Channels',
      whatsappTitle: 'WhatsApp Chat (Primary)',
      whatsappAriaPrefix: 'Chat on WhatsApp with SUJOG Boutique at',
      telephoneTitle: 'Telephone',
      telephoneAriaPrefix: 'Call SUJOG Boutique at',
      emailTitle: 'Email Address',
      followHeading: 'Follow & Connect Online',
    },
    locationCard: {
      heading: 'Boutique Location',
      englishAddressLabel: 'Full English Postal Address',
      copyAddressBtn: 'Copy Address',
      copiedAddressBtn: 'Copied',
      visitPageLink: 'Visit Page',
      directionsBtn: 'Get Directions on Google Maps',
    },
  },
  ourInspiration: {
    hero: {
      badge: 'Guiding Ideals & Spiritual Blessing',
      h1: 'Our Inspiration',
      subtitlePrefix:
        'Rooted in the ideology of Kutir Udyog and blessed by divine affection,',
      subtitleSuffix:
        'is a humble tribute to self-reliance, craftsmanship, and purpose.',
    },
    thakurSection: {
      imageAlt: 'Param Premamay Sree Sree Thakur Anukulchandra',
      captionName: 'Param Premamay Sree Sree Thakur Anukulchandra',
      captionSubtitle:
        'Eternal Divine Light & Inspirer of Being and Becoming',
      eyebrow: 'Foundational Ideology',
      heading: 'Inspired by Sree Sree Thakur Anukulchandra',
      paragraph1Prefix: '',
      paragraph1BodyA:
        'draws its inspiration from the life-affirming ideology of Param Premamay Sree Sree Thakur Anukulchandra, who emphasised the dignity of purposeful work, self-reliance and service to society. His vision of',
      kutirTerm: 'Kutir Udyog',
      paragraph1BodyB:
        'encouraged productive enterprise rooted in the home and the community, while',
      shilpaTerm: 'Shilpa-Brata',
      paragraph1BodyC:
        'regarded women’s creative and constructive work as a meaningful commitment to both their families and society.',
      paragraph2Prefix: 'Inspired by these ideals,',
      paragraph2Suffix:
        'seeks to provide women with opportunities to express their skills, build confidence and move towards greater economic independence through clothing, embroidery, craftsmanship and other forms of creative work, while remaining true to their innate instincts, values and responsibilities.',
    },
    acharyadevSection: {
      eyebrow: 'The Origin & Divine Grace',
      heading: 'A Blessing That Became Our Guiding Light',
      paragraph1Prefix: 'The inspiration behind',
      paragraph1Suffix:
        'is also deeply connected with the loving guidance of Pujyapad Sree Sree Acharyadev, Satsang Deoghar. In 2006, Sutapa Sanyal embroidered a saree and had the privilege of showing her work to Pujyapad Acharyadev, lovingly known as Puj. Babai Da. Delighted by her craftsmanship, he affectionately encouraged and blessed her, saying:',
      verbatimQuote: '“Someday, you can open your own saree boutique.”',
      paragraph2Prefix:
        'His words remained in her heart through the years, quietly nurturing a dream that would eventually take shape as',
      paragraph2Suffix: '.',
      paragraph3Prefix:
        'On 14 July 2026, when the plan to establish',
      paragraph3Suffix:
        'was shared with Pujyapad Acharyadev, he was very happy to learn about the initiative and graciously blessed the endeavour.',
      paragraph4Prefix: '',
      paragraph4Suffix:
        'is, therefore, more than a boutique. It is the fulfilment of a long-cherished aspiration, guided by his affection, encouragement and blessings. We begin this journey with profound gratitude, seeking to serve every customer with sincerity, warmth and care while creating meaningful opportunities for women, their families and the wider community.',
      imageAlt: 'Pujyapad Sree Sree Acharyadev, Satsang Deoghar',
      captionName: 'Pujyapad Sree Sree Acharyadev',
      captionSubtitle: 'Satsang Deoghar • Guiding Light',
    },
    founderSection: {
      eyebrow: 'Our Founder',
      headingPrefix: 'Meet Sutapa, the Woman Behind',
      headingSuffix: '',
      name: 'Sutapa Sanyal',
      designationPrefix: 'Founder,',
      designationSuffix: 'Boutique',
      bioParagraphs: [
        'For Sutapa Sanyal, choosing a saree or a piece of jewellery begins with understanding the person who will wear it.',
        'Through SUJOG Boutique, she brings together traditional Indian sarees, thoughtfully selected kurtis and fashion jewellery across Trendy AD, Gold-Plated and Oxidized designs, helping women find something that feels right for their individual style and occasion.',
        'Whether you visit the boutique or connect through WhatsApp, Sutapa and her team are here to help you explore the collection.',
      ],
      whatsappBtn: 'Connect with Sutapa on WhatsApp',
      whatsappAria:
        'Connect with SUJOG Boutique founder Sutapa Sanyal on WhatsApp',
      imageAlt:
        'SUJOG Boutique founder Sutapa Sanyal inside our boutique in New Delhi',
    },
    bottomCta: {
      headingPrefix: 'Experience the Craft at',
      headingSuffix: '',
      subtitle:
        'Discover our curated collections of traditional Indian sarees (including Bengali Tant and Jamdani weaves), daily-wear Kurtis, Festive Clothing, and Fashion Jewellery — Trendy AD, Gold-Plated & Oxidized.',
      exploreBtn: 'Explore Our Collection',
      visitBtn: 'Visit Boutique Store',
    },
  },
  notFound: {
    badge: '404 • Page Not Found',
    heading: "Oops! We couldn't find this page.",
    bodyPrefix: "Let's help you discover something beautiful at",
    bodySuffix: 'Boutique.',
    exploreBtn: 'Explore Our Collection',
    homeBtn: 'Return to Homepage',
    whatsappBtn: 'Chat on WhatsApp',
    whatsappAria:
      'Chat with Sutapa on WhatsApp for help finding a collection',
  },
  shippingInfo: {
    heading: 'We Deliver Across India',
    subheading: 'Shop from the comfort of your home.',
    delhiNcrLabel: 'Delhi-NCR',
    delhiNcrText: 'Free shipping on orders of {amount} and above.',
    restOfIndiaLabel: 'Rest of India',
    restOfIndiaText: 'Free shipping on orders of {amount} and above.',
    discountNote:
      'Free-shipping eligibility is calculated after applicable discounts. For orders below these amounts, delivery charges are confirmed based on your pincode.',
    paymentNote: 'Online payments via UPI only · Cash on delivery not available.',
    dispatchNote:
      'Dispatch and estimated delivery timelines are confirmed individually on WhatsApp.',
    internationalNote: 'International shipping enquiries are welcome.',
    primaryCta: 'Enquire About Delivery',
    internationalCta: 'International Delivery Enquiry',
    guideLink: 'Delhi-NCR Shopping & Delivery',
  },
  winterSaleNotice: {
    heading: 'SUJOG Winter Sale',
    headingSuffix: 'Winter Sale',
    offerLine: 'Flat 30% OFF on selected sarees only.',
    validityLine: 'Valid through 31 January 2027.',
    contactLine:
      'Contact Sutapa on WhatsApp for eligible designs, availability and prices.',
    shippingNote: 'Free-shipping eligibility is calculated after applicable discounts.',
    ctaLabel: 'Enquire on WhatsApp',
  },
  privacyPolicyPage: {
    eyebrow: 'Transparency & Data Practices',
    h1: 'Privacy Policy',
    intro:
      'At SUJOG Boutique, we respect your privacy. This page explains in plain language what information is handled when you browse our digital showroom or contact us directly.',
    sections: [
      {
        id: 'overview',
        heading: '1. About This Digital Showroom',
        paragraphs: [
          'SUJOG Boutique is a physical women\'s ethnic fashion boutique in Bengali Colony, Mahavir Enclave Part-1, New Delhi, paired with this online digital showroom.',
          'You can browse our collections without creating an account, logging in, or entering payment card details on this website.',
        ],
      },
      {
        id: 'information-you-share',
        heading: '2. Information You Share Directly',
        paragraphs: [
          'When you contact us through our enquiry form, WhatsApp, phone, or email, we receive only the information you choose to share with us:',
        ],
        bullets: [
          'Your name and phone/WhatsApp number.',
          'Your email address (optional on the contact form).',
          'Your selected enquiry subject and message, including any product references or delivery pincode you choose to mention.',
        ],
      },
      {
        id: 'how-we-use',
        heading: '3. How We Use Your Information',
        paragraphs: [
          'We use your enquiry details strictly to respond to your request — checking current product availability, sharing actual product photographs and prices, providing styling suggestions, assisting with boutique visits, or coordinating domestic or international delivery enquiries.',
          'We never sell or rent your personal information, and we do not send unsolicited marketing spam or store payment card credentials.',
        ],
      },
      {
        id: 'service-providers',
        heading: '4. Essential Service Providers & External Services',
        paragraphs: [
          'While we do not sell your data, operating this website and delivering your messages relies on the following third-party service providers and external links:',
        ],
        bullets: [
          'Netlify — hosts this website and runs the serverless feed proxy used to fetch public YouTube playlist listings.',
          'Cloudinary — delivers product, boutique, and promotional images efficiently to your browser.',
          'FormSubmit.co — processes and forwards submissions from our website contact form to info@sujog.in when you choose to submit an enquiry through the form.',
          'Google Maps — external directions and business profile links opened only when you click them.',
          'WhatsApp — our primary enquiry channel (+91 85888 64841). Tapping a WhatsApp button opens WhatsApp externally, where your conversation is governed by WhatsApp\'s own privacy policy.',
        ],
      },
      {
        id: 'analytics',
        heading: '5. Optional Website Analytics (Google Analytics 4)',
        paragraphs: [
          'On our live website, Google Analytics 4 remains inactive unless you explicitly click Accept Analytics in the consent notice or Privacy Settings.',
        ],
        bullets: [
          'Advertising personalisation and Google Signals are disabled.',
          'Contact form fields, WhatsApp message text, phone numbers, and email addresses are never sent to analytics.',
          'You may accept, decline, or withdraw your consent at any time using Privacy Settings.',
        ],
      },
      {
        id: 'youtube',
        heading: '6. YouTube Videos & Thumbnails',
        paragraphs: [
          'The Style with Sutapa and Unique Collection galleries fetch public YouTube playlist listings via our server and display static thumbnail previews from YouTube media servers (i.ytimg.com) without loading YouTube\'s interactive player scripts on page load.',
        ],
        bullets: [
          'The embedded player loads only when you click a video to watch.',
          'Playback uses YouTube\'s privacy-enhanced mode (youtube-nocookie.com), which limits pre-playback tracking compared to standard embeds, though it does not prevent all third-party connection or data processing by Google/YouTube once playback is requested.',
          'Watching videos is independent of your optional website analytics consent preference.',
        ],
      },
    ],
    manageConsentBtn: 'Manage Privacy Settings',
    contactHeading: 'Questions or Record Requests',
    contactBody:
      'To ask about this notice or request updates or removal of your enquiry correspondence from our store records, please contact SUJOG Boutique directly:',
    contactPageCta: 'Visit Contact Us Page',
  },
  delhiNcrGuide: {
    eyebrow: 'Delhi-NCR Shopping & Delivery Guide',
    h1: 'Saree, Kurti & Jewellery Shopping Across Delhi-NCR',
    subtitle:
      'Discover traditional Indian sarees, Bengali weaves, everyday kurtis and fashion jewellery (Trendy AD, Gold-Plated & Oxidized) at our single Mahavir Enclave boutique — or shop easily via WhatsApp with free Delhi-NCR shipping on orders ₹1,000+.',
    digitalShowroom: {
      eyebrow: 'Digital Showroom · Real Boutique',
      heading: 'Shop with SUJOG from Anywhere in Delhi-NCR',
      paragraphs: [
        'SUJOG Boutique is a single, welcoming physical boutique in Mahavir Enclave Part-1, New Delhi, paired with this online digital showroom. Website photographs highlight our curated styles across Indian sarees, women’s kurtis and fashion jewellery — not live automated inventory or checkout.',
        'Whether you visit us in person to feel fabrics in natural light or message Sutapa on WhatsApp from across Delhi-NCR, every enquiry receives personal attention. Current availability, colours, sizes and prices are confirmed directly through WhatsApp.',
      ],
      primaryCta: 'WhatsApp for Delhi-NCR Orders',
      visitCta: 'Plan a Boutique Visit',
    },
    collections: {
      eyebrow: 'Curated Ethnic Fashion',
      heading: 'Explore Our Collections',
      subtitle:
        'Browse our pan-Indian boutique edits across sarees, everyday cotton kurtis and three distinct fashion jewellery lines.',
      items: [
        {
          href: '/traditional-indian-sarees',
          label: 'Traditional Indian Sarees',
          description: 'Silk, handloom, Jamdani, Tant and festive drapes for women across traditions.',
        },
        {
          href: '/bengali-sarees',
          label: 'Bengali Sarees',
          description: 'Classic Tant cotton, Jamdani-style and Puja-ready weaves alongside our wider Indian range.',
        },
        {
          href: '/kurtis',
          label: "Women's Kurtis",
          description: 'Versatile single kurtis, kurti pant sets and 3-piece styles for work and daily comfort.',
        },
        {
          href: '/cotton-kurtis',
          label: 'Cotton Kurtis',
          description: 'Breathable cotton silhouettes suited for Delhi-NCR summers, office wear and casual days.',
        },
        {
          href: '/american-diamond-jewellery',
          label: 'Trendy AD Jewellery',
          description: 'Sparkling American Diamond necklace sets and earrings for weddings, parties and festive looks.',
        },
        {
          href: '/gold-plated-jewellery',
          label: 'Gold-Plated Jewellery',
          description: 'Classic gold-plated necklaces, floral jhumkas and bangles for traditional occasions.',
        },
        {
          href: '/oxidized-jewellery',
          label: 'Oxidized Jewellery',
          description: 'Statement oxidized-finish sets and earrings that pair effortlessly with cotton sarees and kurtis.',
        },
        {
          href: '/festive-sarees',
          label: 'Festive Sarees',
          description: 'Seasonal inspiration for Durga Puja, Diwali, Karwa Chauth, Navratri and family gatherings.',
        },
        {
          href: '/wedding-guest-sarees',
          label: 'Wedding Guest Sarees',
          description: 'Coordinated drapes and pairing ideas for Haldi, Mehendi, Sangeet, wedding ceremonies and receptions.',
        },
      ],
    },
    visitBoutique: {
      eyebrow: 'One Physical Boutique · New Delhi',
      heading: 'Visit Our Boutique in Mahavir Enclave',
      body: 'Our ground-floor boutique near Kali Mandir in Bengali Colony warmly welcomes walk-in visitors without mandatory appointments. Compare weave textures up close, check borders in daylight and match fashion jewellery directly alongside your saree or kurti.',
      catchmentNote:
        'Convenient for nearby visitors travelling from Mahavir Enclave, Dwarka, Palam, Dashrathpuri, Dabri and Janakpuri.',
      addressLabel: 'Boutique Address',
      hoursLabel: 'Opening Hours',
      hoursDays: siteConfig.hours.days,
      hoursMorning: siteConfig.hours.morning,
      hoursEvening: siteConfig.hours.evening,
      closedNote: siteConfig.hours.closedNote,
      directionsBtn: 'Get Google Maps Directions',
      visitPageBtn: 'Full Visit Us Page',
      whatsappBtn: 'WhatsApp for Visit Assistance',
    },
    remoteMarkets: {
      eyebrow: 'Delivery & Customer Markets',
      heading: 'Shop Remotely Across Delhi-NCR',
      intro:
        'Prefer shopping from home instead of commuting across the city? Customers throughout Delhi and NCR browse our digital showroom, request current photos and prices on WhatsApp, and receive parcels directly at their doorstep.',
      disclaimer:
        'SUJOG operates one physical boutique in Mahavir Enclave Part-1, New Delhi. The neighbourhoods and cities below are customer and delivery markets served from our New Delhi boutique — not separate SUJOG branch locations.',
      groups: [
        {
          title: 'CR Park & South Delhi',
          description:
            'Serving shoppers in CR Park and surrounding South Delhi neighbourhoods including Greater Kailash, Kalkaji, Alaknanda, Saket and Malviya Nagar — popular for Bengali handloom drapes, festive edits, kurtis and matching fashion jewellery.',
        },
        {
          title: 'Vasant Kunj & Vasant Vihar',
          description:
            'Easy remote selection or planned weekend visits for women across Vasant Kunj and Vasant Vihar exploring occasion sarees, office-ready cotton kurtis and Trendy AD, Gold-Plated or Oxidized sets.',
        },
        {
          title: 'Mayur Vihar & Rohini',
          description:
            'Doorstep delivery across East and North-West Delhi communities in Mayur Vihar and Rohini, helping families coordinate Durga Puja, Diwali, wedding guest and everyday wardrobes over WhatsApp.',
        },
        {
          title: 'Gurugram, Noida & Greater Noida',
          description:
            'WhatsApp-assisted shopping and courier dispatch for customers in Gurugram, Noida and Greater Noida who want personal fabric guidance and clear ₹1,000+ Delhi-NCR free shipping eligibility.',
        },
        {
          title: 'Faridabad, Ghaziabad & Indirapuram',
          description:
            'Direct parcel delivery to Faridabad, Ghaziabad and Indirapuram for sarees, cotton kurtis and coordinated fashion jewellery confirmed personally by Sutapa.',
        },
      ],
      whatsappBtn: 'Enquire About Delivery to My Area',
    },
    howItWorks: {
      eyebrow: 'Simple Personal Process',
      heading: 'How WhatsApp-Assisted Shopping Works',
      subtitle:
        'No automated carts or impersonal bots — every enquiry is answered personally during boutique hours.',
      steps: [
        {
          number: '01',
          title: 'Browse the digital showroom',
          description:
            'Explore saree weaves, kurtis, occasion edits and fashion jewellery online to note the styles or colours you like.',
        },
        {
          number: '02',
          title: 'Message SUJOG on WhatsApp',
          description:
            'Share a screenshot, style name or occasion on WhatsApp (+91 85888 64841) to confirm current availability, colour options, sizes, fabric details and prices.',
        },
        {
          number: '03',
          title: 'Confirm order & payment',
          description:
            'Once you finalise your selection, confirm order value, shipping eligibility and payment through our approved policy (online payments via UPI only; cash on delivery is not available).',
        },
        {
          number: '04',
          title: 'Receive dispatch & delivery details',
          description:
            'Dispatch scheduling and estimated delivery information are confirmed individually through WhatsApp based on your pincode and order.',
        },
      ],
      note: 'Please note: website photographs are curated showroom examples. Exact stock, dispatch dates and courier timelines are confirmed individually on WhatsApp rather than guaranteed automatically.',
    },
    shippingSection: {
      eyebrow: 'Approved Commercial Terms',
      heading: 'Shipping & Payment Information',
      subtitle:
        'Transparent thresholds across Delhi-NCR and the rest of India, confirmed personally before you pay.',
    },
    styling: {
      eyebrow: 'Personal Styling Resources',
      heading: 'Styling Assistance with Style with Sutapa',
      body: 'Not sure which jewellery finish complements a silk border, cotton Jamdani or printed kurti? Explore our styling guides and video showcases — or send a daylight photo of your outfit on WhatsApp for tailored suggestions.',
      links: [
        {
          href: '/style-with-sutapa',
          label: 'Style with Sutapa',
          description: 'Saree draping tips, Indian fabric guidance and practical pairing videos from our founder.',
        },
        {
          href: '/unique-collection',
          label: 'SUJOG Unique Collection',
          description: 'Short video showcases highlighting sarees, kurtis and fashion jewellery in motion.',
        },
        {
          href: '/saree-jewellery-matching-guide',
          label: 'Saree & Jewellery Matching Guide',
          description: 'Match Trendy AD, Gold-Plated and Oxidized pieces by saree colour, fabric and neckline.',
        },
      ],
      whatsappBtn: 'Ask for Styling & Matching Advice',
    },
    faqs: {
      eyebrow: 'Delhi-NCR Visitor & Delivery FAQs',
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'Where is SUJOG Boutique located?',
          answer: `${siteConfig.officialName} has one physical boutique at ${siteConfig.address.fullText}, ${siteConfig.address.country}. It is on the ground floor near Kali Mandir in Bengali Colony. Opening hours are ${siteConfig.hours.days}, ${siteConfig.hours.morning} and ${siteConfig.hours.evening} (${siteConfig.hours.closedNote}).`,
        },
        {
          question: 'Can customers from Dwarka and Janakpuri visit the boutique?',
          answer:
            'Yes. Visitors from Dwarka, Janakpuri, Palam, Dashrathpuri, Dabri and nearby parts of South-West and West Delhi are warmly welcomed as walk-ins during opening hours. You may also message us on WhatsApp ahead of time if you would like specific styles kept ready.',
        },
        {
          question: 'Can customers in CR Park, Gurugram, Noida and other Delhi-NCR areas order through WhatsApp?',
          answer:
            'Yes. Customers across CR Park, South Delhi (Greater Kailash, Kalkaji, Alaknanda, Saket, Malviya Nagar), Vasant Kunj, Vasant Vihar, Mayur Vihar, Rohini, Gurugram, Noida, Greater Noida, Faridabad, Ghaziabad and Indirapuram can select designs and place orders through WhatsApp (+91 85888 64841). All of these are delivery markets served from our single New Delhi boutique.',
        },
        {
          question: 'What is the free-shipping threshold within Delhi-NCR?',
          answer:
            'Orders of ₹1,000 and above within Delhi-NCR qualify for free shipping, calculated on the final merchandise order value after applicable discounts. For orders below ₹1,000, shipping charges are confirmed through WhatsApp based on your pincode.',
        },
        {
          question: 'How can customers confirm current product availability and price?',
          answer:
            'Because SUJOG is a curated digital showroom rather than an automated checkout store, simply message Sutapa on WhatsApp (+91 85888 64841) with the product photo, reference code or style idea to confirm live availability, colours, sizes and current pricing.',
        },
        {
          question: 'Can customers request saree and jewellery matching assistance?',
          answer:
            'Yes. Send a daylight photo of your saree or kurti on WhatsApp, or bring it to our Mahavir Enclave boutique, and Sutapa will suggest coordinating Trendy AD, Gold-Plated or Oxidized fashion jewellery and matching accessories.',
        },
        {
          question: 'Does SUJOG deliver outside Delhi-NCR?',
          answer:
            'Yes, SUJOG ships pan-India. For destinations across the rest of India outside Delhi-NCR, orders of ₹5,000 and above (after applicable discounts) qualify for free shipping. Below-threshold charges and estimated delivery timelines are confirmed individually on WhatsApp. Online payments are accepted via UPI only; cash on delivery is not available. International shipping enquiries are welcome, subject to individual confirmation.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Ready to Explore SUJOG?',
      heading: 'Shop Across Delhi-NCR or Visit Our Boutique',
      subtitle:
        'Connect directly with Sutapa on WhatsApp (+91 85888 64841) for available designs, prices, styling help and delivery confirmation.',
      whatsappBtn: 'Chat on WhatsApp',
      visitBtn: 'Visit Our Boutique',
      contactBtn: 'Contact Us',
    },
  },
};
