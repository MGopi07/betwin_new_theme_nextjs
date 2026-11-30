"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { SITE, getRouteUrl, isExternalUrl } from "@/data/site";
import { useDynamicSupport } from "@/hooks/useDynamicSupport";

export function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const { whatsapp = "", phone = "", email = "", getWhatsappUrl } = useDynamicSupport();
  const supportHref = getRouteUrl("support");
  const phoneStr = String(phone || "");
  const whatsappStr = String(whatsapp || "");
  const phoneHref = `tel:${phoneStr.replace(/[^\d+]/g, "")}`;
  const hasWhatsapp = Boolean(whatsappStr.replace(/\D/g, ""));

  return (
    <footer className="site-footer section-deferred">
      <div className="footer-aurora" aria-hidden="true" />

      {/* Contact strip - hidden on /contact page */}
      {!isContactPage && (
        <div className="wrap relative pt-16 md:pt-20">
          <div id="contact" className="footer-contact reveal" data-reveal="zoom">
            <div className="footer-contact-intro">
              <p className="eyebrow">Contact us</p>
              <h2 className="t-h3-lg mt-3">
                We&apos;re Here to <span className="text-gold-grad">Help</span>
              </h2>
              <p className="t-small mt-2 max-w-xs">
                Have questions about your account, available games, or platform
                services? Get in touch with our support team for assistance.
              </p>
            </div>
            <ul className="footer-contact-list">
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
              {phone && typeof phone === "string" && (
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
                    href={getWhatsappUrl()}
                    target="_blank"
                    rel="noopener"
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
            <a
              href={supportHref}
              target={isExternalUrl(supportHref) ? "_blank" : undefined}
              rel={isExternalUrl(supportHref) ? "noopener" : undefined}
              className="btn btn-primary shrink-0"
            >
              <Icon name="headset" /> Contact Support
            </a>
          </div>
        </div>
      )}

      {/* Main footer */}
      <div
        className={`wrap relative grid grid-cols-2 gap-x-6 gap-y-12 pb-12 ${
          isContactPage ? "pt-16 md:pt-20" : "pt-14 md:pt-16"
        } lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-10`}
      >
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-block" aria-label="BETWIN home">
            <Image
              src="/images/betwin-logo-400.webp"
              alt="BETWIN"
              width={160}
              height={40}
              loading="lazy"
              className="footer-logo h-9 w-auto"
            />
          </Link>
          <p className="mt-5 font-display text-lg font-semibold">
            Play smart, <span className="text-gold-grad">win together.</span>
          </p>
          <p className="t-body mt-2 max-w-sm !text-sm">
            Slots, live casino, sports betting and Aviator with convenient
            payment methods and 24/7 support.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
            <li className="tag">
              <Icon name="shield-check" /> Secure play
            </li>
            <li className="tag">
              <Icon name="wallet" /> Convenient payments
            </li>
            <li className="tag">
              <Icon name="headset" /> 24/7 support
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <h2 className="footer-heading">Quick Links</h2>
          <ul className="footer-list">
            <li>
              <Link href="/" className="footer-link">
                <Icon name="chevron-right" /> Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="footer-link">
                <Icon name="chevron-right" /> About Us
              </Link>
            </li>
            <li>
              <Link href="/games" className="footer-link">
                <Icon name="chevron-right" /> Games
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="footer-link">
                <Icon name="chevron-right" /> FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                <Icon name="chevron-right" /> Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Games */}
        <nav aria-label="Games">
          <h2 className="footer-heading">Games</h2>
          <ul className="footer-list">
            <li>
              <Link href="/slot-games-namibia" className="footer-link">
                <Icon name="chevron-right" /> Slot Games
              </Link>
            </li>
            <li>
              <Link href="/lucky6-game-namibia" className="footer-link">
                <Icon name="chevron-right" /> Lucky 6
              </Link>
            </li>
            <li>
              <Link href="/bingo-games-namibia" className="footer-link">
                <Icon name="chevron-right" /> Bingo Games
              </Link>
            </li>
          </ul>
        </nav>

        {/* Legal & support */}
        <nav aria-label="Legal and support" className="col-span-2 sm:col-span-1">
          <h2 className="footer-heading">Legal &amp; Support</h2>
          <ul className="footer-list">
            <li>
              <Link href="/#faq-responsible" className="footer-link">
                <Icon name="chevron-right" /> Responsible Gaming
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="footer-link">
                <Icon name="chevron-right" /> FAQs
              </Link>
            </li>
            <li>
              <Link href="/updates" className="footer-link">
                <Icon name="chevron-right" /> Updates &amp; Guides
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link">
                <Icon name="chevron-right" /> Customer Support
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Responsible gaming */}
      <div className="wrap relative pb-10">
        <div className="footer-rg">
          <span className="age-badge">18+</span>
          <p className="text-sm leading-relaxed text-muted">
            <strong className="font-semibold text-snow">Adults only.</strong> Online
            gaming involves financial risk and can be addictive – please play
            responsibly. Set a budget, take breaks and never chase losses.
          </p>
          <Link href="/#faq-responsible" className="link-arrow shrink-0">
            Responsible gaming <Icon name="arrow-right" />
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="wrap relative flex flex-col items-center gap-3 py-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <p className="text-xs text-muted">
            © 2026 <span className="font-semibold text-snow">BETWIN</span>. All rights
            reserved Theme By : BETWIN.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <li>
              <Link href="/#faq-responsible" className="footer-link !min-h-0 !text-xs">
                Responsible Gaming
              </Link>
            </li>
            <li>
              <Link href="/updates" className="footer-link !min-h-0 !text-xs">
                Updates
              </Link>
            </li>
            <li>
              <Link href="/contact" className="footer-link !min-h-0 !text-xs">
                Support
              </Link>
            </li>
            <li className="flex items-center gap-2 text-xs text-muted">
              <span className="age-badge !h-7 !w-7 !border !text-[0.6rem]">18+</span>
              Play responsibly
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
