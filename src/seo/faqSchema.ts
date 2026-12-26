import { TranslationDictionary } from '../i18n/types';
import { stripLanguagePrefix } from '../i18n/routes';

export interface StructuredFaqItem {
  question: string;
  answer: string;
}

/**
 * Extracts genuine, visible, localized customer FAQs directly from the exact
 * TranslationDictionary source rendered inside native <details> FAQ sections.
 *
 * Intentionally excludes non-FAQ <details> disclosures such as the festival
 * guidance disclaimer on /festive-sarees and non-FAQ callouts on
 * /saree-jewellery-matching-guide or BrandPhilosophySection.
 */
export function getVisibleFaqsForRoute(
  pathname: string,
  dictionary: TranslationDictionary
): StructuredFaqItem[] {
  const baseRoute = stripLanguagePrefix(pathname);

  switch (baseRoute) {
    case '/traditional-indian-sarees':
      return dictionary.categories['traditional-indian-sarees']?.faqs || [];
    case '/bengali-sarees':
      return dictionary.categories['bengali-sarees']?.faqs || [];
    case '/kurtis':
      return dictionary.categories.kurtis?.faqs || [];
    case '/cotton-kurtis':
      return dictionary.categories['cotton-kurtis']?.faqs || [];
    case '/american-diamond-jewellery':
      return dictionary.categories['american-diamond-jewellery']?.faqs || [];
    case '/gold-plated-jewellery':
      return dictionary.categories['gold-plated-jewellery']?.faqs || [];
    case '/oxidized-jewellery':
      return dictionary.categories['oxidized-jewellery']?.faqs || [];
    case '/wedding-guest-sarees':
      return dictionary.weddingGuestSarees?.faqs?.items || [];
    case '/festive-sarees':
      return dictionary.festiveSarees?.faqs?.items || [];
    case '/saree-jewellery-matching-guide':
      return dictionary.sareeJewelleryGuide?.faqs?.items || [];
    case '/visit-us':
      return dictionary.visitUs?.faqs?.items || [];
    case '/delhi-ncr-shopping-delivery':
      return dictionary.delhiNcrGuide?.faqs?.items || [];
    case '/style-with-sutapa':
      return dictionary.styleWithSutapa?.faqs?.items || [];
    case '/unique-collection':
      return dictionary.uniqueCollection?.faqs?.items || [];
    default:
      return [];
  }
}
