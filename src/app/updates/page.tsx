import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { UpdatesCatalog } from "@/components/blog/UpdatesCatalog";

export const metadata: Metadata = {
  title: "Updates & News – Offers, Guides & Announcements",
  description:
    "The latest from BETWIN – offers, live casino highlights, payment guides and announcements. 18+ only.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesPage() {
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

        <div className="wrap page-hero-grid">
          <div data-reveal="left" className="reveal">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: "Updates" }]}
            />
            <span className="tag mt-4">
              <Icon name="sparkles" /> Updates &amp; news
            </span>
            <h1 className="t-page !text-3xl sm:!text-4xl lg:!text-[3.25rem] !leading-[1.08] mt-3.5">
              What&apos;s new on{" "}
              <span className="text-gold-grad text-glow">BETWIN</span>
            </h1>
            <p className="t-lead mt-4 max-w-[34rem]">
              Offers, live casino highlights, payment guides and announcements –
              all in one place. Check back often.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#latest"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Latest Updates{" "}
                <Icon name="arrow-right" className="icon-arrow" />
              </a>
              <Link
                href="/contact"
                className="btn btn-secondary btn-lg w-full sm:w-auto"
              >
                <Icon name="headset" /> Ask Support
              </Link>
            </div>
          </div>

          <div data-reveal="right" className="reveal about-showcase">
            <span className="about-floor" aria-hidden="true" />
            <div className="about-art" data-parallax="0.06">
              <Image
                src="/images/banner/bn1.webp"
                width={600}
                height={600}
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 320px, 520px"
                alt="BETWIN casino games, live highlights and updates"
              />
            </div>
          </div>
        </div>
      </section>

      <UpdatesCatalog />
    </>
  );
}
