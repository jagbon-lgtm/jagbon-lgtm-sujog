import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  MapPin,
  Store,
  Phone,
  Clock,
  ChevronRight,
  ChevronDown,
  Home as HomeIcon,
  ShoppingBag,
  Send,
  Instagram,
  Facebook,
  Youtube,
  Sparkles,
  Play,
} from 'lucide-react';
import { siteConfig } from '../config';
import { useLanguage } from '../i18n';
import { normalizeLanguageAwarePath } from '../i18n/routes';
import { WhatsAppIcon } from './WhatsAppIcon';
import { LanguageSelector } from './LanguageSelector';
import { buildWhatsAppUrl, getLocalizedWhatsAppMessages } from '../utils/whatsapp';
import { trackConversionEvent } from '../utils/conversionEvents';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const collectionsContainerRef = useRef<HTMLDivElement | null>(null);
  const collectionsToggleRef = useRef<HTMLButtonElement | null>(null);
  const collectionsItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimeoutRef = useRef<number | null>(null);
  const openedViaHoverAtRef = useRef<number>(0);
  const isCollectionsOpenRef = useRef<boolean>(false);
  const wasOpenRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, t, localizeHref } = useLanguage();
  const navCopy = t.chrome.navbar;

  const homeTarget = localizeHref('/');
  const collectionsTarget = localizeHref('/collections');
  const styleTarget = localizeHref('/style-with-sutapa');
  const inspirationTarget = localizeHref('/our-inspiration');
  const contactTarget = localizeHref('/contact-us');
  const visitTarget = localizeHref('/visit-us');

  const sareesTarget = localizeHref('/traditional-indian-sarees');
  const bengaliSareesTarget = localizeHref('/bengali-sarees');
  const kurtisTarget = localizeHref('/kurtis');
  const cottonKurtisTarget = localizeHref('/cotton-kurtis');
  const adJewelleryTarget = localizeHref('/american-diamond-jewellery');
  const goldPlatedJewelleryTarget = localizeHref('/gold-plated-jewellery');
  const oxidizedJewelleryTarget = localizeHref('/oxidized-jewellery');
  const festiveTarget = localizeHref('/collections#festive-wear');
  const festiveSareesTarget = localizeHref('/festive-sarees');
  const weddingGuestSareesTarget = localizeHref('/wedding-guest-sarees');
  const matchingGuideTarget = localizeHref('/saree-jewellery-matching-guide');
  const ornamentsTarget = localizeHref('/collections#matching-ornaments');
  const uniqueTarget = localizeHref('/unique-collection');
  const newArrivalsTarget = localizeHref('/collections#new-arrivals');

  const normalizedCurrentPath = normalizeLanguageAwarePath(location.pathname);

  const isTargetActive = (targetTo: string) => {
    const cleanTarget = normalizeLanguageAwarePath(targetTo);
    return normalizedCurrentPath === cleanTarget;
  };

  const isStyleActive =
    normalizedCurrentPath === '/style-with-sutapa' ||
    (normalizedCurrentPath === '/' && location.hash === '#style-with-sutapa');

  const isCollectionRouteActive = [
    '/collections',
    '/traditional-indian-sarees',
    '/bengali-sarees',
    '/kurtis',
    '/cotton-kurtis',
    '/american-diamond-jewellery',
    '/gold-plated-jewellery',
    '/oxidized-jewellery',
    '/festive-sarees',
    '/wedding-guest-sarees',
    '/saree-jewellery-matching-guide',
    '/unique-collection',
  ].includes(normalizedCurrentPath);

  const desktopCollectionsItems = [
    {
      label: navCopy.allCollectionsLabel,
      to: collectionsTarget.to,
      dividerAfter: true,
    },
    {
      label: navCopy.drawerCategoryLinks.traditionalSarees,
      to: sareesTarget.to,
    },
    {
      label: navCopy.drawerCategoryLinks.kurtis,
      to: kurtisTarget.to,
    },
    {
      label: navCopy.drawerCategoryLinks.adJewellery,
      to: adJewelleryTarget.to,
    },
    {
      label: navCopy.drawerCategoryLinks.goldPlatedJewellery,
      to: goldPlatedJewelleryTarget.to,
    },
    {
      label: navCopy.drawerCategoryLinks.oxidizedJewellery,
      to: oxidizedJewelleryTarget.to,
      dividerAfter: true,
    },
    {
      label: navCopy.drawerCategoryLinks.uniqueCollection,
      to: uniqueTarget.to,
    },
  ];

  const clearCollectionsCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openCollectionsMenu = (viaHover = false) => {
    clearCollectionsCloseTimeout();
    if (!isCollectionsOpenRef.current && viaHover) {
      openedViaHoverAtRef.current = Date.now();
    }
    isCollectionsOpenRef.current = true;
    setIsCollectionsOpen(true);
  };

  const scheduleCloseCollectionsMenu = () => {
    clearCollectionsCloseTimeout();
    openedViaHoverAtRef.current = 0;
    closeTimeoutRef.current = window.setTimeout(() => {
      isCollectionsOpenRef.current = false;
      setIsCollectionsOpen(false);
    }, 150);
  };

  const closeCollectionsMenu = (restoreFocus = false) => {
    clearCollectionsCloseTimeout();
    openedViaHoverAtRef.current = 0;
    isCollectionsOpenRef.current = false;
    setIsCollectionsOpen(false);
    if (restoreFocus) {
      collectionsToggleRef.current?.focus();
    }
  };

  const focusCollectionsItem = (index: number) => {
    const count = desktopCollectionsItems.length;
    const nextIndex = ((index % count) + count) % count;
    window.setTimeout(() => {
      collectionsItemRefs.current[nextIndex]?.focus();
    }, 0);
  };

  const handleCollectionsTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openCollectionsMenu();
      focusCollectionsItem(0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openCollectionsMenu();
      focusCollectionsItem(desktopCollectionsItems.length - 1);
    } else if (event.key === 'Escape' && isCollectionsOpen) {
      event.preventDefault();
      closeCollectionsMenu(true);
    }
  };

  const handleCollectionsMenuKeyDown = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusCollectionsItem(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusCollectionsItem(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusCollectionsItem(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusCollectionsItem(desktopCollectionsItems.length - 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeCollectionsMenu(true);
    }
  };

  useEffect(() => {
    closeCollectionsMenu(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isCollectionsOpen) return undefined;
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        collectionsContainerRef.current &&
        !collectionsContainerRef.current.contains(event.target as Node)
      ) {
        closeCollectionsMenu(false);
      }
    };
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCollectionsMenu(true);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCollectionsOpen]);

  useEffect(() => {
    return () => {
      clearCollectionsCloseTimeout();
    };
  }, []);

  const handleNavClick = (path: string) => {
    document.body.style.overflow = '';
    setIsMenuOpen(false);
    navigate(path);
  };

  useEffect(() => {
    if (isMenuOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setIsMenuOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      const focusTimer = window.setTimeout(() => {
        drawerCloseBtnRef.current?.focus();
      }, 0);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
        window.clearTimeout(focusTimer);
      };
    }

    document.body.style.overflow = '';
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus();
    }
    return undefined;
  }, [isMenuOpen]);

  const localizedMessages = getLocalizedWhatsAppMessages(language);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#C5A059]/30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-4 h-14 sm:h-[68px]">
          {/* Zone 1: Brand Identity */}
          <Link
            to={homeTarget.to}
            className="flex items-center space-x-2 sm:space-x-3 group py-1 min-w-0 shrink"
          >
            <div className="relative h-8 sm:h-12 w-auto group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img
                src={siteConfig.logoUrl}
                alt={`${siteConfig.brandName} Boutique logo`}
                width={48}
                height={48}
                decoding="async"
                className="h-8 sm:h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-cinzel text-lg sm:text-2xl xl:text-3xl font-bold tracking-widest text-[#0F2C27] group-hover:text-[#133830] transition-colors leading-none">
                {siteConfig.brandName}
              </span>
              <span className="lg:hidden xl:block text-[7.5px] sm:text-[9px] xl:text-[10px] tracking-[0.02em] sm:tracking-[0.08em] xl:tracking-[0.16em] uppercase text-[#85621E] font-semibold mt-0.5 whitespace-nowrap">
                {navCopy.descriptor}
              </span>
            </div>
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label={navCopy.primaryNavAriaLabel}
            className="hidden lg:flex items-center space-x-3 xl:space-x-5"
          >
            <Link
              to={homeTarget.to}
              className={`inline-flex items-center text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isTargetActive(homeTarget.to)
                  ? 'text-[#0F2C27] font-bold border-[#C5A059]'
                  : 'text-gray-700 hover:text-[#0F2C27] border-transparent'
              }`}
            >
              {navCopy.links.home}
            </Link>

            <div
              ref={collectionsContainerRef}
              className="relative flex items-center shrink-0"
              onMouseEnter={() => openCollectionsMenu(true)}
              onMouseLeave={scheduleCloseCollectionsMenu}
              onBlur={(event) => {
                if (
                  !collectionsContainerRef.current?.contains(
                    event.relatedTarget as Node | null
                  )
                ) {
                  closeCollectionsMenu(false);
                }
              }}
            >
              <div
                className={`inline-flex items-center border-b-2 transition-colors ${
                  isCollectionRouteActive
                    ? 'border-[#C5A059]'
                    : 'border-transparent'
                }`}
              >
                <Link
                  to={collectionsTarget.to}
                  onClick={() => closeCollectionsMenu(false)}
                  onKeyDown={handleCollectionsTriggerKeyDown}
                  className={`inline-flex items-center text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
                    isCollectionRouteActive
                      ? 'text-[#0F2C27] font-bold'
                      : 'text-gray-700 hover:text-[#0F2C27]'
                  }`}
                >
                  {navCopy.links.collections}
                </Link>
                <button
                  ref={collectionsToggleRef}
                  type="button"
                  aria-label={navCopy.collectionsMenuToggleAria}
                  aria-expanded={isCollectionsOpen}
                  aria-haspopup="menu"
                  aria-controls="desktop-collections-menu"
                  onClick={() => {
                    clearCollectionsCloseTimeout();
                    const justHoveredOpen =
                      isCollectionsOpenRef.current &&
                      openedViaHoverAtRef.current > 0 &&
                      Date.now() - openedViaHoverAtRef.current < 400;
                    openedViaHoverAtRef.current = 0;
                    if (justHoveredOpen) {
                      isCollectionsOpenRef.current = true;
                      setIsCollectionsOpen(true);
                    } else {
                      const next = !isCollectionsOpenRef.current;
                      isCollectionsOpenRef.current = next;
                      setIsCollectionsOpen(next);
                    }
                  }}
                  onKeyDown={handleCollectionsTriggerKeyDown}
                  className="inline-flex items-center justify-center p-0.5 text-[#0F2C27] hover:text-[#85621E] transition-colors rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C5A059] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 motion-reduce:transition-none ${
                      isCollectionsOpen ? 'rotate-180 text-[#85621E]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {isCollectionsOpen && (
                <div
                  id="desktop-collections-menu"
                  role="menu"
                  aria-label={navCopy.links.collections}
                  className="absolute left-0 top-full pt-2 z-[60]"
                >
                  <div className="bg-[#FAF7F2] border border-[#C5A059]/45 rounded-xl shadow-[0_12px_32px_rgba(15,44,39,0.16)] py-1.5 min-w-[248px]">
                    {desktopCollectionsItems.map((item, index) => {
                      const active = isTargetActive(item.to);
                      return (
                        <React.Fragment key={`${item.to}-${index}`}>
                          <Link
                            ref={(el) => {
                              collectionsItemRefs.current[index] = el;
                            }}
                            to={item.to}
                            role="menuitem"
                            aria-current={active ? 'page' : undefined}
                            onClick={() => closeCollectionsMenu(false)}
                            onKeyDown={(event) =>
                              handleCollectionsMenuKeyDown(event, index)
                            }
                            className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[13px] xl:text-sm transition-colors whitespace-nowrap focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059] ${
                              active
                                ? 'bg-[#0F2C27] text-[#FAF7F2] font-semibold border-l-2 border-[#C5A059]'
                                : 'text-[#0F2C27] hover:bg-[#F1E9DC] hover:text-[#0F2C27] font-medium border-l-2 border-transparent'
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronRight
                              className={`w-3.5 h-3.5 shrink-0 ${
                                active ? 'text-[#C5A059]' : 'text-[#85621E]/70'
                              }`}
                              aria-hidden="true"
                            />
                          </Link>
                          {item.dividerAfter && (
                            <div
                              role="separator"
                              className="my-1 border-t border-[#C5A059]/25"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to={styleTarget.to}
              className={`inline-flex items-center text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isStyleActive
                  ? 'text-[#0F2C27] font-bold border-[#C5A059]'
                  : 'text-gray-700 hover:text-[#0F2C27] border-transparent'
              }`}
            >
              {navCopy.links.styleWithSutapa}
              {styleTarget.isEnglishOnlyDestination &&
                !navCopy.links.styleWithSutapa.includes(t.brand.englishNoteTag) && (
                  <span className="ml-1 text-[10px] text-gray-600 font-normal">
                    ({t.brand.englishNoteTag})
                  </span>
                )}
            </Link>

            <Link
              to={inspirationTarget.to}
              className={`inline-flex items-center text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isTargetActive(inspirationTarget.to)
                  ? 'text-[#0F2C27] font-bold border-[#C5A059]'
                  : 'text-gray-700 hover:text-[#0F2C27] border-transparent'
              }`}
            >
              {navCopy.links.inspiration}
              {inspirationTarget.isEnglishOnlyDestination &&
                !navCopy.links.inspiration.includes(t.brand.englishNoteTag) && (
                  <span className="ml-1 text-[10px] text-gray-600 font-normal">
                    ({t.brand.englishNoteTag})
                  </span>
                )}
            </Link>

            <Link
              to={contactTarget.to}
              className={`inline-flex items-center text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isTargetActive(contactTarget.to)
                  ? 'text-[#0F2C27] font-bold border-[#C5A059]'
                  : 'text-gray-700 hover:text-[#0F2C27] border-transparent'
              }`}
            >
              {navCopy.links.contactUs}
              {contactTarget.isEnglishOnlyDestination &&
                !navCopy.links.contactUs.includes(t.brand.englishNoteTag) && (
                  <span className="ml-1 text-[10px] text-gray-600 font-normal">
                    ({t.brand.englishNoteTag})
                  </span>
                )}
            </Link>
          </nav>

          {/* Zone 3: Desktop Language Switcher + Store CTA + Mobile Hamburger Menu */}
          <div className="flex items-center space-x-2 xl:space-x-3.5 shrink-0">
            <div className="hidden lg:flex items-center pr-2 xl:pr-3 border-r border-[#C5A059]/35">
              <LanguageSelector variant="header" className="flex-nowrap" />
            </div>
            <Link
              to={visitTarget.to}
              onClick={() => {
                trackConversionEvent('visit_store_click', {
                  page_path: location.pathname,
                  button_placement: 'navbar',
                  link_destination: 'visit_store',
                });
              }}
              className={`hidden lg:inline-flex items-center space-x-1.5 xl:space-x-2 min-h-[40px] xl:min-h-[42px] px-3 xl:px-4 py-2 rounded-md text-xs font-semibold tracking-wide shadow-xs border transition-colors whitespace-nowrap shrink-0 ${
                isTargetActive(visitTarget.to)
                  ? 'bg-[#133830] text-white border-[#C5A059]'
                  : 'bg-[#0F2C27] hover:bg-[#133830] text-[#C5A059] border-[#C5A059]/50'
              }`}
            >
              <Store className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>{navCopy.links.visitBoutique}</span>
            </Link>

            {/* Mobile & Tablet Hamburger Menu Toggle */}
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden inline-flex items-center space-x-1.5 min-h-[38px] bg-[#0F2C27] hover:bg-[#133830] text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer border border-[#C5A059]/50 whitespace-nowrap"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <>
                  <X className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span className="font-semibold text-[#C5A059]">
                    {navCopy.mobileClose}
                  </span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span className="font-semibold text-[#C5A059]">
                    {navCopy.mobileMenu}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Hamburger Navigation Drawer */}
      {isMenuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={navCopy.drawerSubtitle}
            className="fixed inset-0 z-[999] overflow-hidden flex justify-end"
          >
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
              onClick={() => setIsMenuOpen(false)}
            ></div>

            <div className="relative z-10 w-full max-w-sm sm:max-w-md h-screen max-h-screen bg-[#FAF7F2] border-l border-[#C5A059]/40 shadow-2xl flex flex-col justify-between overflow-hidden animate-fadeIn">
              {/* Drawer Top Header */}
              <div className="p-5 bg-[#0F2C27] text-white flex items-center justify-between border-b border-[#C5A059]/30 shrink-0">
                <div className="flex items-center space-x-3">
                  <img
                    src={siteConfig.logoUrl}
                    alt={siteConfig.brandName}
                    width={36}
                    height={36}
                    decoding="async"
                    className="h-9 w-auto object-contain"
                  />
                  <div>
                    <span className="font-cinzel text-xl font-bold tracking-widest text-[#C5A059] block leading-none">
                      {siteConfig.brandName}
                    </span>
                    <span className="text-[10px] text-gray-300 tracking-wider uppercase block mt-1 font-sans">
                      {navCopy.drawerSubtitle}
                    </span>
                  </div>
                </div>

                <button
                  ref={drawerCloseBtnRef}
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer border border-white/20"
                  aria-label={navCopy.mobileClose}
                >
                  <X className="w-6 h-6 text-[#C5A059]" />
                </button>
              </div>

              {/* Drawer Language Switcher Strip */}
              <div className="px-5 py-2.5 bg-white border-b border-[#C5A059]/25 flex items-center justify-between shrink-0">
                <LanguageSelector
                  variant="drawer"
                  onSelectLanguage={() => {
                    document.body.style.overflow = '';
                    setIsMenuOpen(false);
                  }}
                />
              </div>

              {/* Drawer Navigation */}
              <div className="p-5 space-y-4 overflow-y-auto flex-1">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#85621E] block mb-2 font-sans">
                    {navCopy.drawerExploreTitle}
                  </span>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => handleNavClick(homeTarget.to)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isTargetActive(homeTarget.to)
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isTargetActive(homeTarget.to)
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <HomeIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.home}
                          </span>
                          <span
                            className={`text-xs ${
                              isTargetActive(homeTarget.to)
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.home}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isTargetActive(homeTarget.to)
                            ? 'text-[#C5A059]'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick(collectionsTarget.to)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isTargetActive(collectionsTarget.to)
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isTargetActive(collectionsTarget.to)
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.collections}
                          </span>
                          <span
                            className={`text-xs ${
                              isTargetActive(collectionsTarget.to)
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.collections}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isTargetActive(collectionsTarget.to)
                            ? 'text-[#C5A059]'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick(styleTarget.to)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isStyleActive
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isStyleActive
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <Play className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.styleWithSutapa}{' '}
                            {styleTarget.isEnglishOnlyDestination &&
                              !navCopy.links.styleWithSutapa.includes(t.brand.englishNoteTag) && (
                                <span className="text-[11px] font-sans font-normal opacity-75">
                                  ({t.brand.englishNoteTag})
                                </span>
                              )}
                          </span>
                          <span
                            className={`text-xs ${
                              isStyleActive ? 'text-gray-300' : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.styleWithSutapa}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isStyleActive ? 'text-[#C5A059]' : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick(inspirationTarget.to)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isTargetActive(inspirationTarget.to)
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isTargetActive(inspirationTarget.to)
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.inspiration}{' '}
                            {inspirationTarget.isEnglishOnlyDestination &&
                              !navCopy.links.inspiration.includes(t.brand.englishNoteTag) && (
                                <span className="text-[11px] font-sans font-normal opacity-75">
                                  ({t.brand.englishNoteTag})
                                </span>
                              )}
                          </span>
                          <span
                            className={`text-xs ${
                              isTargetActive(inspirationTarget.to)
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.inspiration}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isTargetActive(inspirationTarget.to)
                            ? 'text-[#C5A059]'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick(contactTarget.to)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isTargetActive(contactTarget.to)
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isTargetActive(contactTarget.to)
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <Send className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.contactUs}{' '}
                            {contactTarget.isEnglishOnlyDestination &&
                              !navCopy.links.contactUs.includes(t.brand.englishNoteTag) && (
                                <span className="text-[11px] font-sans font-normal opacity-75">
                                  ({t.brand.englishNoteTag})
                                </span>
                              )}
                          </span>
                          <span
                            className={`text-xs ${
                              isTargetActive(contactTarget.to)
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.contactUs}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isTargetActive(contactTarget.to)
                            ? 'text-[#C5A059]'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        trackConversionEvent('visit_store_click', {
                          page_path: location.pathname,
                          button_placement: 'navbar_drawer',
                          link_destination: 'visit_store',
                        });
                        handleNavClick(visitTarget.to);
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${
                        isTargetActive(visitTarget.to)
                          ? 'bg-[#0F2C27] text-white border-[#C5A059]'
                          : 'bg-white text-gray-800 border-[#C5A059]/30 hover:border-[#0F2C27]/50 hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isTargetActive(visitTarget.to)
                              ? 'bg-white/10 text-[#C5A059]'
                              : 'bg-[#0F2C27]/10 text-[#0F2C27]'
                          }`}
                        >
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-serif text-base font-bold block">
                            {navCopy.links.visitBoutique}
                          </span>
                          <span
                            className={`text-xs ${
                              isTargetActive(visitTarget.to)
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {navCopy.drawerDescriptions.visitBoutique}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 ${
                          isTargetActive(visitTarget.to)
                            ? 'text-[#C5A059]'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Collection Categories Quick Links */}
                <div className="pt-2 border-t border-[#C5A059]/30">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#85621E] block mb-2 font-sans">
                    {navCopy.drawerCategoriesTitle}
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-800">
                    <Link
                      to={sareesTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.traditionalSarees}
                    </Link>
                    <Link
                      to={bengaliSareesTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.bengaliSarees}{' '}
                      {bengaliSareesTarget.isEnglishOnlyDestination &&
                        !navCopy.drawerCategoryLinks.bengaliSarees.includes(t.brand.englishNoteTag) && (
                          <span className="text-[10px] font-normal text-gray-600">
                            ({t.brand.englishNoteTag})
                          </span>
                        )}
                    </Link>
                    <Link
                      to={kurtisTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.kurtis}
                    </Link>
                    <Link
                      to={cottonKurtisTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.cottonKurtis}{' '}
                      {cottonKurtisTarget.isEnglishOnlyDestination &&
                        !navCopy.drawerCategoryLinks.cottonKurtis.includes(t.brand.englishNoteTag) && (
                          <span className="text-[10px] font-normal text-gray-600">
                            ({t.brand.englishNoteTag})
                          </span>
                        )}
                    </Link>
                    <Link
                      to={adJewelleryTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.adJewellery}
                    </Link>
                    <Link
                      to={goldPlatedJewelleryTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.goldPlatedJewellery}
                    </Link>
                    <Link
                      to={oxidizedJewelleryTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.oxidizedJewellery}
                    </Link>
                    <Link
                      to={festiveTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.festiveWear}
                    </Link>
                    <Link
                      to={weddingGuestSareesTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.weddingGuestSarees}
                    </Link>
                    <Link
                      to={festiveSareesTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.festiveSarees}
                    </Link>
                    <Link
                      to={ornamentsTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.matchingOrnaments}
                    </Link>
                    <Link
                      to={uniqueTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.uniqueCollection}{' '}
                      {uniqueTarget.isEnglishOnlyDestination &&
                        !navCopy.drawerCategoryLinks.uniqueCollection.includes(t.brand.englishNoteTag) && (
                          <span className="text-[10px] font-normal text-gray-600">
                            ({t.brand.englishNoteTag})
                          </span>
                        )}
                    </Link>
                    <Link
                      to={newArrivalsTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors"
                    >
                      {navCopy.drawerCategoryLinks.newArrivals}
                    </Link>
                    <Link
                      to={matchingGuideTarget.to}
                      onClick={() => {
                        document.body.style.overflow = '';
                        setIsMenuOpen(false);
                      }}
                      className="p-2.5 bg-white rounded-lg border border-[#C5A059]/20 hover:border-[#0F2C27] text-left hover:bg-[#F5EFE6] transition-colors col-span-2"
                    >
                      {navCopy.drawerCategoryLinks.sareeJewelleryGuide}
                    </Link>
                  </div>
                </div>

                {/* Direct Store Contact Links */}
                <div className="pt-2 border-t border-[#C5A059]/30 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600 block font-sans">
                    {navCopy.quickAssistance}
                  </span>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    aria-label={`${navCopy.callPrefix} ${siteConfig.phone}`}
                    onClick={() =>
                      trackConversionEvent('phone_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        link_destination: 'telephone',
                      })
                    }
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-[#C5A059]/30 text-xs text-gray-800 hover:border-[#0F2C27]"
                  >
                    <Phone className="w-4 h-4 text-[#0F2C27]" />
                    <span>
                      {navCopy.callPrefix}{' '}
                      <strong className="text-[#0F2C27]">{siteConfig.phone}</strong>
                    </span>
                  </a>

                  <a
                    href={buildWhatsAppUrl({
                      language,
                      enquiryType: 'general',
                      buttonPlacement: 'navbar_drawer',
                      customMessage: localizedMessages.floatingDesktop,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${navCopy.whatsappPrefix} ${siteConfig.whatsapp}`}
                    onClick={() =>
                      trackConversionEvent('whatsapp_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        enquiry_type: 'general',
                        link_destination: 'whatsapp',
                      })
                    }
                    className="flex items-center space-x-3 p-3 bg-[#F0FDF4] rounded-lg border border-[#16A34A]/40 text-xs text-[#14532D] hover:border-[#117A3E]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#117A3E]" />
                    <span>
                      {navCopy.whatsappPrefix}{' '}
                      <strong className="text-[#117A3E]">
                        {siteConfig.whatsapp}
                      </strong>
                    </span>
                  </a>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 bg-white border-t border-[#C5A059]/30 text-center space-y-2 shrink-0">
                <p className="text-[11px] text-gray-600 flex items-center justify-center space-x-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#85621E]" />
                  <span>{navCopy.openingHours}</span>
                </p>

                <div className="flex items-center justify-center space-x-4 pt-1">
                  <a
                    href={siteConfig.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    onClick={() =>
                      trackConversionEvent('youtube_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        social_platform: 'youtube',
                        link_destination: 'youtube',
                      })
                    }
                    className="p-2 bg-[#FAF7F2] rounded-full text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    onClick={() =>
                      trackConversionEvent('instagram_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        social_platform: 'instagram',
                        link_destination: 'instagram',
                      })
                    }
                    className="p-2 bg-[#FAF7F2] rounded-full text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    onClick={() =>
                      trackConversionEvent('facebook_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        social_platform: 'facebook',
                        link_destination: 'facebook',
                      })
                    }
                    className="p-2 bg-[#FAF7F2] rounded-full text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#C5A059] transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.whatsappChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.chrome.whatsappChannel.ariaLabel}
                    title={t.chrome.whatsappChannel.shortLabel}
                    onClick={() =>
                      trackConversionEvent('whatsapp_channel_click', {
                        page_path: location.pathname,
                        button_placement: 'navbar_drawer',
                        social_platform: 'whatsapp_channel',
                        link_destination: 'whatsapp_channel',
                      })
                    }
                    className="p-2 bg-[#FAF7F2] rounded-full text-[#0F2C27] hover:bg-[#117A3E] hover:text-white transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
