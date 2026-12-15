import Link from "next/link";

import { ContactTrigger } from "@/components/forms/contact-dialog";
import { PhoneLink } from "@/components/forms/phone-contact";
import {
  getServiceNavigation,
  navigationConfig,
} from "@/config/navigation.config";
import { companyConfig } from "@/config/company.config";
import { imageDisclosure } from "@/config/image-disclosure.config";
import {
  getGoogleBusinessProfileHref,
  getGoogleMapsHref,
  getMailHref,
  getPhoneHref,
  getSocialLinks,
  hasWhatsApp,
} from "@/lib/company";
import { WhatsAppLink } from "@/components/forms/whatsapp-link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import type { Dictionary, Locale } from "@/types";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Footer({ locale, dictionary }: FooterProps) {
  const prefix = `/${locale}`;
  const phoneHref = getPhoneHref();
  const whatsappAvailable = hasWhatsApp();
  const mailHref = getMailHref();
  const address = companyConfig.contact.address?.[locale];
  const businessProfileHref = getGoogleBusinessProfileHref();
  // The address opens the company's Google Business Profile when it is set.
  const mapHref = businessProfileHref ?? getGoogleMapsHref();
  const navigation = navigationConfig.map((item) => ({
    href: item.path ? `${prefix}/${item.path}` : prefix,
    label: dictionary.nav[item.key],
  }));
  const services = getServiceNavigation(locale);

  return (
    <footer className="site-footer mt-auto bg-[var(--brand-navy)] py-12 text-white/70 sm:py-14">
      <Container>
        <div className="footer-wordmark" aria-hidden="true">
          SHINEX<span>↗</span>
        </div>
        <div className="grid gap-8 border-b border-white/15 pb-8 sm:grid-cols-2 xl:grid-cols-[0.9fr_0.9fr_1.5fr_1fr]">
          <div>
            <Link
              aria-label="SHINEX"
              className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-copper)]"
              href={prefix}
            >
              <BrandMark alt="SHINEX" className="size-11" variant="symbol" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
              {dictionary.footer.description}
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-white">
              {dictionary.footer.navigation}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="rounded-sm transition-colors hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-white">
              {dictionary.footer.services}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-5 gap-y-3 text-sm sm:grid-cols-2">
              {services.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    className="rounded-sm transition-colors hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                    href={`${prefix}/${path}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="col-span-full pt-1">
                <Link
                  className="rounded-sm font-semibold text-white transition-colors hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                  href={`${prefix}/services`}
                >
                  {dictionary.services.viewAll} →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-white">
              {dictionary.footer.contacts}
            </h2>
            <div className="mt-5 space-y-3 text-sm">
              {phoneHref && companyConfig.contact.displayPhone ? (
                <PhoneLink
                  className="block rounded-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                  href={phoneHref}
                >
                  {companyConfig.contact.displayPhone}
                </PhoneLink>
              ) : null}
              {whatsappAvailable ? (
                <WhatsAppLink
                  className="block rounded-sm hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                  copy={{
                    whatsappMessage: dictionary.contacts.whatsappMessage,
                    whatsappMessageWithPage:
                      dictionary.contacts.whatsappMessageWithPage,
                  }}
                >
                  WhatsApp
                </WhatsAppLink>
              ) : null}
              {mailHref && companyConfig.contact.email ? (
                <a
                  className="block rounded-sm hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                  href={mailHref}
                >
                  {companyConfig.contact.email}
                </a>
              ) : null}
              {address ? (
                <p>
                  {mapHref ? (
                    <a
                      className="rounded-sm underline underline-offset-4 hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
                      href={mapHref}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {address.streetAddress}, {address.addressLocality}
                    </a>
                  ) : (
                    <>
                      {address.streetAddress}, {address.addressLocality}
                    </>
                  )}
                  {companyConfig.contact.acceptsVisitors === false ? (
                    <span className="mt-2 block text-xs leading-5">
                      {dictionary.contacts.noVisitors}
                    </span>
                  ) : null}
                </p>
              ) : null}
              {companyConfig.contact.workingHours ? (
                <p>{companyConfig.contact.workingHours.display[locale]}</p>
              ) : null}
              <p>
                {dictionary.footer.location ??
                  `${companyConfig.contact.city} · Armenia`}
              </p>
              {getSocialLinks().map(({ name, url }) => (
                <a
                  className="block capitalize hover:text-[var(--brand-copper)]"
                  href={url}
                  key={name}
                  rel="noreferrer"
                  target="_blank"
                >
                  {name}
                </a>
              ))}
              {businessProfileHref ? (
                <a
                  className="block hover:text-[var(--brand-copper)]"
                  href={businessProfileHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  {dictionary.contacts.googleMaps}
                </a>
              ) : null}
              <ContactTrigger
                className="mt-2"
                label={dictionary.nav.contacts}
                variant="secondary"
              />
            </div>
          </div>
        </div>

        <p className="footer-image-note">{imageDisclosure[locale]}</p>
        <div className="flex flex-col gap-4 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()}{" "}
            {companyConfig.brand.legalName ?? companyConfig.brand.name}.{" "}
            {/* {dictionary.footer.rights} */}
          </p>
          <Link
            className="rounded-sm hover:text-[var(--brand-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-copper)]"
            href={`${prefix}/privacy`}
          >
            {dictionary.footer.privacy}
          </Link>
          <LanguageSwitcher
            locale={locale}
            label={dictionary.nav.language}
            inverted
            placement="top"
          />
        </div>
      </Container>
    </footer>
  );
}
