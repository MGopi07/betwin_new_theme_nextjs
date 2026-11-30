import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TrustStats } from "@/components/ui/TrustStats";
import { MarqueeRibbons } from "@/components/ui/MarqueeRibbons";
import { HeroSlider } from "@/components/home/HeroSlider";
import { GamesCarousel } from "@/components/home/GamesCarousel";
import { ReviewsCarousel } from "@/components/home/ReviewsCarousel";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { CtaSection } from "@/components/sections/CtaSection";
import { FAQS } from "@/data/faqs";
import { getRouteUrl, isExternalUrl } from "@/data/site";

export default function HomePage() {
  const registerHref = getRouteUrl("register");
  const playHref = getRouteUrl("play");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Slider */}
      <section id="home" className="hero" aria-label="Featured">
        <div className="hero-lighting" aria-hidden="true">
          <span className="hero-beam right-0 top-[16%] w-[55%]" />
          <span className="hero-beam right-0 top-[28%] w-[38%] opacity-60" />
        </div>

        <div className="wrap pb-8 pt-4 sm:pt-6 md:pt-8 lg:pb-10 lg:pt-8">
          <HeroSlider />
        </div>

        <div className="wrap pb-16 md:pb-20">
          <TrustStats id="stats" />
        </div>
      </section>

      {/* Running Marquee */}
      <MarqueeRibbons />

      {/* About / Welcome */}
      <section id="about-section" className="section about-stage section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow">About BETWIN</p>
            <h2 className="t-h2 mt-4">
              Your Destination for{" "}
              <span className="text-gold-grad text-glow">
                Online Casino Games in Namibia
              </span>
            </h2>
            <p className="t-lead mt-6 max-w-[36rem]">
              Betwin is an online casino gaming platform in Namibia, bringing
              together a variety of gaming experiences in one place. From the
              popular Aviator game to slot games, Lucky 6, bingo, dice, roulette
              and blackjack, Betwin offers access to different game categories
              for players to explore. Discover the available games and find your
              preferred gaming experience with Betwin.
            </p>

            <ul
              className="about-tiles about-tiles-6 mt-8"
              aria-label="Game categories"
            >
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="layout-grid" />
                </span>
                <span>
                  <span className="about-tile-title">
                    Multiple Game Categories
                  </span>
                  <span className="about-tile-text">
                    Explore Aviator, slots, bingo and other casino games.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="play" />
                </span>
                <span>
                  <span className="about-tile-title">Popular Aviator Game</span>
                  <span className="about-tile-text">
                    Discover the Aviator gaming experience in Namibia.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="diamond" />
                </span>
                <span>
                  <span className="about-tile-title">Classic Casino Games</span>
                  <span className="about-tile-text">
                    Explore roulette, blackjack and dice games.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="star" />
                </span>
                <span>
                  <span className="about-tile-title">Lucky 6 &amp; More</span>
                  <span className="about-tile-text">
                    Find Lucky 6 and other available gaming options.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="gamepad-2" />
                </span>
                <span>
                  <span className="about-tile-title">Games in One Place</span>
                  <span className="about-tile-text">
                    Explore different game categories on one platform.
                  </span>
                </span>
              </li>
              <li className="about-tile">
                <span className="icon-badge">
                  <Icon name="sparkles" />
                </span>
                <span>
                  <span className="about-tile-title">Explore More Games</span>
                  <span className="about-tile-text">
                    Discover additional games available on Betwin.
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/games" className="btn btn-primary btn-lg w-full sm:w-auto">
                <Icon name="gamepad-2" /> Explore All Games
              </Link>
              <a
                href={registerHref}
                target={isExternalUrl(registerHref) ? "_blank" : undefined}
                rel={isExternalUrl(registerHref) ? "noopener" : undefined}
                className="btn btn-secondary btn-lg w-full sm:w-auto"
              >
                Register Now <Icon name="arrow-right" className="icon-arrow" />
              </a>
            </div>
          </div>

          <div data-reveal="right" className="reveal about-showcase">
            <span className="about-floor" aria-hidden="true" />
            <div className="about-art" data-parallax="0.06">
              <Image
                src="/images/banner/about.webp"
                width={600}
                height={600}
                loading="lazy"
                sizes="(max-width: 768px) 320px, 520px"
                alt="Crystal trophy with a crown, surrounded by a cricket bat, football, basketball, tennis ball, shuttlecock and dartboard"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section id="why" className="section has-watermark section-deferred">
        <span
          className="section-watermark wm-top-right"
          data-drift="-0.12"
          aria-hidden="true"
        >
          BETWIN
        </span>
        <div className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <div className="section-head reveal">
              <p className="eyebrow">Why Choose Betwin?</p>
              <h2 className="t-h2">
                Why players choose <span className="text-gold-grad">BETWIN</span>
              </h2>
            </div>
            <p className="t-lead reveal lg:pb-1">
              Enjoy a convenient online gaming experience with Betwin. From
              account security and payment flexibility to promotional offers and
              customer assistance, Betwin brings together useful features for a
              smooth gaming experience.
            </p>
          </div>

          <div className="feature-grid mt-12">
            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">01</span>
              <span className="feature-icon">
                <Icon name="shield-check" />
              </span>
              <span className="feature-tag">VERIFIED ACCOUNTS</span>
              <h3 className="t-h3 mt-3">Secure &amp; Fair Play</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Account verification, transparent game rules and responsible
                gaming information help create a safer and more informed gaming
                environment.
              </p>
              <a href="#payments" className="feature-link">
                Learn more<span className="sr-only"> about security</span>
                <span className="feature-arrow">
                  <Icon name="arrow-right" />
                </span>
              </a>
            </article>

            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">02</span>
              <span className="feature-icon">
                <Icon name="wallet" />
              </span>
              <span className="feature-tag">PAYMENT OPTIONS</span>
              <h3 className="t-h3 mt-3">Convenient Payment Methods</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Betwin supports convenient account transactions through available
                deposit and withdrawal methods, making payment management
                straightforward.
              </p>
              <a href="#payments" className="feature-link">
                Learn more<span className="sr-only"> about payment methods</span>
                <span className="feature-arrow">
                  <Icon name="arrow-right" />
                </span>
              </a>
            </article>

            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">03</span>
              <span className="feature-icon">
                <Icon name="gift" />
              </span>
              <span className="feature-tag">WELCOME BONUS</span>
              <h3 className="t-h3 mt-3">Bonuses &amp; Promotions</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Get access to available welcome bonuses, special promotions and
                regular offers on Betwin. Terms and conditions apply to every
                promotion.
              </p>
              <a href="#promotions" className="feature-link">
                Learn more<span className="sr-only"> about promotions</span>
                <span className="feature-arrow">
                  <Icon name="arrow-right" />
                </span>
              </a>
            </article>

            <article className="feature reveal" data-spotlight>
              <span className="feature-num" aria-hidden="true">04</span>
              <span className="feature-icon">
                <Icon name="headset" />
              </span>
              <span className="feature-tag">ALWAYS ON</span>
              <h3 className="t-h3 mt-3">24/7 Customer Support</h3>
              <p className="t-body mt-2 flex-1 !text-sm">
                Have questions about your account, payments or games? The Betwin
                support team is available to assist with your queries.
              </p>
              <a href="#faq-support" className="feature-link">
                Learn more<span className="sr-only"> about customer support</span>
                <span className="feature-arrow">
                  <Icon name="arrow-right" />
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Popular Games */}
      <section id="games" className="section bg-band section-deferred">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="section-head reveal">
              <p className="eyebrow">AVIATOR GAME NAMIBIA</p>
              <h2 className="t-h2">
                Best{" "}
                <span className="text-gold-grad">Aviator Game Site Namibia</span>
              </h2>
              <p className="t-lead">
                For players searching for the Best Aviator Game Site Namibia,
                Betwin provides an effortless way to enjoy crash gaming
                alongside classic casino options.
              </p>
              <h3 className="t-h3 mt-6">Explore Our Most Popular Games</h3>
              <p className="t-body mt-2">
                From thrilling crash games to classic casino favourites, Betwin
                brings together a wide range of online gaming options in
                Namibia. Find Aviator, slot games, Lucky 6, bingo, dice,
                roulette, blackjack and more, all in one place.
              </p>
            </div>
            <Link
              href="/games"
              className="btn btn-secondary shrink-0 self-start md:self-auto"
            >
              <Icon name="layout-grid" /> View All Games
            </Link>
          </div>
          <GamesCarousel />
        </div>
      </section>

      {/* Promotions & Live Casino */}
      <section id="promotions" className="section section-deferred">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="section-head reveal">
              <p className="eyebrow">Promotions &amp; stories</p>
              <h2 className="t-h2">
                More reasons to <span className="text-gold-grad">play</span>
              </h2>
              <p className="t-lead">
                Offers, live tables and quick guides – everything new on BETWIN.
              </p>
            </div>
            <Link
              href="/updates"
              className="btn btn-secondary shrink-0 self-start md:self-auto"
            >
              <Icon name="pen-line" /> View All Stories
            </Link>
          </div>

          <div className="post-grid mt-10 md:mt-12">
            <article className="post post-banner reveal">
              <div className="post-media post-media-gift" aria-hidden="true">
                <Image
                  src="/images/banner/bonus-gift.webp"
                  alt="Welcome Bonus"
                  width={720}
                  height={520}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="post-img"
                />
                <span className="tag post-badge">
                  <Icon name="sparkles" /> Top Offer
                </span>
              </div>
              <div className="post-body">
                <div className="post-meta">
                  <span className="post-cat">
                    <Icon name="gift" /> Offer
                  </span>
                  <span>For new players</span>
                  <span className="post-dot" aria-hidden="true" />
                  <span>2 min read</span>
                </div>
                <h3 className="post-title">
                  Your <span className="text-gold-grad">Welcome Bonus</span> is
                  waiting
                </h3>
                <p className="post-excerpt max-w-xl">
                  Start your BETWIN journey with a welcome bonus for new
                  players. Eligibility and bonus terms apply.
                </p>
                <ol
                  className="promo-steps mt-5"
                  aria-label="How to claim your welcome bonus"
                >
                  <li>
                    <span className="step-num">1</span> Sign up
                  </li>
                  <li>
                    <span className="step-num">2</span> Make a deposit
                  </li>
                  <li>
                    <span className="step-num">3</span> Get your bonus
                  </li>
                </ol>
                <div className="post-foot">
                  <a
                    href={registerHref}
                    target={isExternalUrl(registerHref) ? "_blank" : undefined}
                    rel={isExternalUrl(registerHref) ? "noopener" : undefined}
                    className="btn btn-primary"
                  >
                    Claim Bonus <Icon name="arrow-right" className="icon-arrow" />
                  </a>
                  <Link href="/updates/welcome-bonus-explained" className="text-link text-sm">
                    Bonus terms apply
                  </Link>
                </div>
              </div>
            </article>

            <article id="live-casino" className="post reveal">
              <div className="post-media" aria-hidden="true">
                <Image
                  src="/images/footer-casino-left.webp"
                  alt=""
                  width={720}
                  height={480}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="post-img"
                />
                <span className="tag post-badge">
                  <span className="live-dot" /> Live now
                </span>
              </div>
              <div className="post-body">
                <div className="post-meta">
                  <span className="post-cat">
                    <Icon name="tv" /> Live casino
                  </span>
                  <span className="post-dot" aria-hidden="true" />
                  <span>3 min read</span>
                </div>
                <h3 className="post-title">
                  Real dealers, <span className="text-gold-grad">real time</span>
                </h3>
                <p className="post-excerpt">
                  Live tables streamed straight to your screen – the feel of a
                  real casino, wherever you are.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Live table games">
                  <li className="tag">
                    <Icon name="spade" /> Blackjack
                  </li>
                  <li className="tag">
                    <Icon name="circle-dot" /> Roulette
                  </li>
                  <li className="tag">
                    <Icon name="diamond" /> Baccarat
                  </li>
                </ul>
                <div className="post-foot">
                  <a
                    href={playHref}
                    target={isExternalUrl(playHref) ? "_blank" : undefined}
                    rel={isExternalUrl(playHref) ? "noopener" : undefined}
                    className="btn btn-primary btn-sm"
                  >
                    Play Now <Icon name="arrow-right" className="icon-arrow" />
                  </a>
                  <Link href="/games#live-games" className="link-arrow">
                    Live games <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </article>

            <article className="post reveal">
              <div className="post-media" aria-hidden="true">
                <Image
                  src="/images/banner/upi-payment.webp"
                  alt="Deposits and Withdrawals"
                  width={720}
                  height={480}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="post-img"
                />
                <span className="tag post-badge">
                  <Icon name="shield-check" /> Instant &amp; Safe
                </span>
              </div>
              <div className="post-body">
                <div className="post-meta">
                  <span className="post-cat">
                    <Icon name="wallet" /> Guide
                  </span>
                  <span className="post-dot" aria-hidden="true" />
                  <span>2 min read</span>
                </div>
                <h3 className="post-title">
                  How <span className="text-gold-grad">payments &amp; payouts</span>{" "}
                  work on BETWIN
                </h3>
                <p className="post-excerpt">
                  Choose from the supported payment methods on Betwin, review
                  limits and verification steps, and track every transaction.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Payment highlights">
                  <li className="tag">
                    <Icon name="check" /> Supported deposits
                  </li>
                  <li className="tag">
                    <Icon name="check" /> Fast withdrawals
                  </li>
                </ul>
                <div className="post-foot">
                  <a
                    href="#payments"
                    className="btn btn-primary btn-sm"
                  >
                    Payment Details <Icon name="arrow-right" className="icon-arrow" />
                  </a>
                  <a href="#faq-payments" className="link-arrow">
                    Payment FAQs <Icon name="arrow-right" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Financial Transactions */}
      <section
        id="payments"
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
          <div className="section-head reveal max-w-3xl">
            <p className="eyebrow">FINANCIAL TRANSACTIONS</p>
            <h2 className="t-h2 mt-4">
              BETWIN DEPOSITS,{" "}
              <span className="text-gold-grad">PAYMENTS &amp; WITHDRAWALS</span>
            </h2>
            <p className="t-lead mt-4">
              Understand how deposits and withdrawals work on Betwin. Check
              available payment methods, transaction requirements, and account
              conditions before making payments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <article data-reveal="left" className="reveal glass relative overflow-hidden p-6 sm:p-8">
              <div
                className="pointer-events-none absolute right-4 top-1/2 hidden w-40 -translate-y-1/2 select-none sm:block md:w-48"
                aria-hidden="true"
              >
                <Image
                  src="/images/banner/deposit-art.webp"
                  alt=""
                  width={320}
                  height={320}
                  loading="lazy"
                  className="h-auto w-full opacity-95 drop-shadow-[0_14px_28px_rgba(228,6,59,0.28)]"
                />
              </div>
              <div className="relative z-[1]">
                <p className="eyebrow">DEPOSITS &amp; PAYMENT OPTIONS</p>
                <h3 className="t-h3-lg mt-3">Add Funds to Your Account</h3>
                <p className="t-body mt-3 sm:max-w-[72%]">
                  Choose from the supported payment methods available on Betwin
                  and review the deposit requirements before adding funds.
                </p>
                <p className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-snow">
                  Important details:
                </p>
                <ul className="check-list mt-3 sm:max-w-[70%]">
                  <li>
                    <Icon name="circle-check" /> Available deposit methods.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Minimum and maximum deposit limits.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Payment requirements.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Transaction processing times.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Applicable fees, if any.
                  </li>
                </ul>
                <p className="t-small mt-6 border-t border-line pt-4">
                  <strong className="text-snow">Note:</strong> Always confirm your
                  deposit is successful before using your account balance.
                </p>
              </div>
            </article>

            <article data-reveal="right" className="reveal glass relative overflow-hidden p-6 sm:p-8">
              <div
                className="pointer-events-none absolute right-4 top-1/2 hidden w-40 -translate-y-1/2 select-none sm:block md:w-48"
                aria-hidden="true"
              >
                <Image
                  src="/images/banner/withdrawal-art.webp"
                  alt=""
                  width={320}
                  height={320}
                  loading="lazy"
                  className="h-auto w-full opacity-95 drop-shadow-[0_14px_28px_rgba(228,6,59,0.28)]"
                />
              </div>
              <div className="relative z-[1]">
                <p className="eyebrow">WITHDRAWALS &amp; PAYOUTS</p>
                <h3 className="t-h3-lg mt-3">Receive Your Account Payments</h3>
                <p className="t-body mt-3 sm:max-w-[72%]">
                  Submit a withdrawal request through the platform and follow the
                  required steps to complete the process.
                </p>
                <p className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-snow">
                  Things to check:
                </p>
                <ul className="check-list mt-3 sm:max-w-[70%]">
                  <li>
                    <Icon name="circle-check" /> Withdrawal limits.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Account verification.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Supported payment methods.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Processing times.
                  </li>
                  <li>
                    <Icon name="circle-check" /> Withdrawal conditions.
                  </li>
                </ul>
                <p className="t-small mt-6 border-t border-line pt-4">
                  <strong className="text-snow">Note:</strong> Processing times
                  may vary depending on verification and payment methods. Check
                  Betwin for the latest information.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-14 grid items-center gap-10 border-t border-line pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div data-reveal="left" className="reveal">
              <p className="eyebrow">Payments &amp; security</p>
              <h3 className="t-h2 mt-4">
                Simple payments,{" "}
                <span className="text-gold-grad">account safety first</span>
              </h3>
              <p className="t-lead mt-5 max-w-[36rem]">
                Deposit and withdraw with supported payment methods, and keep
                your account protected with a few simple habits.
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="icon-badge h-11 w-11">
                    <Icon name="badge-check" />
                  </span>
                  <div>
                    <h4 className="font-display font-semibold">
                      Account verification
                    </h4>
                    <p className="t-body mt-1">
                      We may ask you to verify your identity (KYC) to protect
                      your account and your withdrawals.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="icon-badge h-11 w-11">
                    <Icon name="key-round" />
                  </span>
                  <div>
                    <h4 className="font-display font-semibold">
                      Keep your login private
                    </h4>
                    <p className="t-body mt-1">
                      Never share your password, OTP or PIN with anyone – not
                      even someone who says they&apos;re from support.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="icon-badge h-11 w-11">
                    <Icon name="hand-heart" />
                  </span>
                  <div>
                    <h4 className="font-display font-semibold">
                      Play responsibly
                    </h4>
                    <p className="t-body mt-1">
                      Set a budget and take regular breaks. If gaming stops
                      being fun, our support team can help.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-x-6">
                <a href="#faq-payments" className="link-arrow">
                  Payment FAQs <Icon name="arrow-right" />
                </a>
                <a href="#faq-withdrawal" className="link-arrow">
                  Withdrawal status <Icon name="arrow-right" />
                </a>
                <Link href="/updates/account-safety-tips" className="link-arrow">
                  Safety tips <Icon name="arrow-right" />
                </Link>
              </div>
            </div>

            <div data-reveal="right" className="reveal glass p-6 sm:p-8">
              <p className="eyebrow">Supported payment methods</p>
              <ul className="mt-5 grid gap-3">
                <li className="method-tile">
                  <span className="icon-badge">
                    <Icon name="wallet" />
                  </span>
                  <div className="flex-1">
                    <p className="font-display text-lg font-bold text-gold-grad">
                      Available Payment Methods
                    </p>
                    <p className="t-small mt-0.5">Deposits &amp; withdrawals</p>
                  </div>
                  <span className="tag !text-xs">
                    <Icon name="check" /> Supported
                  </span>
                </li>
              </ul>

              <h4 className="mt-8 font-display text-lg font-semibold">
                How payments work
              </h4>
              <ol className="mt-4 space-y-4">
                <li className="flex gap-3">
                  <span className="step-num">1</span>
                  <div>
                    <p className="font-medium">Choose a payment method</p>
                    <p className="t-small">
                      Pick an available method when you deposit or withdraw.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="step-num">2</span>
                  <div>
                    <p className="font-medium">Check the details</p>
                    <p className="t-small">
                      Confirm the amount and your account details before you
                      continue.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="step-num">3</span>
                  <div>
                    <p className="font-medium">Need help?</p>
                    <p className="t-small">
                      Our support team can check the status of any payment for
                      you.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* How to Play */}
      <section id="benefits" className="section section-deferred">
        <div className="wrap">
          <div className="section-head reveal mx-auto text-center">
            <p className="eyebrow">How to Play</p>
            <h2 className="t-h2">
              Register &amp; Start{" "}
              <span className="text-gold-grad">Playing with Betwin</span>
            </h2>
            <p className="t-lead">
              Getting started with Betwin is simple. Follow these easy steps to
              access your account, find your favourite games, and enjoy the
              gaming experience.
            </p>
          </div>

          <div
            data-reveal="zoom"
            className="reveal glass relative mt-12 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
              aria-hidden="true"
            />
            <ol className="journey">
              <li className="journey-step">
                <span className="journey-icon">
                  <Icon name="compass" />
                </span>
                <div className="journey-step-content">
                  <p className="journey-index">01</p>
                  <h3 className="t-h3 mt-1.5">Visit Betwin</h3>
                  <p className="t-body mt-2">
                    Visit{" "}
                    <a
                      href="https://play.betwin.co.na"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="journey-link"
                    >
                      play.betwin.co.na
                    </a>{" "}
                    through your browser to access our online gaming platform.
                  </p>
                </div>
              </li>
              <li className="journey-step">
                <span className="journey-icon">
                  <Icon name="log-in" />
                </span>
                <div className="journey-step-content">
                  <p className="journey-index">02</p>
                  <h3 className="t-h3 mt-1.5">Login or Sign Up</h3>
                  <p className="t-body mt-2">
                    Already have an account?{" "}
                    <a
                      href="https://play.betwin.co.na/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="journey-link"
                    >
                      Log in
                    </a>{" "}
                    with your existing credentials. New to Betwin?{" "}
                    <a
                      href="https://play.betwin.co.na/register"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="journey-link"
                    >
                      Sign up
                    </a>{" "}
                    to register and create your account.
                  </p>
                </div>
              </li>
              <li className="journey-step">
                <span className="journey-icon">
                  <Icon name="key-round" />
                </span>
                <div className="journey-step-content">
                  <p className="journey-index">03</p>
                  <h3 className="t-h3 mt-1.5">Create Your Login</h3>
                  <p className="t-body mt-2">
                    Choose a username and create a strong password to secure
                    your Betwin account and make future logins easy.
                  </p>
                </div>
              </li>
              <li className="journey-step">
                <span className="journey-icon">
                  <Icon name="shield-check" />
                </span>
                <div className="journey-step-content">
                  <p className="journey-index">04</p>
                  <h3 className="t-h3 mt-1.5">Complete OTP Verification</h3>
                  <p className="t-body mt-2">
                    Enter the OTP sent to your registered contact details to
                    verify your account and complete the registration process.
                  </p>
                </div>
              </li>
              <li className="journey-step">
                <span className="journey-icon">
                  <Icon name="gamepad-2" />
                </span>
                <div className="journey-step-content">
                  <p className="journey-index">05</p>
                  <h3 className="t-h3 mt-1.5">Access Your Game Lobby</h3>
                  <p className="t-body mt-2">
                    Log in to your Betwin account and access a variety of games,
                    including Aviator, Slots, Crash, Lucky 6, Bingo, and other
                    available casino games.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Player Reviews */}
      <section
        id="reviews"
        className="section bg-royal has-watermark section-deferred"
      >
        <span
          className="section-watermark wm-top-right"
          data-drift="-0.1"
          aria-hidden="true"
        >
          BETWIN
        </span>
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Player reviews</p>
            <h2 className="t-h2">
              What our <span className="text-gold-grad">players</span> say
            </h2>
          </div>

          <div id="reviewsList" className="mt-12">
            <ReviewsCarousel />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section bg-deep section-deferred">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div
            data-reveal="left"
            className="reveal lg:sticky lg:top-28 lg:self-start"
          >
            <p className="eyebrow">FAQ</p>
            <h2 className="t-h2 mt-4">
              Frequently asked <span className="text-gold-grad">questions</span>
            </h2>
            <p className="t-lead mt-5">
              Quick answers about accounts, payments, bonuses and support.
            </p>
            <div className="card mt-8 flex items-start gap-4 p-5">
              <span className="icon-badge">
                <Icon name="headset" />
              </span>
              <div>
                <h3 className="font-display font-semibold">
                  Still have a question?
                </h3>
                <p className="t-small mt-1">
                  Our support team is available 24/7.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm mt-4">
                  Contact Support{" "}
                  <Icon name="arrow-right" className="icon-arrow" />
                </Link>
              </div>
            </div>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* Call to Action */}
      <CtaSection />
    </>
  );
}
