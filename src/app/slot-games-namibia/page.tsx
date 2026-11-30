import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { CtaSection } from "@/components/sections/CtaSection";
import { SlotCategoriesSlider } from "@/components/slots/SlotCategoriesSlider";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl, SITE } from "@/data/site";
import type { IconName } from "@/data/site";

export const metadata: Metadata = {
  title: "Play Slot Games Online in Namibia | Betwin",
  description:
    "Play Slots Online in Namibia with Betwin and explore exciting casino slot games, flexible stakes, real-money gameplay, and seamless access on mobile and desktop.",
  keywords: [
    "Slot Games Namibia",
    "Play Slots Online in Namibia",
    "Real Money Slot Games in Namibia",
    "Online Casino Slots Namibia",
    "Best Online Slot Games in Namibia",
  ],
  alternates: { canonical: "/slot-games-namibia" },
};

const slotCategories = [
  {
    title: "Classic Slots",
    desc: "Simple reel-based games with familiar fruits, bars, and straightforward payouts.",
    img: "/images/populargames/4.webp",
    badge: "Classic",
  },
  {
    title: "Video Slots",
    desc: "Modern multi-payline slots with rich visuals, free spins, and dynamic bonus rounds.",
    img: "/images/populargames/gates-of-olympus.webp",
    badge: "Hot",
  },
  {
    title: "Jackpot Slots",
    desc: "Games with escalating progressive jackpots where every spin can hit mega payouts.",
    img: "/images/home-games/2.png",
    badge: "Jackpot",
  },
  {
    title: "3D Themed Slots",
    desc: "Cinematic storylines, mythology, and adventure themes brought to life in full 3D.",
    img: "/images/populargames/casino-games.webp",
    badge: "3D Visuals",
  },
  {
    title: "Feature-Rich Slots",
    desc: "Packed with expanding wilds, scatter multipliers, cascading reels, and pick-and-win bonus games.",
    img: "/images/populargames/3.webp",
    badge: "Multipliers",
  },
];

interface WhyChooseItem {
  icon: IconName;
  title: string;
  desc: string;
}

const whyChooseCards: WhyChooseItem[] = [
  {
    icon: "cherry",
    title: "Wide Selection",
    desc: "Wide selection of available slot games across classic, video, and themed categories.",
  },
  {
    icon: "smartphone",
    title: "Mobile Access",
    desc: "Desktop and compatible mobile access directly from your browser with zero installs.",
  },
  {
    icon: "diamond",
    title: "Stake Options",
    desc: "Various stake options on selected games catering to casual spins and high rollers alike.",
  },
  {
    icon: "wallet",
    title: "Convenient Banking",
    desc: "Convenient deposit and withdrawal options supported by trusted local transaction methods.",
  },
  {
    icon: "headset",
    title: "Customer Support",
    desc: "Account and customer support available around the clock to assist your gaming queries.",
  },
  {
    icon: "shield-check",
    title: "Secure Management",
    desc: "Secure account and payment management using state-of-the-art encryption protocols.",
  },
];

const howToSteps = [
  {
    step: "01",
    title: "Create Your Account",
    desc: "Register for an account through the official Betwin platform by submitting your details.",
  },
  {
    step: "02",
    title: "Account Verification",
    desc: "Complete any required verification checks to ensure secure account access and swift withdrawals.",
  },
  {
    step: "03",
    title: "Open Slots Section",
    desc: "Navigate to the slots category in the Betwin games lobby to view all available titles.",
  },
  {
    step: "04",
    title: "Select a Slot Game",
    desc: "Choose an online slot game based on your preferred style, volatility, and visual theme.",
  },
  {
    step: "05",
    title: "Choose Your Stake",
    desc: "Review the game's betting limits and select an affordable stake amount before spinning.",
  },
  {
    step: "06",
    title: "Start Playing",
    desc: "Spin the reels, track interactive bonus rounds, and review your balance following each outcome.",
  },
];

interface ChoosingCriteriaItem {
  title: string;
  desc: string;
  icon: IconName;
  badge?: string;
}

const choosingCriteria: ChoosingCriteriaItem[] = [
  {
    title: "Game Theme",
    desc: "Slot games come in different styles such as fruit machines, adventure stories, fantasy worlds, and ancient civilizations.",
    icon: "cherry",
  },
  {
    title: "Stake Range",
    desc: "Different slots have different minimum and maximum betting limits. Look for games that fit your playing budget.",
    icon: "wallet",
  },
  {
    title: "Reels & Paylines",
    desc: "Some games feature a traditional 3-reel layout, while others have 5 or more reels with multiple paylines or ways to win.",
    icon: "layout-grid",
  },
  {
    title: "RTP Rating",
    desc: "The RTP percentage shows theoretical return over many spins. Higher RTP games offer better long-term theoretical value.",
    icon: "badge-check",
    badge: "96%+ Rec",
  },
  {
    title: "Volatility",
    desc: "Low-volatility slots provide frequent smaller payouts, while high-volatility slots offer less frequent but larger potential returns.",
    icon: "zap",
  },
  {
    title: "Bonus Features",
    desc: "Many online slots include special features such as free spin rounds, wild substitutions, scatter payouts, and interactive bonus rounds.",
    icon: "gift",
  },
  {
    title: "Jackpot Availability",
    desc: "Fixed and progressive jackpots offer escalating prize pools that award special payouts on designated winning combinations.",
    icon: "crown",
    badge: "Mega Jackpots",
  },
  {
    title: "Demo & Practice Mode",
    desc: "Test games in free demo mode first to understand reel mechanics, paylines, and bonus triggers before wagering real funds.",
    icon: "gamepad-2",
  },
];

const depositSteps = [
  "Log in to your Betwin account.",
  "Open the deposit or payment section.",
  "Select an available payment method.",
  "Enter the amount you wish to deposit.",
  "Follow the instructions to complete the payment.",
  "Confirm that the funds appear in your account balance before playing.",
];

const withdrawSteps = [
  "Log in to your Betwin account.",
  "Open the withdrawal section.",
  "Select an available withdrawal method.",
  "Enter the amount you wish to withdraw.",
  "Submit the withdrawal request.",
  "Allow time for payment processing based on the selected method.",
];

interface SupportTopic {
  icon: IconName;
  title: string;
  desc: string;
}

const supportTopics: SupportTopic[] = [
  {
    icon: "user-plus",
    title: "Account Registration",
    desc: "Fast sign-up & profile setup",
  },
  {
    icon: "key-round",
    title: "Login Problems",
    desc: "Password reset & secure access",
  },
  {
    icon: "badge-check",
    title: "Account Verification",
    desc: "KYC approvals & document checks",
  },
  {
    icon: "wallet",
    title: "Deposits & Withdrawals",
    desc: "Speedy transactions & status",
  },
  {
    icon: "gamepad-2",
    title: "Slot-Related Queries",
    desc: "Game mechanics, RTP & paytables",
  },
  {
    icon: "circle-help",
    title: "Technical Issues",
    desc: "Browser, device & app troubleshooting",
  },
  {
    icon: "gift",
    title: "Bonuses & Offers",
    desc: "Promotions & free spins claims",
  },
  {
    icon: "headset",
    title: "General Account Support",
    desc: "Dedicated 24/7 Namibian care",
  },
];

const slotFaqs = [
  {
    q: "What are Slot Games Namibia?",
    a: "Slot Games Namibia refers to online slot games available to players in Namibia through eligible online gaming platforms. These games can include classic slots, video slots, themed slots, jackpot games, and feature-rich formats.",
  },
  {
    q: "Can I Play Slots Online in Namibia?",
    a: "Yes. Eligible users can Play Slots Online in Namibia through Betwin, subject to account requirements, platform availability, and applicable terms.",
  },
  {
    q: "Can I play Real Money Slot Games in Namibia?",
    a: "Eligible Betwin users can play Real Money Slot Games in Namibia using real funds through their registered account. Players should review the applicable deposit, withdrawal, and account requirements before playing.",
  },
  {
    q: "What types of slot games are available?",
    a: "Betwin may offer Classic Slots, Video Slots, Jackpot Slots, Themed Slots, and feature-rich games. The available selection can change depending on the games currently offered on the platform.",
  },
  {
    q: "Can I play Online Casino Slots on mobile?",
    a: "Yes. Compatible Online Casino Slots Namibia can be accessed through supported smartphones and tablets using the official Betwin website.",
  },
  {
    q: "How do I choose a slot game?",
    a: "Consider the game's theme, stake range, reels, paylines, RTP, volatility, bonus features, and jackpot options before selecting a slot.",
  },
  {
    q: "How do I deposit money for slot games?",
    a: "Log in to your Betwin account, open the deposit section, select an available payment method, enter your preferred amount, and follow the displayed instructions.",
  },
  {
    q: "How do I withdraw my winnings?",
    a: "Open the withdrawal section of your Betwin account, select an available withdrawal method, enter the amount, and complete any required verification. Processing times depend on the payment method and platform requirements.",
  },
  {
    q: "Are slot game winnings guaranteed?",
    a: "No. Slot outcomes are based on chance, so winnings are never guaranteed. Players should play responsibly and only use funds they can afford to lose.",
  },
  {
    q: "Can I play slots for free?",
    a: "The availability of free-play or demo versions depends on the individual game and what Betwin currently offers. Check the available game options on the platform.",
  },
  {
    q: "How can I contact Betwin customer support?",
    a: "Betwin provides support options for account, payment, technical, and gaming-related queries. Use the official support channels available on the Betwin platform for assistance.",
  },
];

export default function SlotGamesNamibiaPage() {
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
                    src="/images/new_banner/slots_hero_premium.png"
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
                src="/images/slot/online_slots_showcase.webp"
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
                src="/images/slot/real_money_slots_showcase.webp"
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
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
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
            </div>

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
                src="/images/slot/how_to_play_slots.webp"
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

      {/* ── 7. Play Slots on Mobile ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow">Pocket Gaming</p>
            <h2 className="t-h2 mt-2">
              Play Slots on <span className="text-gold-grad">Mobile</span>
            </h2>
            <p className="t-body mt-4">
              Enjoy compatible Online Slots Namibia from your smartphone or
              tablet through the official Betwin website.
            </p>
            <p className="t-body mt-3">
              Mobile-compatible slot games allow you to browse titles, adjust
              stakes, spin reels, and manage your account directly from your
              mobile browser without downloading separate software.
            </p>

            {/* Feature Cards Grid */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="smartphone" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    No App Needed
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Direct instant play in any mobile browser
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="sparkles" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    iOS &amp; Android
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Optimized for all touchscreens &amp; tablets
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition-all hover:border-gold/30 hover:bg-white/[0.06]">
                <div className="flex items-center gap-2 text-gold">
                  <Icon name="zap" />
                  <span className="text-xs font-bold uppercase tracking-wider text-snow">
                    Full Access
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Deposits, cashouts &amp; live spins on the go
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary btn-md"
              >
                <Icon name="smartphone" /> Play Mobile Slots
              </Link>
            </div>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Multi-layered ambient lighting behind floating mobile phone */}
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
                <Icon name="smartphone" /> iOS &amp; Android
              </div>

              {/* Unclipped High-End Floating Smartphone Artwork */}
              <Image
                src="/images/slot/mobile_slots_hero.webp"
                width={750}
                height={750}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px"
                alt="Play 3D slots on mobile phone with Betwin"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Floating Bottom Badge */}
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Instant Touch Play
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Choosing the Best Online Slot Games in Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">Player Guide</p>
            <h2 className="t-h2 mt-4">
              Choosing the Best Online Slot Games in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mt-4">
              The Best Online Slot Games in Namibia can vary depending on
              individual preferences. Instead of choosing a game based only on
              visual appeal, consider factors such as:
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {choosingCriteria.map((c, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.06] hover:shadow-xl reveal"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-crimson to-crimson-deep border border-gold/30 text-snow shadow-md group-hover:scale-105 transition-transform">
                      <Icon name={c.icon} />
                    </div>
                    <span className="font-display text-xs font-bold tracking-widest text-gold/80">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-white group-hover:text-gold transition-colors mt-4">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    {c.desc}
                  </p>
                </div>

                {c.badge && (
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold text-gold border border-gold/25">
                      <Icon name="sparkles" className="text-[10px]" /> {c.badge}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Advice Banner & CTA */}
          <div className="mt-12 rounded-2xl border border-gold/30 bg-gradient-to-r from-crimson-deep/60 via-royal/80 to-crimson-deep/60 p-6 sm:p-8 backdrop-blur-md reveal">
            <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
              <div>
                <span className="tag">
                  <Icon name="sparkles" /> Smart Play Tip
                </span>
                <h3 className="t-h3 mt-2 text-white">
                  Ready to test your favourite slot format?
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/70 max-w-xl">
                  Filter by low or high stakes, browse multiple paylines, and
                  explore our full verified slots lobby.
                </p>
              </div>
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary btn-md shrink-0"
              >
                <Icon name="gamepad-2" /> Explore Slot Lobby
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Deposits and Withdrawals ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">Financial Transactions</p>
            <h2 className="t-h2 mt-4">
              Deposits and <span className="text-gold-grad">Withdrawals</span>
            </h2>
            <p className="t-lead mt-4">
              Betwin provides convenient payment options for account deposits
              and withdrawals. Fast, transparent, and protected by bank-grade
              security protocols.
            </p>

            {/* 3 Banking Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold">
                <Icon name="zap" className="text-sm" /> Instant Processing
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-snow">
                <Icon name="shield-check" className="text-gold text-sm" />{" "}
                256-Bit SSL Encryption
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-snow">
                <Icon name="wallet" className="text-gold text-sm" /> Zero Hidden
                Fees
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Deposit Card */}
            <div className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-8 backdrop-blur-md transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.06] hover:shadow-2xl reveal">
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-crimson to-crimson-deep border border-gold/30 text-white shadow-md">
                      <Icon name="wallet" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-gold transition-colors">
                        How to Deposit
                      </h3>
                      <p className="text-xs text-muted">
                        6 straightforward steps to fund your balance
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex rounded-full bg-crimson-deep/60 px-3 py-1 text-[11px] font-semibold text-gold border border-gold/20">
                    Instant Funding
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  {depositSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 transition-all hover:border-gold/20 hover:bg-white/[0.05]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gold/15 font-display text-[11px] font-bold text-gold">
                        0{idx + 1}
                      </span>
                      <span className="text-xs text-white/85 leading-normal">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/5 flex justify-center">
                <Link
                  href={getRouteUrl("register")}
                  className="btn btn-primary btn-sm !py-2.5 px-6 text-xs font-semibold shadow-glow-sm"
                >
                  <Icon name="wallet" /> Deposit Funds Now
                </Link>
              </div>
            </div>

            {/* Withdraw Card */}
            <div className="group relative flex flex-col justify-between rounded-2xl border border-gold/25 bg-white/[0.03] p-7 sm:p-8 backdrop-blur-md transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.06] hover:shadow-2xl reveal">
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold/30 to-crimson-deep border border-gold/40 text-gold shadow-md">
                      <Icon name="arrow-right" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-gold transition-colors">
                        How to Withdraw
                      </h3>
                      <p className="text-xs text-muted">
                        Direct payouts to your verified account
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex rounded-full bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold border border-gold/30">
                    Swift Payout
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  {withdrawSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 transition-all hover:border-gold/20 hover:bg-white/[0.05]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gold/15 font-display text-[11px] font-bold text-gold">
                        0{idx + 1}
                      </span>
                      <span className="text-xs text-white/85 leading-normal">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/5 flex justify-center">
                <Link
                  href="/contact"
                  className="btn btn-secondary btn-sm !py-2.5 px-6 text-xs font-semibold"
                >
                  <Icon name="shield-check" /> Withdrawal Help &amp; Limits
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. Secure & Responsible Slot Gaming ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Player Protection Overview & Mini Grid */}
          <div data-reveal="left" className="reveal lg:col-span-5">
            <p className="eyebrow"># Player Protection</p>
            <h2 className="t-h2 mt-2">
              Secure &amp; Responsible{" "}
              <span className="text-gold-grad">Slot Gaming</span>
            </h2>
            <p className="t-body mt-4">
              Betwin encourages responsible use of its gaming services. Players
              should understand that online slots involve chance and that
              outcomes are entirely random.
            </p>

            {/* 4 Player Protection Tiles */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <Icon name="shield-check" className="text-gold text-lg" />
                <h4 className="font-display text-xs font-bold text-white mt-1.5">
                  RNG Certified
                </h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Fair &amp; audited odds
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <Icon name="key-round" className="text-gold text-lg" />
                <h4 className="font-display text-xs font-bold text-white mt-1.5">
                  Account Safe
                </h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Encrypted logins &amp; OTP
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <Icon name="hand-heart" className="text-gold text-lg" />
                <h4 className="font-display text-xs font-bold text-white mt-1.5">
                  Spend Limits
                </h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Set session &amp; stake caps
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <Icon name="crown" className="text-gold text-lg" />
                <h4 className="font-display text-xs font-bold text-white mt-1.5">
                  18+ Strict
                </h4>
                <p className="text-[11px] text-muted mt-0.5">
                  Age-verified gameplay
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-gold/30 bg-crimson-deep/40 p-4 text-xs text-white/80">
              <span className="font-bold text-gold">18+ Only: </span>
              Betwin&apos;s terms state that users must be over 18 to access and
              use its platform services.
            </div>
          </div>

          {/* Right Column: Responsible Gaming Guidelines Card */}
          <div data-reveal="right" className="reveal lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name="shield-check" />
                  </div>
                  <h4 className="font-display text-base font-bold text-white">
                    Responsible Gaming Guidelines
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold text-gold border border-gold/25">
                  <Icon name="sparkles" className="text-[10px]" /> Player Safety
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Set a personal spending budget before playing.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Only use money you can afford to lose.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Avoid chasing previous losses.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Take breaks and manage your playing time.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Keep your Betwin login details secure.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Use official platform channels for transactions.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Review game rules &amp; paytable before spinning.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                  <span className="text-xs text-white/80">
                    Ensure you meet all eligibility requirements.
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
                <span className="text-xs text-muted">
                  Need help setting limits? Support is open 24/7.
                </span>
                <Link
                  href="/contact"
                  className="btn btn-secondary btn-sm text-xs !py-2 shrink-0"
                >
                  <Icon name="headset" /> Contact Support Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. Customer Support ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] via-surface-card/90 to-surface/95 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-xl reveal">
            {/* Ambient background glows */}
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-crimson/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Heading, Context, Trust Metrics & Action Buttons */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    24/7 Dedicated Support
                  </div>

                  <p className="eyebrow mt-4"># Direct Assistance</p>
                  <h2 className="t-h2 mt-2">
                    Betwin{" "}
                    <span className="text-gold-grad">Customer Support</span>
                  </h2>

                  <p className="t-body mt-4 text-sm sm:text-base leading-relaxed text-white/80">
                    Betwin provides customer support for account and
                    gaming-related assistance. For account-specific issues, use
                    the official Betwin support channels and provide the
                    information required to resolve your request.
                  </p>

                  {/* 3 Quick Support Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5 pt-4 border-t border-white/5">
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-center">
                      <div className="font-display text-sm sm:text-base font-bold text-white">
                        &lt; 2 min
                      </div>
                      <div className="text-[10px] text-muted uppercase tracking-wider mt-0.5">
                        Avg Response
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-center">
                      <div className="font-display text-sm sm:text-base font-bold text-gold">
                        24/7/365
                      </div>
                      <div className="text-[10px] text-muted uppercase tracking-wider mt-0.5">
                        Coverage
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-center">
                      <div className="font-display text-sm sm:text-base font-bold text-emerald-400">
                        100%
                      </div>
                      <div className="text-[10px] text-muted uppercase tracking-wider mt-0.5">
                        Human Help
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 8 Categorized Interactive Support Topic Tiles */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                  <h4 className="font-display text-xs sm:text-sm font-bold text-gold uppercase tracking-wider flex items-center gap-2">
                    <Icon name="sparkles" className="text-gold text-xs" />
                    Players Can Seek Help With:
                  </h4>
                  <span className="text-[11px] text-muted hidden sm:inline-block">
                    Fast Resolution
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {supportTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="group relative flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.07] hover:shadow-lg hover:-translate-y-0.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold/15 to-crimson/15 text-gold border border-gold/20 group-hover:scale-105 group-hover:border-gold/50 transition-transform">
                        <Icon name={topic.icon} className="text-sm" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5 className="font-display text-xs font-bold text-white group-hover:text-gold transition-colors">
                          {topic.title}
                        </h5>
                        <p className="text-[11px] text-muted mt-0.5 truncate">
                          {topic.desc}
                        </p>
                      </div>
                      <Icon
                        name="chevron-right"
                        className="text-white/20 text-xs mt-1 shrink-0 group-hover:text-gold group-hover:translate-x-0.5 transition-all"
                      />
                    </div>
                  ))}
                </div>

                {/* Bottom Assistance Banner */}
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-white/5 bg-black/30 px-4 py-3 text-xs text-muted">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="badge-check"
                      className="text-emerald-400 shrink-0"
                    />
                    <span>Official Betwin Verified Support Channels Only</span>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-semibold text-gold hover:underline shrink-0"
                  >
                    Open Ticket Portal{" "}
                    <Icon name="arrow-right" className="text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. Frequently Asked Questions ── */}
      <section id="faq" className="section bg-deep section-deferred">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div
            data-reveal="left"
            className="reveal lg:sticky lg:top-28 lg:self-start"
          >
            <p className="eyebrow">Do You Have Any Questions?</p>
            <h2 className="t-h2 mt-4">
              Frequently Asked <span className="text-gold-grad">Questions</span>
            </h2>
            <p className="t-lead mt-5">
              Looking for quick answers about Slot Games Namibia, game features,
              or how to get started? Explore our FAQs to find everything you
              need.
            </p>
            <div className="card mt-8 flex items-start gap-4 p-5">
              <span className="icon-badge">
                <Icon name="headset" />
              </span>
              <div>
                <h3 className="font-display font-semibold">
                  Still have questions?
                </h3>
                <p className="t-small mt-1">
                  Our player support team is ready to assist you 24/7.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm mt-4">
                  Contact Support{" "}
                  <Icon name="arrow-right" className="icon-arrow" />
                </Link>
              </div>
            </div>
          </div>

          <div className="reveal" data-reveal="right">
            <AccordionFaq items={slotFaqs} idPrefix="slots-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
