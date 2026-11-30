import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { GamesCatalog } from "@/components/games/GamesCatalog";
import { CtaSection } from "@/components/sections/CtaSection";
import { getRouteUrl } from "@/data/site";
import type { IconName } from "@/data/site";

export const metadata: Metadata = {
  title: "Betwin | Real Money Casino Games Namibia | Slots & Gambling Online",
  description:
    "Play real money casino games in Namibia. Enjoy slot games, online casino slots & gambling games to win real money safely.",
  alternates: { canonical: "/games" },
};

interface GameFeature {
  icon: IconName;
  title: string;
  desc: string;
}

const platformFeatures: GameFeature[] = [
  {
    icon: "shield-check",
    title: "Licensed & Secure",
    desc: "Strict player data encryption, compliant operations, and transparent gaming standards across Namibia.",
  },
  {
    icon: "wallet",
    title: "Instant Mobile Money",
    desc: "Fast, hassle-free deposits and quick cashouts directly to your preferred local banking methods.",
  },
  {
    icon: "sparkles",
    title: "Certified Fair Play",
    desc: "Audited Random Number Generators (RNG) guarantee 100% unbiased, random results on every round.",
  },
  {
    icon: "smartphone",
    title: "Seamless Mobile Gaming",
    desc: "Enjoy fluid gameplay on any mobile browser without requiring large, complicated software downloads.",
  },
];

export default function GamesPage() {
  const registerHref = getRouteUrl("register");

  return (
    <>
      {/* ── 1. Page Hero ── */}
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
              items={[{ label: "Home", href: "/" }, { label: "Game Page" }]}
            />
            <span className="tag mt-4">
              <Icon name="gamepad-2" /> Real Money Casino Games Namibia
            </span>
            <h1 className="t-page mt-4">
              Most Popular Games –{" "}
              <span className="text-gold-grad text-glow">
                Play Real Money Games
              </span>
            </h1>
            <p className="t-lead mt-5 max-w-[34rem]">
              Spin the reels, challenge the dealer at blackjack and roulette,
              back the winning card in Andar Bahar, or cash out at the peak in
              Aviator. Enjoy a secure, fair, and mobile-friendly gaming
              experience with Betwin.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={registerHref}
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Register &amp; Play Now <Icon name="arrow-right" className="icon-arrow" />
              </a>
              <a href="#catalog" className="btn btn-secondary btn-lg w-full sm:w-auto">
                <Icon name="gamepad-2" /> Browse Lobby
              </a>
            </div>
          </div>

          <div data-reveal="right" className="reveal about-showcase">
            <span className="about-floor" aria-hidden="true" />
            <div className="about-art" data-parallax="0.06">
              <Image
                src="/images/banner/bn2.webp"
                width={600}
                height={600}
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 340px, 580px"
                alt="Casino and sports betting entertainment on Betwin"
                className="hero-cutout"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Full Games Catalog (5 Categories & 20 Game Cards) ── */}
      <GamesCatalog />

      {/* ── 3. Why Play on Betwin ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">The Betwin Advantage</p>
            <h2 className="t-h2 mt-4">
              Why Play Casino Games with{" "}
              <span className="text-gold-grad">Betwin</span>
            </h2>
            <p className="t-lead mt-4">
              Built specifically for players in Namibia, Betwin brings together
              premier game titles, trusted banking methods, and dependable security.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {platformFeatures.map((feat, idx) => (
              <div key={idx} className="feature reveal" data-spotlight>
                <span className="feature-icon">
                  <Icon name={feat.icon} />
                </span>
                <h3 className="t-h3 mt-4">{feat.title}</h3>
                <p className="t-body mt-2 flex-1 !text-sm">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Call to Action ── */}
      <CtaSection />
    </>
  );
}
