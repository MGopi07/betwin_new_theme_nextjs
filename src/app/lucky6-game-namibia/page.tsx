import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl } from "@/data/site";
import type { IconName } from "@/data/site";

export const metadata: Metadata = {
  title: "Lucky 6 Game Namibia – Play Online with Betwin",
  description:
    "Explore Lucky 6 Game Namibia with Betwin. Learn how to play, understand game rules, numbers, colours, betting options and results.",
  keywords: [
    "Lucky 6 Game Namibia",
    "Lucky 6 Online Namibia",
    "Lucky 6 Game Rules Namibia",
    "How to Play Lucky 6 Namibia",
    "Lucky 6 Results Namibia",
    "Lucky 6 Betting Options",
    "Online Games Namibia",
  ],
  alternates: { canonical: "/lucky6-game-namibia" },
};

const howToSteps = [
  {
    step: "01",
    title: "Visit Betwin",
    desc: "Open the Betwin website and explore the available gaming categories. Find Lucky 6 among the listed games.",
    icon: "compass" as IconName,
  },
  {
    step: "02",
    title: "Access Your Account",
    desc: "If the game requires an account, follow the registration or login instructions provided on the platform. Complete any required verification.",
    icon: "log-in" as IconName,
  },
  {
    step: "03",
    title: "Open the Lucky 6 Game",
    desc: "Select Lucky 6 to access its game interface. Take time to understand the displayed information and available options.",
    icon: "play" as IconName,
  },
  {
    step: "04",
    title: "Understand Number Selections",
    desc: "Review the numbers and selection options provided in the game. Check the instructions to understand what each selection represents.",
    icon: "sparkles" as IconName,
  },
  {
    step: "05",
    title: "Explore Betting Options",
    desc: "Read the available betting options, minimum and maximum limits, and applicable conditions before making a selection.",
    icon: "wallet" as IconName,
  },
  {
    step: "06",
    title: "Confirm Your Selection",
    desc: "Follow the game instructions to confirm your selection, including the displayed stake and other applicable details.",
    icon: "check" as IconName,
  },
  {
    step: "07",
    title: "Follow the Game Results",
    desc: "After the round is completed, check the displayed result and compare it with the applicable game rules.",
    icon: "trophy" as IconName,
  },
  {
    step: "08",
    title: "Understand the Payout Conditions",
    desc: "Review the official payout information to understand how winning selections are calculated and what conditions apply.",
    icon: "shield-check" as IconName,
  },
];

const guideCards = [
  {
    title: "Understanding Lucky Six Numbers",
    desc: "Numbers are an important part of the Lucky 6 gameplay format. Players should understand the available number selections and how they relate to the game's results. Always refer to the official game instructions for the correct selection process.",
    img: "/images/lucky6/guide_card_1.png",
  },
  {
    title: "Lucky 6 Colours and Combinations",
    desc: "Colours and combinations may form part of the game's selection and result information. Check the game interface to understand the available colour options and what they represent. Do not assume that a particular colour or combination guarantees a winning outcome.",
    img: "/images/lucky6/guide_card_2.png",
  },
  {
    title: "Understanding Game Rounds",
    desc: "A game round follows the process defined by the Lucky 6 game provider. Players should understand when selections can be made, when a round closes and when results become available.",
    img: "/images/lucky6/guide_card_3.png",
  },
  {
    title: "Checking Lucky 6 Results",
    desc: "After a game round, review the displayed results through the available game interface. Understanding how results are presented helps players compare their selections with the completed round.",
    img: "/images/lucky6/guide_card_4.png",
  },
];

const rulesPoints = [
  "Available number selections and combinations.",
  "The meaning of colours displayed in the game.",
  "Betting limits and selection conditions.",
  "How a game round is completed.",
  "How winning outcomes are identified.",
  "Applicable odds and payout calculations.",
];

const regCards = [
  {
    step: "STEP 01",
    title: "Visit the Betwin website.",
    desc: "Navigate to the official Betwin platform using your desktop or mobile browser.",
    img: "/images/lucky6-new/step1.webp",
  },
  {
    step: "STEP 02",
    title: "Select the registration option.",
    desc: "Select the registration option provided on the Betwin platform.",
    img: "/images/lucky6-new/step2.webp",
  },
  {
    step: "STEP 03",
    title: "Enter the information requested in the registration form.",
    desc: "Fill in the required information requested in the registration form.",
    img: "/images/lucky6-new/step3.webp",
  },
  {
    step: "STEP 04",
    title: "Complete any required verification.",
    desc: "Follow the verification steps provided on the platform.",
    img: "/images/lucky6-new/step4.webp",
  },
  {
    step: "STEP 05",
    title: "Read and accept the applicable terms and conditions.",
    desc: "Review and accept the applicable terms and conditions before proceeding.",
    img: "/images/lucky6-new/step5.webp",
  },
  {
    step: "STEP 06",
    title: "Log in to your account and explore the available games.",
    desc: "Log in to your account and explore Lucky 6 and other available games across the platform.",
    img: "/images/lucky6-new/step6.webp",
  },
];

const bonusPoints = [
  { text: "Eligibility requirements.", icon: "user-plus" as IconName },
  { text: "Minimum qualifying deposits.", icon: "wallet" as IconName },
  { text: "Bonus amounts and applicable limits.", icon: "gift" as IconName },
  {
    text: "Wagering requirements, where applicable.",
    icon: "sparkles" as IconName,
  },
  { text: "Promotion validity periods.", icon: "compass" as IconName },
  {
    text: "Withdrawal restrictions and other conditions.",
    icon: "shield-check" as IconName,
  },
];

const moreGames = [
  {
    title: "SLOTS",
    desc: "Explore different slot games with individual themes, symbols and gameplay features. Each game has its own rules and payout structure.",
    img: "/images/lucky6/slots_3d.png",
    href: "/slot-games-namibia",
  },
  {
    title: "BINGO",
    desc: "Bingo features a number-matching format in which players follow the numbers called during a game. Explore the available bingo games and understand their instructions.",
    img: "/images/lucky6/bingo_3d.png",
    href: "/bingo-games-namibia",
  },
  {
    title: "BLACKJACK",
    desc: "Blackjack is a card-based casino game with its own rules and gameplay format. Learn about card values, game objectives and applicable conditions.",
    img: "/images/lucky6/blackjack_3d.png",
    href: "/games#table-games",
  },
  {
    title: "AVIATOR",
    desc: "Aviator is a crash-style game featuring a rising multiplier and a cash-out decision during each round. Learn how the game works and review its rules before participating.",
    img: "/images/lucky6/aviator_3d.png",
    href: "/games#crash-games",
  },
];

const whyCards = [
  {
    tag: "LUCKY 6 GAME",
    title: "Access to Lucky 6",
    desc: "Find the Lucky 6 game on Betwin and review its available gameplay features and instructions.",
    img: "/images/lucky6/why_card_1.jpg",
  },
  {
    tag: "ALL CATEGORIES",
    title: "Multiple Gaming Categories",
    desc: "Explore additional games, including Aviator, slots, bingo and blackjack.",
    img: "/images/lucky6/why_card_2.jpg",
  },
  {
    tag: "CROSS-PLATFORM",
    title: "Mobile and Desktop Access",
    desc: "Visit the platform through compatible mobile devices and desktop browsers to explore the available games.",
    img: "/images/lucky6/why_card_3.jpg",
  },
  {
    tag: "FAST NAVIGATION",
    title: "Platform Navigation",
    desc: "Browse the available gaming categories and find information about individual games through the website.",
    img: "/images/lucky6/why_card_4.jpg",
  },
];

const luckyFaqs = [
  {
    q: "What is the Lucky 6 game in Namibia?",
    a: "Lucky 6 is a number-based online game that players can explore through Betwin. The game involves available number selections, betting options and results. Players should review its official instructions to understand the gameplay and applicable conditions.",
  },
  {
    q: "How can I play Lucky 6 online in Namibia?",
    a: "Visit Betwin, find the Lucky 6 game and review its instructions. If an account is required, complete the registration and verification process. Understand the available selections and betting conditions before participating.",
  },
  {
    q: "What are the rules of the Lucky 6 game?",
    a: "The rules explain the available number selections, betting options, round process and payout conditions. Players should read the official Lucky 6 instructions on the platform before making any selections.",
  },
  {
    q: "How are Lucky 6 results determined?",
    a: "Lucky 6 results are determined according to the game's official mechanics and result-generation process. Check the game provider's instructions to understand how each round is completed and how outcomes are displayed.",
  },
  {
    q: "Can I play Lucky 6 on my mobile phone?",
    a: "You can access Betwin through compatible mobile browsers and explore the available games. The actual gameplay experience depends on device and browser compatibility.",
  },
  {
    q: "Does Betwin offer games other than Lucky 6?",
    a: "Yes. Betwin features other gaming categories, including Aviator, slots, bingo, blackjack and additional games. Availability may vary, so check the website for the current selection.",
  },
  {
    q: "Where can I find Lucky 6 betting and payout information?",
    a: "Check the Lucky 6 game interface and official rules on Betwin. These provide the relevant information about betting options, applicable limits, odds and payout conditions.",
  },
];

export default function Lucky6GameNamibiaPage() {
  return (
    <>
      {/* ── 1. Hero Section ── */}
      <section className="page-hero">
        <div className="hero-lighting" />

        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Breadcrumb items={[{ label: "Lucky 6 Game Namibia" }]} />
              <span className="tag mt-4">
                <Icon name="circle-dot" /> # Live Numbers Game
              </span>
              <h1 className="t-page !text-3xl sm:!text-4xl lg:!text-[3.25rem] !leading-[1.08] mt-3.5">
                Lucky 6 Game Namibia –{" "}
                <span className="text-gold-grad text-glow">
                  Explore and Play Online
                </span>
              </h1>
              <p className="t-lead mt-4 text-white/90">
                Welcome to Betwin! Discover the Lucky 6 game in Namibia and
                learn how it works, including its features, number selections
                and game results. Whether you are new to Lucky 6 or already
                familiar with the game, explore the information below to
                understand how to get started.
              </p>
              <p className="t-body mt-3 text-white/75">
                Lucky 6 is one of the games available on Betwin, alongside
                Aviator, slots, bingo and blackjack.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={getRouteUrl("register")}
                  className="btn btn-primary shadow-glow-sm"
                >
                  <Icon name="arrow-right" /> Play Lucky 6 Now
                </Link>
                <Link href="#rules" className="btn btn-secondary">
                  <Icon name="sparkles" /> Game Rules &amp; Odds
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="about-showcase">
                <div className="about-floor" />
                <Image
                  src="/images/new_banner/lucky6_hero.png"
                  alt="Lucky 6 Game Namibia on Betwin"
                  width={600}
                  height={600}
                  priority
                  className="hero-cutout"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. What Makes the Lucky 6 Game Interesting? ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[620px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />

              <div className="absolute -top-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-gold/40 bg-royal/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="zap" className="text-sm" /> Live Number Draws
              </div>

              <div className="overflow-hidden ">
                <Image
                  src="/images/new/lucky.png"
                  width={1376}
                  height={768}
                  unoptimized
                  loading="lazy"
                  alt="Lucky 6 numbers and draw experience"
                  className="h-auto w-full object-cover transition-transform duration-700"
                />
              </div>

              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 shadow-xl backdrop-blur-md">
                <Icon name="badge-check" className="text-sm" /> Official Betwin
                Game
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal lg:col-span-6">
            <p className="eyebrow"># Interactive Entertainment</p>
            <h2 className="t-h2 mt-2">
              What Makes the Lucky 6 Game{" "}
              <span className="text-gold-grad">Interesting?</span>
            </h2>
            <p className="t-body mt-4 leading-relaxed">
              Lucky 6 is a number-based game that gives players a different type
              of online gaming experience. Its gameplay revolves around numbers,
              available selections and game results. Players can explore the
              different betting options and understand how the game works before
              making their selections.
            </p>
            <p className="t-body mt-3 font-medium text-white/90">
              Here are some aspects to understand when exploring Lucky 6:
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/15 border border-crimson/30 text-crimson group-hover:scale-110 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                    <Icon name="gamepad-2" className="text-lg" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-gold transition-colors">
                    Number-Based Gameplay
                  </h4>
                </div>
                <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                  Learn about the numbers and selections used in the game.
                </p>
              </div>

              <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/15 border border-crimson/30 text-crimson group-hover:scale-110 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                    <Icon name="sparkles" className="text-lg" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-gold transition-colors">
                    Game Colours
                  </h4>
                </div>
                <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                  Understand the colours displayed in the game and their
                  meanings.
                </p>
              </div>

              <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/15 border border-crimson/30 text-crimson group-hover:scale-110 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                    <Icon name="wallet" className="text-lg" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-gold transition-colors">
                    Betting Options
                  </h4>
                </div>
                <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                  Explore the available selections and applicable betting
                  conditions.
                </p>
              </div>

              <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/15 border border-crimson/30 text-crimson group-hover:scale-110 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                    <Icon name="trophy" className="text-lg" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-gold transition-colors">
                    Game Results
                  </h4>
                </div>
                <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                  Follow the results and understand how outcomes are displayed.
                </p>
              </div>

              <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10 sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/15 border border-crimson/30 text-crimson group-hover:scale-110 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                    <Icon name="shield-check" className="text-lg" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-gold transition-colors">
                    Game Instructions
                  </h4>
                </div>
                <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                  Review the official rules before participating.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-muted italic">
              The exact game mechanics, available selections and payout
              conditions should always be checked in the game&apos;s official
              instructions.
            </p>

            <div className="mt-6">
              <Link href="#gameplay" className="btn btn-primary shadow-glow-sm">
                <Icon name="play" /> Learn How to Play
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. How to Play Lucky 6 Online in Namibia ── */}
      <section id="gameplay" className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Gameplay Guide</p>
            <h2 className="t-h2 mt-4">
              How to Play Lucky 6 Online in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Getting familiar with the Lucky 6 game is important before
              participating. New players should first understand the game
              interface, available options and rules. Follow these general steps
              to learn how to get started.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howToSteps.map((item, idx) => (
              <article
                key={idx}
                className="feature group reveal flex flex-col"
                data-spotlight
              >
                {/* Outlined Watermark Number */}
                <span className="feature-num" aria-hidden="true">
                  {item.step}
                </span>

                {/* Glowing 3D Red Gradient Icon Square */}
                <span className="feature-icon">
                  <Icon name={item.icon} />
                </span>

                {/* Step Tag */}
                <span className="feature-tag">STEP {item.step}</span>

                {/* Title */}
                <h3 className="t-h3 mt-3 text-white group-hover:text-gold transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Body description */}
                <p className="t-body mt-2 flex-1 !text-sm leading-relaxed text-white/75">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Lucky 6 Game Features and Gameplay ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Mechanics &amp; Systems</p>
            <h2 className="t-h2 mt-4">
              Lucky 6 Game Features and{" "}
              <span className="text-gold-grad">Gameplay</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Understanding the different aspects of Lucky 6 can make the game
              easier to follow. Before participating, take time to explore its
              main features and the information displayed in the game interface.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {guideCards.map((card, idx) => {
              const badges = [
                "Number Format",
                "Colour Options",
                "Round Timing",
                "Result Check",
              ];
              return (
                <div
                  key={card.title}
                  className="group relative flex flex-col sm:flex-row items-center gap-5 sm:gap-6 overflow-hidden rounded-2xl border border-white/10 bg-surface/55 p-5 sm:p-6 backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-surface/80 hover:shadow-[0_18px_40px_-10px_rgba(228,6,59,0.22)]"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative aspect-square w-48 sm:w-52 lg:w-56 shrink-0 flex items-center justify-center">
                    <div
                      className="pointer-events-none absolute inset-3 rounded-full bg-crimson/20 blur-2xl transition-opacity duration-300 group-hover:bg-crimson/30"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-6 rounded-full bg-gold/15 blur-xl"
                      aria-hidden="true"
                    />
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 192px, (max-width: 1024px) 208px, 224px"
                      className="object-contain p-1 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
                    />
                  </div>

                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <span className="h-1 w-1 rounded-full bg-gold/60" />
                      <span>{badges[idx]}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-white transition-colors duration-300 group-hover:text-gold">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/75">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Lucky 6 Game Rules, Numbers and Winning Combinations ── */}
      <section id="rules" className="section section-deferred">
        <div className="wrap">
          {/* Top Row: Left side content & Right side image */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 reveal" data-reveal="left">
              <span className="tag">
                <Icon name="shield-check" /> # Game Rules &amp; Odds
              </span>
              <h2 className="t-h2 mt-4">
                Lucky 6 Game Rules, Numbers and{" "}
                <span className="text-gold-grad">Winning Combinations</span>
              </h2>
              <p className="t-body mt-4 leading-relaxed text-white/80">
                Before playing Lucky 6, it is important to understand the rules
                and conditions that determine how the game operates.
              </p>
              <p className="t-body mt-3 leading-relaxed text-white/80">
                The game rules explain how number selections work, which betting
                options are available and how outcomes are determined. They also
                provide information about applicable odds, payout conditions and
                other game requirements.
              </p>
            </div>

            <div
              className="lg:col-span-6 reveal flex items-center justify-center lg:justify-end"
              data-reveal="right"
            >
              <div className="relative w-full max-w-[580px]">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-crimson/25 blur-3xl" />
                <Image
                  src="/images/lucky6/rules_lucky6_banner.png"
                  width={680}
                  height={460}
                  loading="lazy"
                  alt="Lucky 6 rules and numbers"
                  className="relative z-10 w-full object-contain drop-shadow-[0_20px_40px_rgba(228,6,59,0.3)] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Bottom Section: Consider the following points when reviewing the rules */}
          <div className="mt-14 reveal">
            <p className="eyebrow text-gold font-bold tracking-wider text-center sm:text-left">
              # Consider the following points when reviewing the rules:
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rulesPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#18181f]/90 via-[#101014]/90 to-[#0c0c0e]/95 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-crimson/60 hover:shadow-[0_10px_25px_-5px_rgba(228,6,59,0.25)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/30 to-crimson/10 border border-crimson/40 font-display text-sm font-bold text-white shadow-sm group-hover:scale-110 group-hover:bg-crimson group-hover:border-gold/40 transition-all duration-300">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-medium text-white/85 leading-relaxed group-hover:text-gold transition-colors duration-300">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-crimson/40 bg-gradient-to-r from-crimson/20 via-crimson/10 to-transparent p-5 text-sm text-white/90 shadow-lg flex items-center gap-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/25 border border-crimson/40 text-crimson">
                <Icon name="shield-check" className="text-xl" />
              </div>
              <span className="leading-relaxed">
                Every selection has to be evaluated according to the official
                game rules. No number, colour or betting method can guarantee a
                winning result.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Registration and Account Setup on Betwin ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Account Registration</p>
            <h2 className="t-h2 mt-4">
              Registration and Account Setup on{" "}
              <span className="text-gold-grad">Betwin</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              If you are new to Betwin, you may need to create an account before
              accessing account-based gaming features. The general registration
              process includes:
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regCards.map((c, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#18181f]/95 via-[#101014]/95 to-[#0a0a0c]/98 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-crimson/50 hover:shadow-[0_16px_36px_-8px_rgba(228,6,59,0.3)] min-h-[380px] sm:min-h-[420px]"
              >
                {/* Brand top glow line */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.04] to-black/80 border border-white/5">
                    <Image
                      src={c.img}
                      alt={c.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Atmospheric brand vignette tying the imagery into dark BETWIN theme */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-black/30 to-transparent opacity-90" />
                    <div className="pointer-events-none absolute inset-0 bg-radial-gradient from-transparent via-transparent to-crimson/10 mix-blend-color-dodge opacity-60" />

                    <span className="absolute bottom-3 left-3 rounded-full border border-crimson/50 bg-crimson/90 px-3.5 py-1.5 font-display text-xs font-bold text-white shadow-[0_0_12px_rgba(228,6,59,0.5)] backdrop-blur-md">
                      {c.step}
                    </span>
                  </div>

                  <div className="mt-5 px-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-gold transition-colors duration-300">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-white/70 max-w-xl mx-auto">
            Make sure that the information you provide is accurate and that you
            meet all applicable eligibility requirements.
          </p>
        </div>
      </section>

      {/* ── 7. Bonuses and Promotions ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0f1015] p-8 sm:p-12 lg:p-14 shadow-2xl backdrop-blur-md">
            {/* Ambient luxury glow orbs */}
            <div className="pointer-events-none absolute -left-12 -top-12 h-80 w-80 rounded-full bg-crimson/15 blur-3xl" />
            <div className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-crimson/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson/80 to-transparent" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: Heading & Description */}
              <div className="lg:col-span-4 flex flex-col justify-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-crimson shadow-[0_0_12px_rgba(228,6,59,0.25)]">
                    <Icon name="gift" className="text-sm" /> PROMOTIONAL OFFERS
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-black uppercase tracking-tight text-white mt-5 leading-tight">
                  BONUSES AND <span className="text-crimson">PROMOTIONS</span>
                </h2>

                <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                  Betwin may feature promotional offers for eligible users,
                  subject to availability and applicable terms and conditions.
                  Before participating in any promotion, check the offer details
                  carefully.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                  <Link href={"/contact"} className="btn btn-secondary btn-md">
                    <Icon name="headset" /> Contact Support
                  </Link>
                </div>
              </div>

              {/* Center Column: 3D Gift on Glowing Pedestal */}
              <div className="lg:col-span-3 flex justify-center items-center py-6 lg:py-0">
                <div className="relative flex items-center justify-center w-full max-w-[280px] aspect-square">
                  <div className="pointer-events-none absolute inset-2 rounded-full bg-crimson/35 blur-2xl animate-pulse" />
                  <div className="pointer-events-none absolute bottom-1 h-16 w-56 rounded-full bg-crimson/60 blur-xl" />

                  <Image
                    src="/images/lucky6-new/gift.png"
                    alt="Promotions and gifts"
                    width={320}
                    height={320}
                    priority={false}
                    className="relative z-10 object-contain transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Right Column: 3x2 Grid with Red Glowing Squares + Text */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-5">
                  {/* <span className="h-5 w-1 rounded-full bg-crimson shadow-[0_0_8px_rgba(228,6,59,0.8)]" /> */}
                  <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    IMPORTANT INFORMATION MAY{" "}
                    <span className="text-crimson">INCLUDE:</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {bonusPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="group flex flex-col items-center text-center justify-between rounded-2xl border border-white/10 bg-[#161822]/80 p-4 min-h-[140px] transition-all duration-300 hover:-translate-y-1 hover:border-crimson/60 hover:bg-[#1a1d2a] hover:shadow-[0_10px_25px_-5px_rgba(228,6,59,0.3)]"
                    >
                      {/* Feature Icon with glowing 3D red gradient square */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF2E5D] via-[#E4063B] to-[#9E0022] border border-white/20 text-white shadow-[0_8px_20px_-4px_rgba(228,6,59,0.6)] group-hover:scale-110 transition-transform duration-300">
                        <Icon
                          name={point.icon}
                          className="text-xl drop-shadow"
                        />
                      </div>
                      <span className="mt-3 text-xs font-semibold text-white/90 group-hover:text-white transition-colors leading-snug">
                        {point.text}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2.5 text-xs text-white/60">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-crimson/25 border border-crimson/40 text-crimson font-bold text-[10px]">
                    !
                  </span>
                  <span className="leading-relaxed">
                    Promotional offers should always be presented according to
                    their actual availability and published terms.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Lucky 6 Deposits, Payments and Withdrawals ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Financial Transactions</p>
            <h2 className="t-h2 mt-4">
              Lucky 6 Deposits, Payments and{" "}
              <span className="text-gold-grad">Withdrawals</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Understanding the payment process is important when using an
              online gaming platform. Betwin provides payment information
              through its platform, where visitors can review the available
              methods and applicable transaction conditions.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* Card 1: Deposits and Payment Options */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#181922] via-[#121319] to-[#0c0d12] p-8 sm:p-10 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-crimson/50">
              {/* Top ambient highlight */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-crimson/15 blur-3xl" />

              <div>
                {/* Header with 3D glowing badge */}
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF2E5D] via-[#E4063B] to-[#9E0022] border border-white/20 text-white shadow-[0_12px_28px_-8px_rgba(228,6,59,0.7)] group-hover:scale-105 transition-transform duration-300">
                    <Icon name="wallet" className="text-2xl drop-shadow-md" />
                  </div>
                  <div>
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-crimson">
                      FAST &amp; SECURE
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                      Deposits and Payment Options
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm text-white/75 leading-relaxed">
                  Before making a deposit, check the supported payment methods
                  and transaction requirements displayed on Betwin.
                </p>

                {/* 3D Showcase Image */}
                <div className="relative my-7 aspect-[16/10] w-full overflow-hidden rounded-2xl flex items-center justify-center p-4">
                  <div className="pointer-events-none absolute inset-4 rounded-full bg-crimson/20 blur-2xl" />
                  <Image
                    src="/images/lucky6-new/d.png"
                    alt="Deposits and Payment Options"
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
                  />
                </div>

                {/* Checklist Section */}
                <div className="space-y-3">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-crimson">
                    Important details to review include:
                  </p>

                  <div className="space-y-2.5">
                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-crimson/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-crimson/20 border border-crimson/40 text-crimson group-hover/item:scale-110 group-hover/item:bg-crimson group-hover/item:text-white transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Available deposit methods.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-crimson/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-crimson/20 border border-crimson/40 text-crimson group-hover/item:scale-110 group-hover/item:bg-crimson group-hover/item:text-white transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Minimum and maximum deposit limits.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-crimson/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-crimson/20 border border-crimson/40 text-crimson group-hover/item:scale-110 group-hover/item:bg-crimson group-hover/item:text-white transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Payment processing conditions.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-crimson/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-crimson/20 border border-crimson/40 text-crimson group-hover/item:scale-110 group-hover/item:bg-crimson group-hover/item:text-white transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">Account requirements.</span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-crimson/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-crimson/20 border border-crimson/40 text-crimson group-hover/item:scale-110 group-hover/item:bg-crimson group-hover/item:text-white transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Applicable transaction fees, if any.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Note */}
              <div className="mt-7 rounded-2xl border border-crimson/30 bg-crimson/10 p-4 text-xs sm:text-sm text-white/90 flex items-center gap-3 shadow-md">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-crimson text-white font-bold text-xs shadow-sm">
                  ✓
                </span>
                <span className="leading-relaxed">
                  Always confirm that a payment has been successfully processed
                  before using your account balance.
                </span>
              </div>
            </div>

            {/* Card 2: Withdrawals and Account Payments */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#181922] via-[#121319] to-[#0c0d12] p-8 sm:p-10 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-gold/50 ">
              {/* Top ambient highlight */}
              {/* <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="pointer-events-none absolute -left-12 -top-12 h-64 w-64 rounded-full bg-gold/15 blur-3xl" /> */}

              <div>
                {/* Header with 3D glowing badge */}
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E5C07B] via-[#C9A96E] to-[#997A44] border border-white/20 text-black shadow-[0_12px_28px_-8px_rgba(212,175,55,0.7)] group-hover:scale-105 transition-transform duration-300">
                    <Icon
                      name="arrow-right"
                      className="text-2xl drop-shadow-md"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                      Withdrawals and Account Payments
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm text-white/75 leading-relaxed">
                  If you request a withdrawal, follow the instructions available
                  on the platform. Withdrawal processing may depend on account
                  verification, the selected payment method and applicable
                  terms.
                </p>

                {/* 3D Showcase Image */}
                <div className="relative my-7 aspect-[16/10] w-full overflow-hidden flex items-center justify-center p-4">
                  <div className="pointer-events-none absolute inset-4 rounded-full bg-gold/20 blur-2xl" />
                  <Image
                    src="/images/lucky6-new/w.png"
                    alt="Withdrawals and Account Payments"
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Checklist Section */}
                <div className="space-y-3">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
                    Review the following details:
                  </p>

                  <div className="space-y-2.5">
                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gold/20 border border-gold/40 text-gold group-hover/item:scale-110 group-hover/item:bg-gold group-hover/item:text-black transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Withdrawal eligibility.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gold/20 border border-gold/40 text-gold group-hover/item:scale-110 group-hover/item:bg-gold group-hover/item:text-black transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Minimum and maximum withdrawal limits.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gold/20 border border-gold/40 text-gold group-hover/item:scale-110 group-hover/item:bg-gold group-hover/item:text-black transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Required account verification.
                      </span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gold/20 border border-gold/40 text-gold group-hover/item:scale-110 group-hover/item:bg-gold group-hover/item:text-black transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">Processing times.</span>
                    </div>

                    <div className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs sm:text-sm text-white/90 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.08] hover:shadow-md">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gold/20 border border-gold/40 text-gold group-hover/item:scale-110 group-hover/item:bg-gold group-hover/item:text-black transition-all duration-300">
                        <Icon name="check" className="text-sm font-bold" />
                      </div>
                      <span className="font-medium">
                        Applicable withdrawal conditions.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Note */}
              <div className="mt-7 rounded-2xl border border-gold/30 bg-gold/10 p-4 text-xs sm:text-sm text-white/90 flex items-center gap-3 shadow-md">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-black font-bold text-xs shadow-sm">
                  ℹ
                </span>
                <span className="leading-relaxed">
                  For the latest information, refer to the payment terms
                  displayed on Betwin.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Explore More Online Games on Betwin ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Game Catalogue</p>
            <h2 className="t-h2 mt-4">
              Explore More Online Games on{" "}
              <span className="text-gold-grad">Betwin</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Lucky 6 is one of the gaming options available on Betwin. Visitors
              can also explore other gaming categories based on their interests.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {moreGames.map((game, idx) => (
              <Link
                key={idx}
                href={game.href}
                className="group relative flex flex-col justify-start rounded-3xl bg-[#14161c] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#181a22] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)]"
              >
                {/* 3D Visual floating directly on top with enlarged showcase size */}
                <div className="relative h-48 sm:h-56 w-full flex items-center justify-center overflow-visible">
                  <div className="pointer-events-none absolute inset-2 rounded-full bg-white/[0.03] blur-xl" />
                  <Image
                    src={game.img}
                    alt={game.title}
                    fill
                    className="object-contain transition-transform duration-500 scale-110 sm:scale-115 group-hover:scale-125 drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)]"
                  />
                </div>

                {/* Content block: Uppercase bold title + clean body */}
                <div className="mt-5">
                  <h3 className="font-display text-lg font-black tracking-wide uppercase text-white group-hover:text-gold transition-colors duration-300">
                    {game.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-white/70 leading-relaxed">
                    {game.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={getRouteUrl("games")}
              className="btn btn-primary shadow-glow-sm"
            >
              <Icon name="gamepad-2" /> Explore More Games on Betwin
            </Link>
          </div>
        </div>
      </section>

      {/* ── 10. Why Explore Lucky 6 Through Betwin.co.na? ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Why Betwin</p>
            <h2 className="t-h2 mt-4">
              Why Explore Lucky 6 Through{" "}
              <span className="text-gold-grad">Betwin.co.na?</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Looking for Lucky 6 Game Namibia? Betwin brings Lucky 6 together
              with other online gaming categories through one platform. Here are
              some features visitors can explore:
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map((card, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#18181f]/90 via-[#101014]/90 to-[#0c0c0e]/95 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-crimson/50 hover:shadow-[0_16px_36px_-8px_rgba(228,6,59,0.25)] flex flex-col justify-between min-h-[380px] sm:min-h-[410px]"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="relative h-52 sm:h-60 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.04] to-black/60 border border-white/5">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 px-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-gold transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs text-white/70 max-w-xl mx-auto">
            <p>
              Explore the platform and review the applicable rules and
              conditions before participating.
            </p>
            <div className="mt-5">
              <Link
                href="https://betwin.co.na/"
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="arrow-right" /> Visit Betwin
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. Frequently Asked Questions About Lucky 6 Game Namibia ── */}
      <section id="faq" className="section bg-deep section-deferred">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div
            data-reveal="left"
            className="reveal lg:sticky lg:top-28 lg:self-start"
          >
            <p className="eyebrow"># Frequently Asked Questions</p>
            <h2 className="t-h2 mt-4">
              Frequently Asked Questions About{" "}
              <span className="text-gold-grad">Lucky 6 Game Namibia</span>
            </h2>
            <p className="t-lead mt-5">
              Find answers to the most common questions about playing Lucky 6
              online in Namibia. If you need further assistance, our support
              team is ready to help.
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
                  Our live assistance team is available around the clock.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm mt-4">
                  Contact Support{" "}
                  <Icon name="arrow-right" className="icon-arrow" />
                </Link>
              </div>
            </div>
          </div>

          <div className="reveal" data-reveal="right">
            <AccordionFaq items={luckyFaqs} idPrefix="lucky6-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
