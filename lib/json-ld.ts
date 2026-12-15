import { companyConfig } from "@/config/company.config";
import {
  getAbsoluteUrl,
  getGoogleBusinessProfileHref,
  getGoogleMapsHref,
  getMailHref,
  getPhoneHref,
  getSocialLinks,
} from "@/lib/company";
import { getServiceBySlug } from "@/config/services.config";
import { serviceTranslations } from "@/messages/services";
import { getPublicServicePrice } from "@/config/pricing.config";
import { getRenovationStartingPrice } from "@/lib/pricing";
import { getSeoLandingPage } from "@/config/seo-landing-pages.config";
import de from "@/messages/de";
import en from "@/messages/en";
import fr from "@/messages/fr";
import hy from "@/messages/hy";
import ru from "@/messages/ru";
import type { Dictionary, Locale } from "@/types";
import { localeLanguageTags } from "@/lib/i18n";

export type JsonLd = Record<string, unknown>;

export function serializeJsonLd(value: JsonLd): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

/** Loaded synchronously so the layout and SEO checks build the same object. */
const organizationDictionaries: Record<Locale, Dictionary> = {
  hy,
  ru,
  en,
  de,
  fr,
};

/** Short topic names for services the site already offers; each is kept only
 * while its page is live, so structured data cannot outlive the offer.
 * Construction (houses, monolithic work) comes first; renovation follows. */
const organizationTopics = [
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "house-construction")),
    name: {
      hy: "Առանձնատների կառուցում",
      ru: "Строительство частных домов",
      en: "Private house construction",
      de: "Hausbau",
      fr: "Construction de maisons",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "monolithic-work")),
    name: {
      hy: "Մոնոլիտ աշխատանքներ",
      ru: "Монолитные работы",
      en: "Reinforced concrete construction",
      de: "Stahlbetonbau",
      fr: "Construction en béton armé",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getSeoLandingPage(locale, "apartment-renovation-yerevan")),
    name: {
      hy: "Բնակարանների վերանորոգում",
      ru: "Ремонт квартир",
      en: "Apartment renovation",
      de: "Wohnungsrenovierung",
      fr: "Rénovation d’appartements",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "interior-design")),
    name: {
      hy: "Ինտերիերի դիզայն",
      ru: "Дизайн интерьера",
      en: "Interior design",
      de: "Innenraumgestaltung",
      fr: "Aménagement intérieur",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "commercial-construction")),
    name: {
      hy: "Առևտրային տարածքների վերանորոգում",
      ru: "Ремонт коммерческих помещений",
      en: "Commercial space renovation",
      de: "Renovierung von Gewerberäumen",
      fr: "Rénovation de locaux professionnels",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "facade-and-roofing")),
    name: {
      hy: "Ճակատային և տանիքային աշխատանքներ",
      ru: "Фасадные и кровельные работы",
      en: "Facade and roofing work",
      de: "Fassaden- und Dacharbeiten",
      fr: "Travaux de façade et de toiture",
    },
  },
  {
    isOffered: (locale: Locale) =>
      Boolean(getServiceBySlug(locale, "landscaping-and-paving")),
    // Same wording as the service title, which seo:check compares with knowsAbout.
    name: {
      hy: serviceTranslations.landscapingAndPaving.hy.title,
      ru: serviceTranslations.landscapingAndPaving.ru.title,
      en: serviceTranslations.landscapingAndPaving.en.title,
      de: serviceTranslations.landscapingAndPaving.de.title,
      fr: serviceTranslations.landscapingAndPaving.fr.title,
    },
  },
  {
    isOffered: (locale: Locale) => Boolean(getServiceBySlug(locale, "design")),
    name: {
      hy: "Ճարտարապետական նախագծում",
      ru: "Архитектурное проектирование",
      en: "Architectural design",
      de: "Architekturplanung",
      fr: "Conception architecturale",
    },
  },
] as const satisfies readonly {
  isOffered: (locale: Locale) => boolean;
  name: Record<Locale, string>;
}[];

/** Same Latin name as on /about; the site calls him head of company, not founder. */
const organizationLeadName = "Shavarsh Papoian";

export function getOrganizationJsonLd(
  locale: Locale = companyConfig.website.defaultLocale
): JsonLd {
  const phone = getPhoneHref()?.replace("tel:", "");
  const email = getMailHref()?.replace("mailto:", "");
  const address = companyConfig.contact.address?.[locale];
  const geo = companyConfig.contact.geo;
  const workingHours = companyConfig.contact.workingHours;
  const businessProfile = getGoogleBusinessProfileHref();
  const sameAs = [
    ...getSocialLinks().map(({ url }) => url),
    ...(businessProfile ? [businessProfile] : []),
  ];
  const knowsAbout = organizationTopics
    .filter(({ isOffered }) => isOffered(locale))
    .map(({ name }) => name[locale]);
  const leadRole = organizationDictionaries[locale].about.team.members[0]?.role;
  const organization: JsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": getAbsoluteUrl("/#organization"),
    name: companyConfig.brand.name,
    alternateName: companyConfig.brand.alternateName,
    // Construction wording keeps SHINEX apart from unrelated cleaning firms with a similar name.
    description: organizationDictionaries[locale].metadata.manifestDescription,
    url: getAbsoluteUrl("/"),
    logo: getAbsoluteUrl(companyConfig.brand.logo),
    // Only the head of company is named publicly on /about; jobTitle reuses that role label.
    employee: leadRole
      ? { "@type": "Person", name: organizationLeadName, jobTitle: leadRole }
      : undefined,
    knowsAbout: knowsAbout.length ? knowsAbout : undefined,
    areaServed: companyConfig.business.serviceArea.map((name) => ({
      "@type": "Place",
      name,
    })),
    contactPoint: phone
      ? {
          "@type": "ContactPoint",
          telephone: phone,
          contactType: "customer service",
          availableLanguage: ["hy", "ru", "en"],
        }
      : undefined,
    telephone: phone,
    email,
    address:
      address || companyConfig.contact.city
        ? {
            "@type": "PostalAddress",
            streetAddress: address?.streetAddress,
            addressLocality:
              address?.addressLocality ?? companyConfig.contact.city,
            postalCode: companyConfig.contact.postalCode ?? undefined,
            addressCountry: companyConfig.contact.countryCode,
          }
        : undefined,
    geo: geo ? { "@type": "GeoCoordinates", ...geo } : undefined,
    // The Google Business Profile is the company's own map listing.
    hasMap: businessProfile ?? getGoogleMapsHref(),
    openingHoursSpecification: workingHours
      ? {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: workingHours.dayOfWeek,
          opens: workingHours.opens,
          closes: workingHours.closes,
        }
      : undefined,
    ...(sameAs.length ? { sameAs } : {}),
  };
  return Object.fromEntries(
    Object.entries(organization).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );
}

export function getWebsiteJsonLd(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": getAbsoluteUrl("/#website"),
    name: companyConfig.brand.name,
    alternateName: companyConfig.brand.alternateName,
    url: getAbsoluteUrl("/"),
    inLanguage: localeLanguageTags[locale],
    publisher: { "@id": getAbsoluteUrl("/#organization") },
  };
}

export function getBreadcrumbJsonLd(
  items: readonly { label: string; href?: string }[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: getAbsoluteUrl(item.href) } : {}),
    })),
  };
}

export function getServiceJsonLd({
  locale,
  name,
  description,
  pathname,
  offers,
}: {
  locale: Locale;
  name: string;
  description: string;
  pathname: string;
  offers?: JsonLd;
}): JsonLd {
  const url = getAbsoluteUrl(`/${locale}/${pathname.replace(/^\//, "")}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType: name,
    url,
    mainEntityOfPage: getWebPageJsonLd({
      locale,
      name,
      description,
      pathname,
      mainEntityId: `${url}#service`,
    }),
    areaServed: companyConfig.business.serviceArea.map((name) => ({
      "@type": "Place",
      name,
    })),
    provider: { "@id": getAbsoluteUrl("/#organization") },
    ...(offers ? { offers } : {}),
  };
}

/** Apartment renovation landings that publish the confirmed labour rate.
 * Construction and design stay quote-based, so they never get an offer. */
export const renovationOfferLandingSlugs = [
  "apartment-renovation-yerevan",
  "new-build-renovation",
  "turnkey-renovation",
  "capital-renovation-yerevan",
] as const;

const renovationOfferDescriptions: Record<Locale, (price: string) => string> = {
  hy: (price) => `Աշխատանք՝ ${price} (նյութերը՝ առանձին)`,
  ru: (price) => `Работы ${price}, материалы отдельно`,
  en: (price) => `Labour ${price}, materials separately`,
  de: (price) => `Arbeitsleistung ${price}, Materialien separat`,
  fr: (price) => `Main-d’œuvre ${price}, matériaux en sus`,
};

/** Starting rate per m² from the confirmed standard tier; labour only. */
export function getRenovationOfferJsonLd(
  locale: Locale,
  slug: string
): JsonLd | undefined {
  if (!(renovationOfferLandingSlugs as readonly string[]).includes(slug)) {
    return undefined;
  }
  const price = getPublicServicePrice("renovation");
  const label = getRenovationStartingPrice(locale);
  if (price?.from === undefined || !label) return undefined;
  const description = renovationOfferDescriptions[locale](label);
  return {
    "@type": "Offer",
    priceCurrency: price.currency,
    description,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: price.from,
      minPrice: price.from,
      priceCurrency: price.currency,
      unitCode: "MTK",
      unitText: "m²",
      description,
    },
  };
}

/** FAQPage built from the exact question/answer list rendered on the page. */
export function getFaqPageJsonLd({
  locale,
  pathname,
  items,
}: {
  locale: Locale;
  pathname: string;
  items: readonly { question: string; answer: string }[];
}): JsonLd | undefined {
  if (!items.length) return undefined;
  const path = pathname.replace(/^\/|\/$/g, "");
  const url = getAbsoluteUrl(`/${locale}${path ? `/${path}` : ""}`);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: localeLanguageTags[locale],
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function getWebPageJsonLd({
  locale,
  name,
  description,
  pathname,
  type = "WebPage",
  mainEntityId,
}: {
  locale: Locale;
  name: string;
  description: string;
  pathname: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  mainEntityId?: string;
}): JsonLd {
  const path = pathname.replace(/^\/|\/$/g, "");
  const url = getAbsoluteUrl(`/${locale}${path ? `/${path}` : ""}`);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: localeLanguageTags[locale],
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    isPartOf: { "@id": getAbsoluteUrl("/#website") },
    publisher: { "@id": getAbsoluteUrl("/#organization") },
  };
}
