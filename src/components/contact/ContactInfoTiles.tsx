"use client";

import { useDynamicSupport } from "@/hooks/useDynamicSupport";
import { Icon } from "@/components/ui/Icon";
import { whatsappService } from "@/lib/api/services/whatsapp.service";

export function ContactInfoTiles() {
  const { whatsapp, phone, email, getWhatsappUrl, enabled } = useDynamicSupport();
  const phoneStr = String(phone || "");
  const phoneHref = `tel:${phoneStr.replace(/[^\d+]/g, "")}`;
  const hasWhatsapp = enabled || Boolean(whatsapp);

  const handleWhatsappClick = () => {
    if (typeof window !== "undefined") {
      whatsappService.recordClick(window.location.href);
    }
  };

  return (
    <ul className="mt-8 grid gap-3">
      {email && (
        <li>
          <a href={`mailto:${email}`} className="contact-tile">
            <span className="icon-badge">
              <Icon name="mail" />
            </span>
            <span className="min-w-0">
              <span className="contact-tile-label">Email us</span>
              <span className="contact-tile-value">{email}</span>
            </span>
          </a>
        </li>
      )}

      {phone && (
        <li>
          <a href={phoneHref} className="contact-tile">
            <span className="icon-badge">
              <Icon name="phone" />
            </span>
            <span className="min-w-0">
              <span className="contact-tile-label">Call us</span>
              <span className="contact-tile-value">{phone}</span>
            </span>
          </a>
        </li>
      )}

      {hasWhatsapp && (
        <li>
          <a
            href={getWhatsappUrl("Hello BETWIN support, I need assistance.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsappClick}
            className="contact-tile"
          >
            <span className="icon-badge">
              <Icon name="message-circle" />
            </span>
            <span className="min-w-0">
              <span className="contact-tile-label">Live chat</span>
              <span className="contact-tile-value">Chat on WhatsApp</span>
            </span>
          </a>
        </li>
      )}
    </ul>
  );
}
