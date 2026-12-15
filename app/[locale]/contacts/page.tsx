import { PageSchema } from "@/components/seo/page-schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactMethods } from "@/components/forms/contact-methods";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { companyConfig } from "@/config/company.config";
import {
  getGoogleBusinessProfileHref,
  getGoogleMapsHref,
  getMailHref,
  getPhoneHref,
  getSocialLinks,
  hasWhatsApp,
} from "@/lib/company";
import { WhatsAppLink } from "@/components/forms/whatsapp-link";
import { getDictionary, isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/json-ld";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { contacts } = await getDictionary(locale);

  return buildMetadata({
    locale,
    path: "contacts",
    title: contacts.title,
    description: contacts.description,
  });
}

export default async function ContactsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const copy = dictionary.contacts;
  const phoneHref = getPhoneHref();
  const whatsappAvailable = hasWhatsApp();
  const mailHref = getMailHref();
  const address = companyConfig.contact.address?.[locale];
  const businessProfileHref = getGoogleBusinessProfileHref();
  // The address opens the company's Google Business Profile when it is set.
  const mapHref = businessProfileHref ?? getGoogleMapsHref();

  return (
    <>
      <PageSchema
        locale={locale}
        pathname="contacts"
        name={copy.title}
        description={copy.description}
        type="ContactPage"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            getBreadcrumbJsonLd([
              { label: dictionary.common.home, href: `/${locale}` },
              { label: copy.title },
            ])
          ),
        }}
        type="application/ld+json"
      />
      <PageHero
        breadcrumbsLabel={dictionary.common.breadcrumbs}
        breadcrumbs={[
          { label: dictionary.common.home, href: `/${locale}` },
          { label: copy.title },
        ]}
        description={copy.description}
        eyebrow={copy.eyebrow}
        title={copy.title}
      />
      <Container className="content-split grid items-start gap-8 py-section lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--background-soft)] p-panel">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
            {companyConfig.brand.name}
          </h2>
          <p className="mt-3 leading-7 text-[var(--text-secondary)]">
            {dictionary.footer.location}
          </p>
          <dl className="mt-6 space-y-5 text-[var(--text-secondary)]">
            {phoneHref && companyConfig.contact.displayPhone ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.phone}
                </dt>
                <dd className="mt-1">
                  <a
                    className="rounded-sm hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--button-primary)]"
                    href={phoneHref}
                  >
                    {companyConfig.contact.displayPhone}
                  </a>
                </dd>
              </div>
            ) : null}
            {whatsappAvailable ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.whatsapp}
                </dt>
                <dd className="mt-1">
                  <WhatsAppLink
                    className="rounded-sm hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--button-primary)]"
                    copy={{
                      whatsappMessage: copy.whatsappMessage,
                      whatsappMessageWithPage: copy.whatsappMessageWithPage,
                    }}
                  >
                    WhatsApp
                  </WhatsAppLink>
                </dd>
              </div>
            ) : null}
            {mailHref && companyConfig.contact.email ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.email}
                </dt>
                <dd className="mt-1">
                  <a href={mailHref}>{companyConfig.contact.email}</a>
                </dd>
              </div>
            ) : null}
            {address ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.address}
                </dt>
                <dd className="mt-1">
                  {mapHref ? (
                    <a
                      className="rounded-sm underline underline-offset-4 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--button-primary)]"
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
                </dd>
                {companyConfig.contact.acceptsVisitors === false ? (
                  <dd className="mt-2 text-sm">{copy.noVisitors}</dd>
                ) : null}
              </div>
            ) : null}
            {companyConfig.contact.workingHours ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.hours}
                </dt>
                <dd className="mt-1">
                  {companyConfig.contact.workingHours.display[locale]}
                </dd>
              </div>
            ) : null}
            {getSocialLinks().map(({ name, url }) => (
              <div key={name}>
                <dt className="text-sm font-semibold capitalize text-[var(--text-primary)]">
                  {name}
                </dt>
                <dd className="mt-1">
                  <a href={url} rel="noreferrer" target="_blank">
                    {url}
                  </a>
                </dd>
              </div>
            ))}
            {businessProfileHref ? (
              <div>
                <dt className="text-sm font-semibold text-[var(--text-primary)]">
                  {copy.mapLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    className="rounded-sm underline underline-offset-4 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--button-primary)]"
                    href={businessProfileHref}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {copy.googleMaps}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </section>
        <section className="rounded-2xl border border-[var(--border)] bg-white p-panel">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
            {copy.methodsTitle}
          </h2>
          <p className="mb-6 mt-4 leading-7 text-[var(--text-secondary)]">
            {copy.methodsDescription}
          </p>
          <ContactMethods copy={dictionary.contacts} />
        </section>
      </Container>
    </>
  );
}
