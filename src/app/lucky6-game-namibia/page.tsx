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
    img: "/images/lucky6/step1.jpg",
  },
  {
    step: "STEP 02",
    title: "Select the registration option.",
    desc: "Select the registration option provided on the Betwin platform.",
    img: "/images/lucky6/step2.png",
  },
  {
    step: "STEP 03",
    title: "Enter the information requested in the registration form.",
    desc: "Fill in the required information requested in the registration form.",
    img: "/images/lucky6/step3.png",
  },
  {
    step: "STEP 04",
    title: "Complete any required verification.",
    desc: "Follow the verification steps provided on the platform.",
    img: "/images/lucky6/step4.png",
  },
  {
    step: "STEP 05",
    title: "Read and accept the applicable terms and conditions.",
    desc: "Review and accept the applicable terms and conditions before proceeding.",
    img: "/images/lucky6/step5.png",
  },
  {
    step: "STEP 06",
    title: "Log in to your account and explore the available games.",
    desc: "Log in to your account and explore Lucky 6 and other available games across the platform.",
    img: "/images/lucky6/step6.png",
  },
];

const bonusPoints = [
  "Eligibility requirements.",
  "Minimum qualifying deposits.",
  "Bonus amounts and applicable limits.",
  "Wagering requirements, where applicable.",
  "Promotion validity periods.",
  "Withdrawal restrictions and other conditions.",
];

const moreGames = [
  {
    title: "Aviator Game",
    desc: "Aviator is a crash-style game featuring a rising multiplier and a cash-out decision during each round. Learn how the game works and review its rules before participating.",
    img: "/images/lucky6/aviator_3d.png",
    href: "/games#crash-games",
  },
  {
    title: "Online Slots",
    desc: "Explore different slot games with individual themes, symbols and gameplay features. Each game has its own rules and payout structure.",
    img: "/images/lucky6/slots_3d.png",
    href: "/slot-games-namibia",
  },
  {
    title: "Online Bingo",
    desc: "Bingo features a number-matching format in which players follow the numbers called during a game. Explore the available bingo games and understand their instructions.",
    img: "/images/lucky6/bingo_3d.png",
    href: "/bingo-games-namibia",
  },
  {
    title: "Blackjack",
    desc: "Blackjack is a card-based casino game with its own rules and gameplay format. Learn about card values, game objectives and applicable conditions.",
    img: "/images/lucky6/blackjack_3d.png",
    href: "/games#table-games",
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

              <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-black/60 shadow-2xl backdrop-blur-sm">
                <Image
                  src="/images/lucky6/lucky6_luxury_showcase.png"
                  width={1376}
                  height={768}
                  unoptimized
                  loading="lazy"
                  alt="Lucky 6 numbers and draw experience"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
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

            <div className="mt-5 space-y-3">
              <div className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-3.5 transition-all duration-300 hover:border-crimson/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-crimson/5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/20 to-gold/10 border border-crimson/30 text-crimson group-hover:scale-105 group-hover:border-crimson/60 group-hover:text-gold transition-all duration-300">
                  <Icon name="gamepad-2" className="text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                    Number-Based Gameplay:
                  </span>{" "}
                  <span className="text-xs text-white/75 leading-relaxed">
                    Learn about the numbers and selections used in the game.
                  </span>
                </div>
              </div>

              <div className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-3.5 transition-all duration-300 hover:border-crimson/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-crimson/5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/20 to-gold/10 border border-crimson/30 text-crimson group-hover:scale-105 group-hover:border-crimson/60 group-hover:text-gold transition-all duration-300">
                  <Icon name="sparkles" className="text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                    Game Colours:
                  </span>{" "}
                  <span className="text-xs text-white/75 leading-relaxed">
                    Understand the colours displayed in the game and their meanings.
                  </span>
                </div>
              </div>

              <div className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-3.5 transition-all duration-300 hover:border-crimson/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-crimson/5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/20 to-gold/10 border border-crimson/30 text-crimson group-hover:scale-105 group-hover:border-crimson/60 group-hover:text-gold transition-all duration-300">
                  <Icon name="wallet" className="text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                    Betting Options:
                  </span>{" "}
                  <span className="text-xs text-white/75 leading-relaxed">
                    Explore the available selections and applicable betting conditions.
                  </span>
                </div>
              </div>

              <div className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-3.5 transition-all duration-300 hover:border-crimson/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-crimson/5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/20 to-gold/10 border border-crimson/30 text-crimson group-hover:scale-105 group-hover:border-crimson/60 group-hover:text-gold transition-all duration-300">
                  <Icon name="trophy" className="text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                    Game Results:
                  </span>{" "}
                  <span className="text-xs text-white/75 leading-relaxed">
                    Follow the results and understand how outcomes are displayed.
                  </span>
                </div>
              </div>

              <div className="group relative flex items-start gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-3.5 transition-all duration-300 hover:border-crimson/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-crimson/5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/20 to-gold/10 border border-crimson/30 text-crimson group-hover:scale-105 group-hover:border-crimson/60 group-hover:text-gold transition-all duration-300">
                  <Icon name="shield-check" className="text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                    Game Instructions:
                  </span>{" "}
                  <span className="text-xs text-white/75 leading-relaxed">
                    Review the official rules before participating.
                  </span>
                </div>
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

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howToSteps.map((item, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-crimson/50 hover:shadow-xl hover:shadow-crimson/10 flex flex-col justify-between"
              >
                {/* Glowing top line accent on hover */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-crimson to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                
                {/* Subtle watermark step number behind */}
                <div className="pointer-events-none absolute -bottom-3 -right-2 select-none font-display text-6xl font-black text-white/[0.03] transition-colors duration-300 group-hover:text-crimson/[0.07]">
                  {item.step}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-crimson/30 bg-crimson/10 px-2.5 py-1 font-display text-[11px] font-bold tracking-wider text-crimson group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold transition-colors duration-300">
                      STEP {item.step}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-white/60 group-hover:border-crimson/40 group-hover:bg-crimson/20 group-hover:text-white transition-all duration-300">
                      <Icon name={item.icon} className="text-sm" />
                    </div>
                  </div>

                  <h4 className="font-display text-sm font-bold text-white mt-4 group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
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

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guideCards.map((card, idx) => (
              <div
                key={idx}
                className="glass group overflow-hidden rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 reveal flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-crimson-deep/60">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-white mt-4">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Lucky 6 Game Rules, Numbers and Winning Combinations ── */}
      <section id="rules" className="section section-deferred">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 reveal" data-reveal="left">
              <span className="tag">
                <Icon name="shield-check" /> # Game Rules &amp; Odds
              </span>
              <h2 className="t-h2 mt-4">
                Lucky 6 Game Rules, Numbers and{" "}
                <span className="text-gold-grad">Winning Combinations</span>
              </h2>
              <p className="t-body mt-4 leading-relaxed">
                Before playing Lucky 6, it is important to understand the rules
                and conditions that determine how the game operates.
              </p>
              <p className="t-body mt-3 leading-relaxed">
                The game rules explain how number selections work, which betting
                options are available and how outcomes are determined. They also
                provide information about applicable odds, payout conditions and
                other game requirements.
              </p>

              <div className=" mt-8">
                <Image
                  src="/images/lucky6/rules_lucky6_banner.png"
                  width={480}
                  height={320}
                  loading="lazy"
                  alt="Lucky 6 rules and numbers"
                />
              </div>
            </div>

            <div className="lg:col-span-7 reveal" data-reveal="right">
              <p className="eyebrow text-gold">
                Consider the following points when reviewing the rules:
              </p>
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {rulesPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="glass p-4 rounded-xl flex items-start gap-3 border border-white/10"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gold/15 font-display text-xs font-bold text-gold">
                      0{idx + 1}
                    </span>
                    <p className="text-xs text-white/85 leading-normal mt-0.5">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-gold/30 bg-crimson-deep/40 p-4 text-xs text-white/85">
                Every selection has to be evaluated according to the official
                game rules. No number, colour or betting method can guarantee a
                winning result.
              </div>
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
                className="glass group overflow-hidden rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 reveal"
              >
                <div className="relative h-44 w-full overflow-hidden rounded-xl bg-crimson-deep/60">
                  <Image
                    src={c.img}
                    alt={c.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-gold/90 px-2 py-0.5 font-display text-[11px] font-bold text-black">
                    {c.step}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-sm font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {c.desc}
                  </p>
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
          <div className="glass p-8 sm:p-12 reveal border-gold/30">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="tag">
                  <Icon name="sparkles" /> # Player Rewards
                </span>
                <h2 className="t-h2 mt-3">
                  Bonuses and <span className="text-gold-grad">Promotions</span>
                </h2>
                <p className="t-body mt-4 text-sm sm:text-base leading-relaxed text-white/85">
                  Betwin may feature promotional offers for eligible users,
                  subject to availability and applicable terms and conditions.
                </p>
                <p className="t-body mt-2 text-sm sm:text-base leading-relaxed text-white/85">
                  Before participating in any promotion, check the offer details
                  carefully. Important information may include:
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {bonusPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-xs text-white/80"
                    >
                      <Icon name="check" className="text-gold shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs text-muted">
                  Promotional offers should always be presented according to
                  their actual availability and published terms.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href={getRouteUrl("register")}
                    className="btn btn-primary shadow-glow-sm"
                  >
                    <Icon name="arrow-right" /> Check Current Offers
                  </Link>
                  <Link href={"/contact"} className="btn btn-secondary">
                    <Icon name="headset" /> Contact Support
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <div className="relative h-48 w-48">
                  <Image
                    src="/images/lucky6/promo_gift.png"
                    alt="Promotions and gifts"
                    fill
                    className="object-contain drop-shadow-2xl"
                  />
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

          <div className="mt-12 space-y-12">
            {/* Deposits Row */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="reveal" data-reveal="left">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name="wallet" />
                  </div>
                  <h3 className="t-h3">Deposits and Payment Options</h3>
                </div>
                <p className="t-body !text-sm text-white/80">
                  Before making a deposit, check the supported payment methods
                  and transaction requirements displayed on Betwin.
                </p>
                <p className="mt-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
                  Important details to review include:
                </p>
                <ul className="mt-3 space-y-2 text-xs text-white/80">
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Available deposit methods.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Minimum
                    and maximum deposit limits.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Payment
                    processing conditions.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Account
                    requirements.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Applicable transaction fees, if any.
                  </li>
                </ul>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-white/80">
                  Always confirm that a payment has been successfully processed
                  before using your account balance.
                </div>
              </div>

              <div className="reveal" data-reveal="right">
                <div className="">
                  <Image
                    src="/images/lucky6/deposit.png"
                    alt="Deposits and Payment Options"
                    width={480}
                    height={360}
                    className="w-full object-contain"
                  />
                  <span className="tag">
                    <Icon name="wallet" /> Instant Top-Up
                  </span>
                </div>
              </div>
            </div>

            {/* Withdrawals Row */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="reveal order-2 lg:order-1" data-reveal="left">
                <div className="">
                  <Image
                    src="/images/lucky6/withdraw.png"
                    alt="Withdrawals and Account Payments"
                    width={480}
                    height={360}
                    className="w-full object-contain"
                  />
                  <span className="tag">
                    <Icon name="arrow-right" /> Rapid Cashouts
                  </span>
                </div>
              </div>

              <div className="reveal order-1 lg:order-2" data-reveal="right">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name="arrow-right" />
                  </div>
                  <h3 className="t-h3">Withdrawals and Account Payments</h3>
                </div>
                <p className="t-body !text-sm text-white/80">
                  If you request a withdrawal, follow the instructions available
                  on the platform. Withdrawal processing may depend on account
                  verification, the selected payment method and applicable
                  terms.
                </p>
                <p className="mt-4 font-display text-xs font-semibold uppercase tracking-wider text-white">
                  Review the following details:
                </p>
                <ul className="mt-3 space-y-2 text-xs text-white/80">
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Withdrawal eligibility.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Minimum
                    and maximum withdrawal limits.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Required account verification.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Processing times.
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Applicable withdrawal conditions.
                  </li>
                </ul>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-white/80">
                  For the latest information, refer to the payment terms
                  displayed on Betwin.
                </div>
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
              <div
                key={idx}
                className="glass group overflow-hidden rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 reveal flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-crimson-deep/60">
                    <Image
                      src={game.img}
                      alt={game.title}
                      fill
                      className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mt-4">
                    {game.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {game.desc}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={game.href}
                    className="btn btn-secondary w-full text-xs justify-center"
                  >
                    Play {game.title}
                  </Link>
                </div>
              </div>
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
                className="glass group overflow-hidden rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 reveal"
              >
                <div className="relative h-44 w-full overflow-hidden rounded-xl bg-crimson-deep/60">
                  <Image
                    src={card.img}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-md bg-gold/90 px-2 py-0.5 font-display text-[10px] font-bold text-black uppercase">
                    {card.tag}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-sm font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {card.desc}
                  </p>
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
