import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE, supportUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us – 24/7 Customer Support",
  description:
    "Contact BETWIN support 24/7 by email, phone or the contact form – help with accounts, UPI payments, bonuses and games. 18+ only.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const phoneHref = `tel:${SITE.phone.replace(/[^\d+]/g, "")}`;
  const hasWhatsapp = Boolean(SITE.whatsapp.replace(/\D/g, ""));

  return (
    <>
      <section className="page-hero has-watermark">
        <div className="hero-lighting" aria-hidden="true">
          <span className="hero-beam right-0 top-[16%] w-[55%]" />
          <span className="hero-beam right-0 top-[28%] w-[38%] opacity-60" />
        </div>
        <span
          className="section-watermark wm-top-right"
          data-drift="-0.12"
          aria-hidden="true"
        >
          BETWIN
        </span>

        <div className="wrap">
          <div data-reveal="zoom" className="reveal mx-auto max-w-3xl text-center">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
              centered
            />
            <span className="tag mt-6">
              <Icon name="headset" /> Support 24/7
            </span>
            <h1 className="t-page mt-5">
              We&apos;re here to{" "}
              <span className="text-gold-grad text-glow">help, any time</span>
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[38rem]">
              Questions about your account, UPI payments, bonuses or games? Send
              us a message and our team will get back to you.
            </p>
          </div>
        </div>
      </section>

      <section id="message" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow">Get in touch</p>
            <h2 className="t-h2 mt-4">
              Talk to a <span className="text-gold-grad">real person</span>
            </h2>
            <p className="t-lead mt-5">
              Pick whichever way suits you – every message reaches the same
              friendly support team.
            </p>

            <ul className="mt-8 grid gap-3">
              <li>
                <a href={`mailto:${SITE.email}`} className="contact-tile">
                  <span className="icon-badge">
                    <Icon name="mail" />
                  </span>
                  <span className="min-w-0">
                    <span className="contact-tile-label">Email us</span>
                    <span className="contact-tile-value">{SITE.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={phoneHref} className="contact-tile">
                  <span className="icon-badge">
                    <Icon name="phone" />
                  </span>
                  <span className="min-w-0">
                    <span className="contact-tile-label">Call us</span>
                    <span className="contact-tile-value">{SITE.phone}</span>
                  </span>
                </a>
              </li>
              {hasWhatsapp && (
                <li>
                  <a
                    href={supportUrl()}
                    target="_blank"
                    rel="noopener"
                    className="contact-tile"
                  >
                    <span className="icon-badge">
                      <Icon name="message-circle" />
                    </span>
                    <span className="min-w-0">
                      <span className="contact-tile-label">Live chat</span>
                      <span className="contact-tile-value">
                        Chat on WhatsApp
                      </span>
                    </span>
                  </a>
                </li>
              )}
            </ul>

            <div className="card mt-6 flex items-start gap-4 p-5">
              <span className="icon-badge">
                <Icon name="circle-help" />
              </span>
              <div>
                <h3 className="font-display font-semibold">
                  Looking for a quick answer?
                </h3>
                <p className="t-small mt-1">
                  Accounts, payments, bonuses and withdrawals are covered in our
                  FAQ.
                </p>
                <Link href="/#faq" className="link-arrow">
                  Read the FAQ <Icon name="arrow-right" />
                </Link>
              </div>
            </div>

            <div className="footer-rg mt-6">
              <span className="age-badge">18+</span>
              <p className="text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-snow">Never share</strong>{" "}
                your password, OTP or UPI PIN – not even with someone who says
                they&apos;re from support.
              </p>
            </div>
          </div>

          <div data-reveal="right" className="reveal glass p-6 sm:p-8 lg:p-10">
            <h2 className="t-h3-lg">
              Send us a <span className="text-gold-grad">message</span>
            </h2>
            <p className="t-small mt-2">
              Fields marked <span className="text-gold">*</span> are required.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
