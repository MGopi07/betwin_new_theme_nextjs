import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { SlotCategoriesSlider } from "@/components/slots/SlotCategoriesSlider";
import { getRouteUrl } from "@/data/site";
import { slotCategories, whyChooseCards, howToSteps } from "@/data/slots";

export function SlotsOverviewSections() {
  return (
    <>
      {/* ── 1. Hero Section ── */}
      <section className="page-hero">
        <div className="hero-lighting" />

        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="tag mt-4">
                <Icon name="cherry" /> # Casino Entertainment
              </span>
              <h1 className="t-page mt-4">
                Play Slots Online in{" "}
                <span className="text-gold-grad text-glow">Namibia</span>
              </h1>
              <p className="t-lead mt-5 max-w-xl text-white/90">
                Betwin offers a convenient way to Play Slots Online in Namibia
                with a selection of casino slot games available on desktop and
                compatible mobile devices. Explore different themes, game
                formats, features, and stake options, then choose a slot that
                matches your preferred playing style. Eligible players can
                access real-money slot games through their Betwin account,
                subject to account verification, platform terms, and applicable
                requirements.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={getRouteUrl("register")}
                  className="btn btn-primary shadow-glow-sm"
                >
                  <Icon name="arrow-right" /> Explore Slot Games
                </Link>
                <Link
                  href="https://play.betwin.co.na/"
                  className="btn btn-secondary"
                >
                  <Icon name="layout-grid" /> Play Slots Online
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="about-showcase relative flex items-center justify-center">
                <div className="about-floor opacity-80" />
                <div className="relative w-full max-w-[560px] aspect-[16/11] flex items-center justify-center">
                  <Image
                    src="/images/slot-new/1.png"
                    alt="Slot Games Namibia 3D Slot Machine and Player"
                    width={600}
                    height={412}
                    priority
                    className="hero-cutout object-contain drop-shadow-[0_20px_45px_rgba(228,6,59,0.4)] transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Online Casino Slots Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[620px]">
              {/* Multi-layered ambient lighting behind the floating slot artwork */}
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Floating Top Badge */}
              <div className="absolute -top-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-gold/40 bg-royal/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="crown" /> 96.5% Avg RTP
              </div>

              {/* Unclipped High-End Floating Artwork */}
              <Image
                src="/images/slot-new/8.png"
                width={730}
                height={505}
                loading="lazy"
                sizes="(max-width: 568px) 100vw, (max-width: 1024px) 50vw, 520px"
                alt="Online casino slots Namibia selection with golden crown and 777 reels"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Certified RNG Slots
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># CASINO SELECTION</p>
            <h2 className="t-h2 mt-2">
              Online Casino Slots{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-body mt-4">
              Explore Online Casino Slots Namibia through Betwin and choose from
              different slot formats in one online gaming environment.
            </p>
            <p className="t-body mt-3">
              Online slots are digital versions of classic casino machines.
              Instead of pulling a physical lever, you spin virtual reels
              displayed on your screen. Each game includes distinct themes, reel
              layouts, paylines, and bonus features designed to provide varied
              entertainment.
            </p>

            {/* Feature Cards Grid */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="cherry" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Classic &amp; Video
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Diverse reel layouts &amp; dynamic bonus rounds
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="smartphone" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Mobile Ready
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Zero download instant play on any device
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="shield-check" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Fair &amp; Secure
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Certified RNG mechanics &amp; encrypted payouts
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary btn-md"
              >
                <Icon name="gamepad-2" /> Play Slots Now
              </Link>
              <a href="#categories" className="btn btn-secondary btn-md">
                Explore Categories <Icon name="arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Slot Categories Available on Betwin (Slider) ── */}
      <section id="categories" className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Game Categories</p>
            <h2 className="t-h2 mt-4">
              Slot Games Available on{" "}
              <span className="text-gold-grad">Betwin</span>
            </h2>
            <p className="t-lead mt-4">
              Browse the distinct formats and styles available across our slots
              lobby.
            </p>
          </div>

          <SlotCategoriesSlider categories={slotCategories} />
        </div>
      </section>

      {/* ── 4. Real Money Slot Games in Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[620px]">
              {/* Multi-layered ambient lighting behind the floating artwork */}
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Floating Top Badge */}
              <div className="absolute -top-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-gold/40 bg-royal/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="wallet" /> Instant Deposits &amp; Cashouts
              </div>

              {/* Unclipped High-End Floating Artwork */}
              <Image
                src="/images/slot-new/3.png"
                width={730}
                height={460}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 620px"
                alt="Real money slot games in Namibia on mobile"
                className="relative z-10 h-auto w-full object-contain "
              />

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="shield-check" /> Verified Real Funds
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># REAL MONEY PLAY</p>
            <h2 className="t-h2 mt-2">
              Real Money Slot Games in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-body mt-4">
              Real Money Slot Games in Namibia allow eligible Betwin users to
              play available slots using real funds. Before starting, players
              should ensure their account is registered and verified and review
              the minimum and maximum stakes for their selected game.
            </p>
            <p className="t-body mt-3">
              Betwin provides available payment options for deposits and
              withdrawals, subject to account eligibility and platform
              requirements.
            </p>

            {/* Feature Cards Grid */}
            {/* <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="zap" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Fast Deposits
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Instant local banking &amp; top-up options
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="wallet" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Fast Payouts
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Swift withdrawals directly to your account
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="diamond" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Flexible Stakes
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  From low stakes to VIP high roller spins
                </p>
              </div>
            </div> */}

            {/* Responsible Gaming Notice */}
            <div className="mt-6 rounded-2xl border border-gold/30 bg-crimson-deep/40 p-4.5 backdrop-blur-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <Icon name="shield-check" />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                    Responsible Gaming Notice
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    Slot outcomes are based on chance, and winnings are never
                    guaranteed. Only play with funds you can afford to lose.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Why Choose Betwin for Online Slots? ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Why Betwin</p>
            <h2 className="t-h2 mt-4">
              Why Choose Betwin for{" "}
              <span className="text-gold-grad">Online Slots?</span>
            </h2>
            <p className="t-lead mt-4">
              Betwin provides access to a variety of Online Slot Games Namibia
              through a convenient online platform.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseCards.map((card, idx) => (
              <div key={idx} className="feature reveal" data-spotlight>
                <span className="feature-icon">
                  <Icon name={card.icon} />
                </span>
                <h3 className="t-h3 mt-4">{card.title}</h3>
                <p className="t-body mt-2 flex-1 !text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. How to Play Slot Games on Betwin (Quick Guide) ── */}
      <section id="how-to-play" className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Floating Unclipped Transparent Artwork */}
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[520px]">
              {/* Multi-layered ambient lighting behind the floating artwork */}
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Floating Top Badge */}
              <div className="absolute -top-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-gold/40 bg-royal/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="crown" /> 6 Simple Steps
              </div>

              {/* Unclipped High-End Floating Artwork */}
              <Image
                src="/images/slot-new/4.png"
                width={630}
                height={710}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 520px"
                alt="How to play slot games on Betwin - player with slot machine"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Instant Setup
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Step Grid */}
          <div data-reveal="right" className="reveal lg:col-span-7">
            <p className="eyebrow"># Quick Guide</p>
            <h2 className="t-h2 mt-2">
              How to Play Slot Games on{" "}
              <span className="text-gold-grad">Betwin</span>
            </h2>
            <p className="t-body mt-3">
              Getting started with Slot Games for Real Money in Namibia is
              straightforward:
            </p>

            {/* Steps Grid */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {howToSteps.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/[0.06]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson to-crimson-deep border border-gold/30 font-display text-xs font-bold text-snow shadow-md group-hover:scale-105 transition-transform">
                    {item.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-white/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary btn-md"
              >
                <Icon name="gamepad-2" /> Start Playing in 6 Steps
              </Link>
              <a href="#categories" className="btn btn-secondary btn-md">
                Browse Slot Games <Icon name="arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
