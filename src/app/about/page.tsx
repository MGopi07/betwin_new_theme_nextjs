import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { MarqueeRibbons } from "@/components/ui/MarqueeRibbons";
import { AboutExpandableText } from "@/components/about/AboutExpandableText";
import { getRouteUrl, isExternalUrl, SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Online Casino Games Namibia | About Betwin",
  description:
    "Get to know Betwin, an online casino platform in Namibia offering casino games, slots, Aviator, bingo and more, with a convenient gaming experience.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const registerHref = getRouteUrl("register");
  const supportHref = getRouteUrl("support");

  return (
    <>
      {/* ── 1. Hero Section ── */}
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
              items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            />
            <span className="tag mt-4">
              <Icon name="sparkles" /> About Betwin
            </span>
            <h1 className="t-page mt-4">
              Play Casino Games Namibia –{" "}
              <span className="text-gold-grad text-glow">
                Get to Know Betwin
              </span>
            </h1>
            <p className="t-lead !text-base sm:!text-lg lg:!text-[1.08rem] !leading-relaxed mt-5 max-w-[34rem]">
              Betwin brings online gaming together in one convenient platform.
              Explore a variety of casino games, including slots, Aviator, bingo
              and other exciting gaming options. Our goal is to make online
              gaming simple to access, easy to explore and convenient for
              players in Namibia.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/games"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                <Icon name="gamepad-2" /> Explore Games
              </Link>
            </div>
          </div>

          <div data-reveal="right" className="reveal about-showcase">
            <span className="about-floor" aria-hidden="true" />
            <div className="about-art" data-parallax="0.06">
              <Image
                src="/images/banner/about.webp"
                width={600}
                height={600}
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 320px, 520px"
                alt="Crystal trophy with a crown, surrounded by a cricket bat, football, basketball, tennis ball, shuttlecock and dartboard"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Who We Are ── */}
      <section id="story" className="section about-stage section-deferred">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center lg:col-span-6"
          >
            <div className="relative w-full max-w-[620px] lg:max-w-none lg:scale-105 xl:scale-110 transition-transform">
              {/* Vibrant ambient back-glow behind transparent floating artwork */}
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/about/who_we_are_platform_transparent.webp"
                width={850}
                height={730}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
                alt="Betwin online gaming platform showcasing slots, Aviator, bingo and mobile casino access"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div data-reveal="right" className="reveal lg:col-span-6">
            <p className="eyebrow">Who We Are</p>
            <h2 className="t-h2 mt-4">
              Your Online Gaming Experience{" "}
              <span className="text-gold-grad">Starts with Betwin</span>
            </h2>
            <AboutExpandableText />
            <ul className="about-tiles mt-8" aria-label="What you get">
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="layout-grid" />
                </span>
                <span>
                  <span className="about-tile-title">
                    Multiple Game Categories
                  </span>
                  <span className="about-tile-text">
                    Explore slots, Aviator, bingo and other casino games.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="smartphone" />
                </span>
                <span>
                  <span className="about-tile-title">Convenient Access</span>
                  <span className="about-tile-text">
                    Access the platform through supported mobile devices and
                    desktops.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="compass" />
                </span>
                <span>
                  <span className="about-tile-title">Simple Navigation</span>
                  <span className="about-tile-text">
                    Find gaming categories and important platform information
                    easily.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="headset" />
                </span>
                <span>
                  <span className="about-tile-title">Player Support</span>
                  <span className="about-tile-text">
                    Get assistance with account-related questions and platform
                    enquiries.
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── 3. Mission & Vision ── */}
      <section id="mission" className="section section-deferred">
        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Heading, Paragraph, and Image */}
            <div
              className="reveal flex flex-col lg:col-span-5"
              data-reveal="left"
            >
              <div>
                <p className="eyebrow">Mission &amp; Vision</p>
                <h2 className="t-h2 mt-3">
                  What Drives <span className="text-gold-grad">Betwin</span>
                </h2>
                <p className="t-body mt-4 !text-[0.9375rem] sm:!text-[1.02rem] !leading-[1.65]">
                  At Betwin, we are guided by a dedication to transparency,
                  responsible gaming, and player-first innovation. We strive to
                  create a secure, enjoyable, and accessible online
                  entertainment hub for all players across Namibia.
                </p>
              </div>

              <div className="media-frame mt-8 !aspect-[16/10]">
                <Image
                  src="/images/populargames/3.webp"
                  width={520}
                  height={325}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 480px"
                  alt="Betwin Casino and Gaming Atmosphere"
                  className="w-full object-cover"
                />
                <span className="tag">
                  <Icon name="sparkles" /> Core Philosophy
                </span>
              </div>
            </div>

            {/* Right Column: Stacked Top & Bottom Mission / Vision Cards */}
            <div
              className="reveal flex flex-col gap-6 lg:col-span-7"
              data-reveal="right"
            >
              <article className="statement">
                <span className="feature-icon">
                  <Icon name="compass" />
                </span>
                <p className="feature-tag">Our Mission</p>
                <p className="mt-3">
                  To provide a convenient online gaming platform where players
                  can explore different games, access useful information and
                  enjoy a straightforward gaming experience.
                </p>
              </article>

              <article className="statement">
                <span className="feature-icon">
                  <Icon name="crown" />
                </span>
                <p className="feature-tag">Our Vision</p>
                <p className="mt-3">
                  To become a recognised Casino Platform Namibia players can
                  turn to for accessible gaming options, clear information and a
                  player-focused experience.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Core Values ── */}
      <section
        id="values"
        className="section bg-band has-watermark section-deferred"
      >
        <span
          className="section-watermark wm-bottom-left"
          data-drift="0.12"
          aria-hidden="true"
        >
          BETWIN
        </span>
        <div className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <div className="section-head reveal">
              <p className="eyebrow">Core Values</p>
              <h2 className="t-h2">
                The Values Behind{" "}
                <span className="text-gold-grad">Every Game</span>
              </h2>
            </div>
            <p className="t-lead reveal lg:pb-1">
              Our approach is guided by principles that help create a better and
              more transparent gaming experience.
            </p>
          </div>

          <div className="feature-grid mt-12">
            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">
                01
              </span>
              <span className="feature-icon">
                <Icon name="users" />
              </span>
              <span className="feature-tag">Player Focus</span>
              <h3 className="t-h3 mt-3">Player Focus</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                We put the player experience first by making our platform easy
                to navigate and gaming information accessible.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">
                02
              </span>
              <span className="feature-icon">
                <Icon name="badge-check" />
              </span>
              <span className="feature-tag">Transparency</span>
              <h3 className="t-h3 mt-3">Transparency</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                We believe players should have access to clear game information,
                rules, terms and platform details before participating.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">
                03
              </span>
              <span className="feature-icon">
                <Icon name="zap" />
              </span>
              <span className="feature-tag">Convenience</span>
              <h3 className="t-h3 mt-3">Convenience</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                We aim to make it simple to explore Casino Games Namibia through
                an accessible platform and organised gaming categories.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">
                04
              </span>
              <span className="feature-icon">
                <Icon name="hand-heart" />
              </span>
              <span className="feature-tag">Responsible Gaming</span>
              <h3 className="t-h3 mt-3">Responsible Gaming</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                We encourage players to set personal limits, understand the
                risks of online gaming and treat gaming as entertainment rather
                than a way to earn money.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ── 5. Why Players Choose Betwin ── */}
      <section id="highlights" className="section section-deferred">
        <div className="wrap">
          <div className="section-head reveal mx-auto text-center">
            <p className="eyebrow">Why Players Choose Us</p>
            <h2 className="t-h2">
              Everything You Need in{" "}
              <span className="text-gold-grad">One Place</span>
            </h2>
            <p className="t-lead mt-4 mx-auto max-w-[38rem]">
              Betwin brings different online gaming options together, so players
              can explore their preferred categories without navigating multiple
              platforms.
            </p>
          </div>
          <ul
            className="about-tiles about-tiles-6 mt-12 reveal"
            aria-label="Why players choose Betwin"
          >
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="gamepad-2" />
              </span>
              <span>
                <span className="about-tile-title">
                  Different Gaming Options
                </span>
                <span className="about-tile-text">
                  Explore a range of online casino games, slots, Aviator, bingo
                  and other available categories.
                </span>
              </span>
            </li>
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="smartphone" />
              </span>
              <span>
                <span className="about-tile-title">Easy Platform Access</span>
                <span className="about-tile-text">
                  Navigate the platform through supported mobile devices and
                  desktop screens.
                </span>
              </span>
            </li>
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="key-round" />
              </span>
              <span>
                <span className="about-tile-title">
                  Convenient Account Experience
                </span>
                <span className="about-tile-text">
                  Access account-related features and available platform
                  services through one place.
                </span>
              </span>
            </li>
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="headset" />
              </span>
              <span>
                <span className="about-tile-title">24/7 Support</span>
                <span className="about-tile-text">
                  Our support team is available around the clock to assist with
                  account enquiries and platform-related questions.
                </span>
              </span>
            </li>
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="zap" />
              </span>
              <span>
                <span className="about-tile-title">Fast Withdrawals</span>
                <span className="about-tile-text">
                  Access your winnings easily with convenient payment options
                  designed for players in Namibia.
                </span>
              </span>
            </li>
            <li className="about-tile">
              <span className="icon-badge">
                <Icon name="shield-check" />
              </span>
              <span>
                <span className="about-tile-title">Secure &amp; Fair Play</span>
                <span className="about-tile-text">
                  We prioritise account safety and encourage fair and
                  responsible gaming.
                </span>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ── 6. Gaming Categories ── */}
      <section
        id="categories"
        className="section bg-band has-watermark section-deferred"
      >
        <span
          className="section-watermark wm-top-right"
          data-drift="-0.1"
          aria-hidden="true"
        >
          BETWIN
        </span>
        <div className="wrap">
          <div className="section-head reveal mx-auto text-center">
            <p className="eyebrow">Explore Our Games</p>
            <h2 className="t-h2">
              Discover Different{" "}
              <span className="text-gold-grad">Casino Games on Betwin</span>
            </h2>
            <p className="t-lead mt-4 mx-auto max-w-[40rem]">
              Looking for different Online Casino Games Namibia has to offer?
              Betwin brings together multiple gaming categories, giving players
              different options to explore based on their interests.
            </p>
          </div>

          <div className="feature-grid mt-12">
            <article className="feature reveal" data-spotlight>
              <span className="feature-icon">
                <Icon name="cherry" />
              </span>
              <span className="feature-tag">Category</span>
              <h3 className="t-h3 mt-3">Slots</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Explore different slot games featuring various themes, designs
                and gameplay formats.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-icon">
                <Icon name="play" />
              </span>
              <span className="feature-tag">Category</span>
              <h3 className="t-h3 mt-3">Aviator</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Discover the Aviator crash game, where a multiplier increases
                during each round and players choose when to cash out.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-icon">
                <Icon name="circle-dot" />
              </span>
              <span className="feature-tag">Category</span>
              <h3 className="t-h3 mt-3">Bingo</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Explore online bingo games and their number-based gameplay
                format.
              </p>
            </article>
            <article className="feature reveal" data-spotlight>
              <span className="feature-icon">
                <Icon name="diamond" />
              </span>
              <span className="feature-tag">Category</span>
              <h3 className="t-h3 mt-3">Other Casino Games</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Find additional casino gaming options available on the Betwin
                platform.
              </p>
            </article>
          </div>

          <div className="mt-10 flex justify-center reveal">
            <Link href="/games" className="btn btn-primary btn-lg">
              <Icon name="gamepad-2" /> Explore All Games
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. Responsible Gaming ── */}
      <section id="responsible" className="section section-deferred">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <p className="eyebrow">Play Responsibly</p>
              <h2 className="t-h2 mt-4">
                Enjoy Gaming with the{" "}
                <span className="text-gold-grad">Right Balance</span>
              </h2>
              <div className="t-lead mt-6 space-y-4">
                <p>
                  At Betwin, we believe online gaming in Namibia should remain
                  an enjoyable form of entertainment. Players should understand
                  the rules of each game, know the risks involved, and make
                  informed decisions before participating.
                </p>
                <p>
                  Set a budget, take regular breaks, and avoid chasing losses.
                  Never play with money you cannot afford to lose.
                </p>
                <p>
                  For more information, review our game rules, terms and
                  responsible gaming guidelines before playing.
                </p>
              </div>
            </div>
            <div className="reveal">
              <ul className="about-tiles" aria-label="Responsible gaming tips">
                <li className="about-tile">
                  <span className="icon-badge">
                    <Icon name="shield-check" />
                  </span>
                  <span>
                    <span className="about-tile-title">Set a Budget</span>
                    <span className="about-tile-text">
                      Decide how much you can afford before you start playing.
                    </span>
                  </span>
                </li>
                <li className="about-tile">
                  <span className="icon-badge">
                    <Icon name="pause" />
                  </span>
                  <span>
                    <span className="about-tile-title">Take Breaks</span>
                    <span className="about-tile-text">
                      Step away regularly and keep gaming enjoyable.
                    </span>
                  </span>
                </li>
                <li className="about-tile">
                  <span className="icon-badge">
                    <Icon name="hand-heart" />
                  </span>
                  <span>
                    <span className="about-tile-title">Know the Risks</span>
                    <span className="about-tile-text">
                      Understand that online gaming involves financial risk.
                    </span>
                  </span>
                </li>
                <li className="about-tile">
                  <span className="icon-badge">
                    <Icon name="circle-help" />
                  </span>
                  <span>
                    <span className="about-tile-title">Get Help</span>
                    <span className="about-tile-text">
                      Reach out if gaming is no longer fun or entertainment.
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MarqueeRibbons />

      {/* ── 8. Call to Action ── */}
      <section id="join" className="section section-deferred">
        <div className="wrap">
          <div data-reveal="zoom" className="cta-panel reveal">
            <span className="cta-glow" aria-hidden="true" />
            <div className="relative z-[1] mx-auto flex max-w-2xl flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10 md:py-12">
              <span className="tag">
                <Icon name="sparkles" /> Your Gaming Journey Starts Here
              </span>
              <h2 className="t-h2 mt-4 sm:mt-5">
                Ready to Explore?{" "}
                <span className="text-gold-grad text-glow">
                  Join Betwin Today
                </span>
              </h2>
              <p className="t-lead mx-auto mt-3 max-w-xl sm:mt-4">
                Explore different gaming categories, discover the available
                games, and experience the convenience of having multiple gaming
                options in one place.
              </p>
              <p className="t-lead mx-auto mt-2 max-w-xl">
                Create your account and get started with Betwin.
              </p>
              <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:gap-4">
                <a
                  href={registerHref}
                  target={isExternalUrl(registerHref) ? "_blank" : undefined}
                  rel={isExternalUrl(registerHref) ? "noopener" : undefined}
                  className="btn btn-primary btn-lg btn-shine w-full sm:w-auto"
                >
                  Register Now{" "}
                  <Icon name="arrow-right" className="icon-arrow" />
                </a>
                <a
                  href={supportHref}
                  target={isExternalUrl(supportHref) ? "_blank" : undefined}
                  rel={isExternalUrl(supportHref) ? "noopener" : undefined}
                  className="btn btn-ghost btn-lg w-full sm:w-auto"
                >
                  <Icon name="headset" /> Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
