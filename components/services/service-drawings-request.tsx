import { Mail, MessageCircle } from "lucide-react";

import { WhatsAppLink } from "@/components/forms/whatsapp-link";
import { buttonStyles } from "@/components/ui/button-styles";
import { getMailTemplateHref, getWhatsAppMessage } from "@/lib/company";
import { getDrawingsRequest } from "@/messages/drawings-request";
import type { Locale } from "@/types";
import { ServiceSection, ServiceWorkGrid } from "./service-page";

export function ServiceDrawingsRequest({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const content = getDrawingsRequest(slug, locale);
  if (!content) return null;
  const mailHref = getMailTemplateHref(
    content.subject,
    getWhatsAppMessage(content.message, `/${locale}/services/${slug}`)
  );

  return (
    <ServiceSection
      id="send-drawings"
      title={content.title}
      description={<p>{content.description}</p>}
    >
      <ServiceWorkGrid items={content.fields} />
      <p className="mt-6 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
        {content.note}
      </p>
      {/* data-cta: ConversionTracking reports clicks inside as cta_id "drawings". */}
      <div className="action-group mt-6" data-cta="drawings">
        <WhatsAppLink
          className={buttonStyles("primary", "default", "")}
          copy={content.message}
        >
          <span aria-hidden="true" className="action-button__icon">
            <MessageCircle />
          </span>
          <span className="action-button__label">{content.whatsappLabel}</span>
        </WhatsAppLink>
        {mailHref ? (
          <a className={buttonStyles("outline", "default", "")} href={mailHref}>
            <span aria-hidden="true" className="action-button__icon">
              <Mail />
            </span>
            <span className="action-button__label">{content.emailLabel}</span>
          </a>
        ) : null}
      </div>
    </ServiceSection>
  );
}
