import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { CtaSection } from "@/components/sections/CtaSection";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl } from "@/data/site";
import type { IconName } from "@/data/site";

export const metadata: Metadata = {
  title: "Play Bingo Games Online in Namibia | Betwin",
  description:
    "Play Bingo Games Online in Namibia with Betwin. Enjoy exciting bingo games, simple gameplay, and a smooth online experience across your preferred devices.",
  keywords: [
    "Bingo Games Online in Namibia",
    "Play Bingo Online Namibia",
    "Real Money Bingo Namibia",
    "Online Bingo Namibia",
    "Best Bingo Games Namibia",
  ],
  alternates: { canonical: "/bingo-games-namibia" },
};

interface AdvantageItem {
  icon: IconName;
  title: string;
  desc: string;
}

const advantages: AdvantageItem[] = [
  {
    icon: "sparkles",
    title: "CONVENIENT ACCESS",
    desc: "You can explore supported games without travelling to a physical bingo venue.",
  },
  {
    icon: "layout-grid",
    title: "MULTIPLE WAYS TO PLAY",
    desc: "Different bingo formats can provide different card layouts, number ranges and winning conditions.",
  },
  {
    icon: "smartphone",
    title: "DEVICE FLEXIBILITY",
    desc: "Where supported, you can access online bingo through a desktop, tablet or smartphone.",
  },
  {
    icon: "compass",
    title: "EASY GAME DISCOVERY",
    desc: "The online platform allows you to browse available options before deciding which game to explore.",
  },
  {
    icon: "wallet",
    title: "DIGITAL ACCOUNT MANAGEMENT",
    desc: "Your gaming account provides a central place for supported gaming and transaction functions.",
  },
  {
    icon: "shield-check",
    title: "FLEXIBLE ONLINE EXPERIENCE",
    desc: "You can access supported games when they are available to you instead of depending on the opening hours of a physical venue.",
  },
];

const bingoFormats = [
  {
    title: "75-Ball Bingo",
    desc: "75-ball bingo uses numbers from 1 to 75 and is commonly associated with a five-by-five card. The winning objective can vary depending on the game—check whether it requires a particular line, pattern or combination. A familiar choice for grid-based bingo lovers.",
    img: "/images/bingo/bingo_75.jpg",
    badge: "5x5 Grid",
  },
  {
    title: "90-Ball Bingo",
    desc: "90-ball bingo uses numbers from 1 to 90 and traditionally uses a ticket containing three rows. The format can involve different winning stages depending on the rules. Check the ticket layout and winning requirements displayed by the platform.",
    img: "/images/bingo/bingo_90.jpg",
    badge: "3 Rows",
  },
  {
    title: "Other Bingo Variations",
    desc: "Online bingo does not have to follow only one format. Some games introduce alternative card designs, number ranges, patterns, visual interfaces or gameplay features, offering diverse options with distinct game rules.",
    img: "/images/bingo/bingo_other.jpg",
    badge: "Varied Formats",
  },
];

const mobileFeatures = [
  {
    title: "Sign In to Your Account",
    desc: "Quickly and securely access your gaming profile using your verified credentials on mobile.",
    icon: "log-in" as const,
  },
  {
    title: "Browse Bingo Games",
    desc: "Explore all supported bingo games and rooms directly from your mobile browser.",
    icon: "gamepad-2" as const,
  },
  {
    title: "View Game Details",
    desc: "Inspect individual game rules, ticket structures, limits, and winning conditions on screen.",
    icon: "circle-help" as const,
  },
  {
    title: "Access Your Bingo Card",
    desc: "Display and view your active bingo cards and tickets clearly on your phone or tablet.",
    icon: "layout-grid" as const,
  },
  {
    title: "Follow Called Numbers",
    desc: "Watch numbers drawn in real time with clear visual highlights on your digital ticket.",
    icon: "circle-dot" as const,
  },
  {
    title: "Review Account Information",
    desc: "Monitor your account balances, activity history, and settings from a single view.",
    icon: "wallet" as const,
  },
  {
    title: "Manage Account Functions",
    desc: "Handle supported deposit methods, withdrawal requests, and player account services on mobile.",
    icon: "shield-check" as const,
  },
  {
    title: "24/7 Mobile Support",
    desc: "Get instant assistance via live chat or WhatsApp whenever you need guidance on your mobile device.",
    icon: "headset" as const,
  },
];

const registerSteps = [
  {
    step: "01",
    title: "Visit Betwin.co.na",
    desc: "Open the official Betwin website using a supported device and browser.",
    icon: "compass" as const,
  },
  {
    step: "02",
    title: "Open Registration Option",
    desc: "Select the registration or sign-up option provided on the platform.",
    icon: "user-plus" as const,
  },
  {
    step: "03",
    title: "Complete Your Information",
    desc: "Enter the details requested during registration. Ensure information is accurate and verified.",
    icon: "shield-check" as const,
  },
  {
    step: "04",
    title: "Create Account Credentials",
    desc: "Set up the required login information and create a secure personal password.",
    icon: "key-round" as const,
  },
  {
    step: "05",
    title: "Complete Verification",
    desc: "If additional verification is requested, complete the one-time authentication steps.",
    icon: "circle-check" as const,
  },
  {
    step: "06",
    title: "Review the Terms",
    desc: "Review the applicable account rules, responsible gaming terms, and payment conditions.",
    icon: "circle-help" as const,
  },
  {
    step: "07",
    title: "Access the Bingo Rooms",
    desc: "Sign in to your fresh dashboard and explore the active bingo rooms ready to join.",
    icon: "gamepad-2" as const,
  },
];

const loginSteps = [
  {
    step: "01",
    title: "Open Betwin.co.na",
    desc: "Visit the official Betwin platform using your preferred mobile or desktop browser.",
  },
  {
    step: "02",
    title: "Select Login or Sign In",
    desc: "Click on the Login button located at the top navigation bar.",
  },
  {
    step: "03",
    title: "Enter Your Registered Credentials",
    desc: "Provide your registered phone number or email and your secure password.",
  },
  {
    step: "04",
    title: "Complete Security Verification",
    desc: "Follow instant on-screen 2FA or security prompts if requested.",
  },
  {
    step: "05",
    title: "Access Your Account & Wallet",
    desc: "View your personal dashboard, balance, deposit options, and active session.",
  },
  {
    step: "06",
    title: "Navigate to Available Bingo Games",
    desc: "Jump straight into live bingo rooms, select tickets, and start playing.",
  },
];

const choosingCriteria = [
  {
    title: "Check the Number Range",
    desc: "Understand which numbers can appear during the game (e.g. 1-75 or 1-90).",
    icon: "circle-dot" as const,
  },
  {
    title: "Understand the Card",
    desc: "Look at how the numbers are arranged on the ticket, card grid, or speed matrix.",
    icon: "layout-grid" as const,
  },
  {
    title: "Check the Winning Pattern",
    desc: "Know what needs to be completed for a winning result (line, pattern, or full house).",
    icon: "trophy" as const,
  },
  {
    title: "Review the Entry Conditions",
    desc: "If the game requires ticket purchase, understand the price tiers before confirming.",
    icon: "wallet" as const,
  },
  {
    title: "Consider Your Device",
    desc: "Ensure seamless mobile or desktop responsiveness for fast real-time calls.",
    icon: "smartphone" as const,
  },
  {
    title: "Read the Game Rules",
    desc: "Check RTP percentages, extra ball options, jackpot conditions, and round limits.",
    icon: "shield-check" as const,
  },
];

const comparisonRows = [
  {
    feature: "Access",
    online: "Accessed through a digital device",
    traditional: "Played at a physical venue",
  },
  {
    feature: "Card / Ticket",
    online: "Digital card or ticket",
    traditional: "Physical card or ticket",
  },
  {
    feature: "Number Calling",
    online: "Numbers displayed electronically",
    traditional: "Numbers announced at the venue",
  },
  {
    feature: "Participation",
    online: "Account-based access",
    traditional: "Venue-based participation",
  },
  {
    feature: "Mobility",
    online: "Mobile access may be available",
    traditional: "Requires physical attendance",
  },
  {
    feature: "Payments",
    online: "Digital transaction options may be available",
    traditional: "Payment depends on the venue",
  },
];

const whyBetwinCards = [
  {
    title: "Convenient Online Access",
    desc: "Online bingo allows you to explore supported games from a compatible device rather than travelling to a physical bingo venue.",
  },
  {
    title: "Different Bingo Options",
    desc: "The available selection may include different bingo formats and game styles. Review options and choose based on rules and format.",
  },
  {
    title: "Mobile-Friendly Experience",
    desc: "Where mobile access is supported, you can use a smartphone or tablet to browse the bingo section, view game information and play.",
  },
  {
    title: "Easy Game Discovery",
    desc: "The online platform brings game information together in one place, making it easier to compare available options before selecting.",
  },
  {
    title: "Account Management",
    desc: "Your Betwin account provides access to supported gaming and account functions from one place, including transaction functions.",
  },
  {
    title: "Flexible Digital Experience",
    desc: "Online bingo gives you the flexibility to access supported games when they are available instead of depending on venue opening hours.",
  },
];

const bingoFaqs = [
  {
    q: "Where can I play online bingo games available in Namibia?",
    a: "You can explore Bingo Games Online in Namibia through online gaming platforms that accept eligible players from Namibia. Betwin.co.na provides access to available gaming options, including bingo where supported. Game availability and eligibility can vary, so check the current Betwin platform before registering or playing.",
  },
  {
    q: "Where can I find live bingo events in Windhoek?",
    a: "Live bingo events in Windhoek are separate from online bingo. Physical events may be organised by venues or event providers in the city. If you prefer a digital option, you can Play Bingo Online Namibia through an eligible online platform instead of attending a physical venue.",
  },
  {
    q: "What are the top bingo platforms offering games for players in Namibia?",
    a: "There is no single platform that will be the right choice for everyone. When comparing bingo platforms, consider game selection, accessibility, mobile compatibility, payment options, account requirements, terms and responsible-gaming information. Players should confirm that Namibia is supported before registering or depositing.",
  },
  {
    q: "Are there any mobile applications for playing bingo available in Namibia?",
    a: "Mobile bingo access depends on the operator's current services. If you are searching for a bingo app, check the official operator website to determine whether a dedicated application is currently available. Where supported, players may also be able to access bingo through a mobile browser.",
  },
  {
    q: "Are there mobile apps providing bingo games tailored for Namibian users?",
    a: "Some gaming operators may provide mobile access for eligible players in Namibia. However, the availability of specific applications can change. Always check the official platform and use only an authorised access method rather than downloading applications from unknown sources.",
  },
  {
    q: "What are the regulations for operating bingo halls in Namibia?",
    a: "Bingo and other gambling activities can be subject to Namibian licensing and regulatory requirements. Namibia's Ministry responsible for gaming states that casino and gambling-house activities are governed by the Casinos and Gambling Houses Act, while its current information also references the country's gaming and entertainment regulatory framework. Businesses intending to operate bingo facilities should verify the latest requirements with the relevant Namibian authorities.",
  },
  {
    q: "Can I find bingo websites with Namibian payment options?",
    a: "Payment options depend on the individual operator and the services currently available to eligible Namibian users. Before depositing, check the platform's current payment information, including supported methods, transaction limits, verification requirements and withdrawal conditions.",
  },
  {
    q: "How can I purchase bingo cards and daubers for an event in Namibia?",
    a: "Physical bingo cards and daubers are intended for offline bingo events and are different from Bingo Games Online in Namibia. For a physical event, these supplies can be obtained through suitable stationery, event-supply or gaming-supply businesses in Namibia.",
  },
  {
    q: "Which companies operate bingo games legally in Namibia?",
    a: "The legality of operating bingo or other gambling activities depends on the applicable Namibian legislation, licensing requirements and regulatory framework. Namibia's government provides information on gaming regulation and licensing, including the Casinos and Gambling Houses framework. Operators and businesses should verify their current legal requirements with the relevant authorities.",
  },
  {
    q: "Which online bingo platforms accept players from Namibia?",
    a: "Player acceptance differs between operators. If you want to Play Bingo Online Namibia, check the operator's current eligibility information and confirm that Namibia is supported before registering, depositing or participating.",
  },
];

export default function BingoGamesNamibiaPage() {
  return (
    <>
      {/* ── 1. Hero Section ── */}
      <section className="page-hero">
        <div className="hero-lighting" />

        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              {/* <Breadcrumb items={[{ label: "Bingo Games Namibia" }]} /> */}
              <span className="tag mt-4">
                <Icon name="circle-dot" /> # Online Bingo Entertainment
              </span>
              <h1 className="t-page mt-4">
                Play Bingo Online{" "}
                <span className="text-gold-grad text-glow">Namibia</span> with
                Betwin
              </h1>
              <p className="t-lead mt-5 max-w-xl text-white/90">
                Looking for a convenient way to enjoy bingo online? Bingo Games
                Online in Namibia bring the familiar number-matching experience
                to a digital platform, allowing eligible players to explore
                available games through a compatible phone, tablet or computer.
              </p>
              <p className="t-body mt-3 text-white/80 max-w-xl">
                Betwin.co.na provides an online gaming environment where players
                can browse the available bingo options, review game information
                and choose a suitable game before participating. Start by
                creating an account or signing in, check individual game rules,
                and choose your game responsibly.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={getRouteUrl("register")}
                  className="btn btn-primary shadow-glow-sm"
                >
                  <Icon name="arrow-right" /> Join Bingo Rooms
                </Link>
                <Link href="#formats" className="btn btn-secondary">
                  <Icon name="layout-grid" /> View Bingo Formats
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="about-showcase">
                {/* <div className="about-floor" /> */}
                <Image
                  src="/images/bingo-new/11.png"
                  alt="Bingo Games Online in Namibia"
                  width={520}
                  height={520}
                  priority
                  className="hero-cutout drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Explore Bingo Games Online in Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[560px]">
              {/* Ambient glows */}
              <div
                className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-crimson/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/15 blur-2xl"
                aria-hidden="true"
              />

              {/* Decorative ring */}
              {/* <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/5"
                aria-hidden="true"
              /> */}

              <Image
                src="/images/bingo-new/22.png"
                width={580}
                height={480}
                loading="lazy"
                alt="Online bingo entertainment"
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_32px_56px_rgba(0,0,0,0.95)] transition-transform duration-700 hover:scale-[1.04]"
              />

              {/* Floating badge — classic rooms */}
              <div className="absolute -bottom-4 left-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-4 py-2 text-xs font-semibold text-snow shadow-2xl backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson/80">
                  <Icon name="sparkles" className="h-3 w-3" />
                </span>
                Classic &amp; Modern Rooms
              </div>

              {/* Stat chip top-right */}
              <div className="absolute -top-3 right-6 z-20 flex items-center gap-2 rounded-full border border-gold/30 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="zap" className="h-3 w-3" /> Instant Play
              </div>
            </div>
          </div>

          {/* Content side */}
          <div data-reveal="right" className="reveal space-y-6">
            <div>
              <p className="eyebrow"># Game Exploration</p>
              <h2 className="t-h2 mt-2">
                Explore Bingo Games Online in{" "}
                <span className="text-gold-grad">Namibia</span>
              </h2>
            </div>

            <p className="t-body text-white/80 leading-relaxed">
              Online bingo combines a familiar game concept with the convenience
              of digital access. Instead of using a printed ticket at a physical
              venue, the bingo card or ticket is presented through the online
              game interface. Numbers are drawn during the round, and matching
              numbers are identified on the player&apos;s card according to the
              game&apos;s format.
            </p>

            <p className="t-body text-white/70 leading-relaxed !text-sm">
              The experience can differ from one bingo game to another — some
              use different number ranges, card designs or winning patterns,
              which is why checking individual game information is important
              before playing.
            </p>

            {/* What to look at — styled checklist cards */}
            <div>
              <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <span className="inline-block h-px w-5 bg-crimson rounded" />
                When exploring Bingo Games Online in Namibia, look at:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  "The type of bingo game",
                  "Number range",
                  "Card or ticket format",
                  "Winning requirements",
                  "Entry conditions",
                  "Game limits",
                  "Available features",
                  "Applicable account terms",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 text-xs font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-gold/30 hover:text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson/20 text-crimson">
                      <Icon name="check" className="h-3 w-3 text-gold" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-white/50 italic">
              Knowing these details beforehand gives you a clearer understanding
              of the game you are about to enter.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. A Digital Bingo Experience for Namibian Players ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content side */}
          <div data-reveal="left" className="reveal space-y-6">
            <div>
              <p className="eyebrow">Digital Evolution</p>
              <h2 className="t-h2 mt-2">
                A Digital Bingo Experience for{" "}
                <span className="text-gold-grad">Namibian Players</span>
              </h2>
            </div>

            <p className="t-body text-white/80 leading-relaxed">
              Traditional bingo is usually associated with a physical location,
              printed cards and manually marked numbers. Online bingo moves
              those elements onto a digital screen.
            </p>
            <p className="t-body text-white/70 leading-relaxed !text-sm">
              The basic concept remains easy to recognise: you select a game,
              receive or select the relevant ticket or card, follow the numbers
              drawn during the round, and check your card against the
              game&apos;s winning requirement.
            </p>

            {/* What you can view */}
            <div>
              <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <span className="inline-block h-px w-5 bg-crimson rounded" />
                Depending on the game, you may be able to view:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  "Your bingo card",
                  "Numbers being called",
                  "Game information",
                  "Winning conditions",
                  "Account details",
                  "Available playing options",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 text-xs font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-gold/30 hover:text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson/20">
                      <Icon name="check" className="h-3 w-3 text-gold" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="play" /> Start Playing Today
              </Link>
              <Link href="#formats" className="btn btn-secondary">
                <Icon name="layout-grid" /> View Formats
              </Link>
            </div>
          </div>

          {/* Image side */}
          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[560px]">
              <div
                className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-crimson/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/15 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo-new/33.png"
                width={580}
                height={480}
                loading="lazy"
                alt="Digital bingo experience"
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_32px_56px_rgba(0,0,0,0.95)] transition-transform duration-700 hover:scale-[1.04]"
              />
              {/* Live callouts badge */}
              <div className="absolute -bottom-4 right-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-4 py-2 text-xs font-semibold text-snow shadow-2xl backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
                </span>
                Live Callouts
              </div>

              {/* Top chip */}
              <div className="absolute -top-3 left-6 z-20 flex items-center gap-2 rounded-full border border-gold/30 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="shield-check" className="h-3 w-3" /> Secure & Fair
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Why Choose Online Bingo? ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Advantages</p>
            <h2 className="t-h2 mt-4">
              Why Choose <span className="text-gold-grad">Online Bingo?</span>
            </h2>
            <p className="t-lead mt-4">
              Online bingo appeals to players who enjoy straightforward
              number-based games but prefer digital access.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((adv, idx) => (
              <div key={idx} className="feature reveal" data-spotlight>
                <span className="feature-icon">
                  <Icon name={adv.icon} />
                </span>
                <h3 className="t-h3 mt-4">{adv.title}</h3>
                <p className="t-body mt-2 flex-1 !text-sm">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. How Bingo Works Online ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[560px]">
              {/* Multi-layered ambient lighting behind floating bingo artwork */}
              <div
                className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-crimson/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/15 blur-2xl"
                aria-hidden="true"
              />
              {/* <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/5"
                aria-hidden="true"
              /> */}

              <Image
                src="/images/bingo/6.png"
                width={580}
                height={480}
                loading="lazy"
                alt="How bingo works online"
                className="relative z-10 h-auto w-full object-contain transition-transform duration-700 hover:scale-[1.04]"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 left-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-4 py-2 text-xs font-semibold text-snow shadow-2xl backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson/80">
                  <Icon name="sparkles" className="h-3 w-3" />
                </span>
                Automated Mechanics
              </div>

              {/* Top stat chip */}
              <div className="absolute -top-3 right-6 z-20 flex items-center gap-2 rounded-full border border-gold/30 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="zap" className="h-3 w-3" /> Auto-Daub &amp; Draw
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal space-y-6">
            <div>
              <p className="eyebrow"># Game Mechanics</p>
              <h2 className="t-h2 mt-2">
                How Bingo Works <span className="text-gold-grad">Online</span>
              </h2>
            </div>

            <p className="t-body text-white/80 leading-relaxed">
              You do not need extensive experience to understand the basic idea
              behind online bingo. Once you open a game, the platform presents
              the relevant card or ticket and the information required to follow
              the round seamlessly.
            </p>

            {/* Step-by-step Interactive cards */}
            <div className="space-y-2.5">
              {[
                {
                  step: "01",
                  title: "Select a Game",
                  desc: "Browse available bingo rooms and choose a format that matches your preference.",
                  icon: "compass" as const,
                },
                {
                  step: "02",
                  title: "Read Game Rules",
                  desc: "Review number ranges, ticket pricing, pattern structures, and winning conditions.",
                  icon: "circle-help" as const,
                },
                {
                  step: "03",
                  title: "Enter the Round",
                  desc: "Pick your tickets or cards and join the upcoming draw session.",
                  icon: "play" as const,
                },
                {
                  step: "04",
                  title: "Follow the Draw & Matches",
                  desc: "RNG numbers are drawn; matches on your card are highlighted and automatically tracked.",
                  icon: "check" as const,
                },
                {
                  step: "05",
                  title: "Instant Results & Settlement",
                  desc: "When winning patterns occur, the round concludes and payouts settle instantaneously.",
                  icon: "trophy" as const,
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="group relative flex items-start gap-3.5 rounded-2xl border border-white/8 bg-surface/60 p-3.5 backdrop-blur-md transition-all duration-300 hover:border-gold/30 hover:bg-surface/90 hover:translate-x-1"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/25 to-gold/20 border border-white/10 font-display text-xs font-bold text-gold group-hover:border-gold/40">
                    {item.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-sm font-semibold text-white group-hover:text-gold transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs text-white/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pro Tip Box */}
            <div className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-gold/5 p-3.5 backdrop-blur-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
              </span>
              <p className="text-xs text-gold/90 leading-relaxed">
                <strong className="text-gold font-semibold">
                  Important Note:
                </strong>{" "}
                Always review the specific payout table and pattern requirements
                before entering, as rules vary across 75-ball, 90-ball, and
                speed variants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Bingo Formats You Can Explore ── */}
      <section id="formats" className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Game Variations</p>
            <h2 className="t-h2 mt-4">
              Bingo Formats You Can{" "}
              <span className="text-gold-grad">Explore</span>
            </h2>
            <p className="t-lead mt-4">
              The bingo experience can change depending on the format being
              played.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {bingoFormats.map((format, idx) => (
              <div
                key={idx}
                className="glass group overflow-hidden rounded-2xl border border-white/10 p-4 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 reveal"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-crimson-deep/60">
                  <Image
                    src={format.img}
                    alt={format.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-md bg-gold/90 px-2 py-0.5 font-display text-[11px] font-bold text-black">
                    {format.badge}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    {format.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {format.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Play Bingo Online Namibia on Mobile ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <span className="tag">
              <Icon name="smartphone" /> # Mobile Access
            </span>
            <h2 className="t-h2 mt-4">
              Play Bingo Online Namibia on{" "}
              <span className="text-gold-grad">Mobile</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              A smartphone puts the entire bingo floor in the palm of your hand
              without requiring a desktop computer. Access full rooms, instant
              deposits, and live draw tracking from any compatible mobile
              browser.
            </p>
          </div>

          {/* Feature Grid with icons, number pill, and subtle gradients */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mobileFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/8 bg-surface/50 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-surface/85 hover:shadow-xl reveal"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/15 text-gold border border-white/10 group-hover:border-gold/40 transition-colors">
                      <Icon name={feat.icon} className="h-4 w-4 text-gold" />
                    </span>
                    <span className="font-display text-xs font-bold text-white/40 group-hover:text-gold transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-sm font-semibold text-white mt-4 group-hover:text-gold transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-medium text-white/40 group-hover:text-gold/80 transition-colors">
                  <span>Fast Access</span>
                  <Icon
                    name="chevron-right"
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Security / Connection Banner */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-surface/80 via-surface/60 to-surface/80 p-5 backdrop-blur-md text-xs reveal">
            <div className="flex items-center gap-3 text-white/75">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-gold">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
              </span>
              <span>
                For a smoother experience, use a reliable internet connection
                and an updated compatible browser.
              </span>
            </div>
            <div className="flex items-center gap-2 text-gold font-semibold shrink-0 bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/25">
              <Icon name="shield-check" className="h-3.5 w-3.5" />
              <span>Always verify the official Betwin platform</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Real-Money Bingo Games in Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal space-y-6">
            <div>
              <p className="eyebrow"># Real Money Play</p>
              <h2 className="t-h2 mt-2">
                Real-Money Bingo Games in{" "}
                <span className="text-gold-grad">Namibia</span>
              </h2>
            </div>

            <p className="t-body text-white/80 leading-relaxed">
              Some players are interested in online bingo where real money is
              involved. If real-money bingo is available to an eligible account,
              it should be approached differently from casual entertainment
              because money is at risk.
            </p>

            <div>
              <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <span className="inline-block h-px w-5 bg-crimson rounded" />
                Before participating, understand:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  "The amount required to enter",
                  "The game's rules",
                  "The winning conditions",
                  "Deposit requirements",
                  "Withdrawal requirements",
                  "Applicable account terms",
                  "Verification requirements",
                  "Your own spending limit",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 text-xs font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-gold/30 hover:text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson/20">
                      <Icon name="check" className="h-3 w-3 text-gold" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Responsible gaming notice */}
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-surface/80 p-4 backdrop-blur-md">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon name="shield-check" className="h-3.5 w-3.5" />
              </span>
              <p className="text-xs text-white/70 leading-relaxed">
                There is no guaranteed result in bingo. Treat real-money bingo
                as entertainment rather than a way to generate regular income.
                Play responsibly.
              </p>
            </div>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[430px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/30 blur-2xl"
                aria-hidden="true"
              />
              {/* <div
                className="pointer-events-none absolute inset-3 -z-10 rounded-full bg-gold/15 blur-xl"
                aria-hidden="true"
              /> */}

              <Image
                src="/images/bingo-new/55.png"
                width={440}
                height={370}
                loading="lazy"
                alt="Real money bingo games in Namibia"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_44px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-snow shadow-xl backdrop-blur-md">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold/80 text-black">
                  <Icon name="shield-check" className="h-2.5 w-2.5" />
                </span>
                Certified Payouts
              </div>

              <div className="absolute -top-2.5 left-4 z-20 flex items-center gap-1.5 rounded-full border border-gold/30 bg-surface/90 px-3 py-1 text-xs font-semibold text-gold shadow-lg backdrop-blur-md">
                <Icon name="zap" className="h-3 w-3" /> Instant Settlement
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Register to Play Bingo Online Namibia (7 Easy Steps) ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <span className="tag">
              <Icon name="user-plus" /> 7 Easy Steps
            </span>
            <h2 className="t-h2 mt-4">
              Register to Play Bingo Online{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Getting started begins with creating an eligible Betwin account.
              Follow these simple steps:
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {registerSteps.map((item, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/8 bg-surface/50 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:bg-surface/85 hover:shadow-xl reveal"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson/15 text-gold border border-white/10 group-hover:border-gold/40 transition-colors">
                      <Icon name={item.icon} className="h-4 w-4 text-gold" />
                    </span>
                    <span className="font-display text-xs font-bold text-white/40 group-hover:text-gold transition-colors">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-sm font-semibold text-white mt-4 group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-medium text-white/40 group-hover:text-gold/80 transition-colors">
                  <span>Fast Setup</span>
                  <Icon
                    name="chevron-right"
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            ))}

            {/* 8th CTA Card to balance the 4-column layout */}
            <div className="relative flex flex-col justify-between rounded-2xl border border-gold/30 bg-gradient-to-br from-crimson/30 via-surface/90 to-surface/90 p-5 shadow-glow-sm reveal">
              <div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/20 text-gold border border-gold/30">
                  <Icon name="sparkles" className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-bold text-white mt-4">
                  Ready to Jump In?
                </h3>
                <p className="mt-2 text-xs text-white/80 leading-relaxed">
                  Join Betwin today to explore verified rooms, progressive
                  jackpots, and promotions.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href={getRouteUrl("register")}
                  className="btn btn-primary !h-10 !text-xs w-full justify-center shadow-glow-sm"
                >
                  <Icon name="arrow-right" /> Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. Already Have an Account? Log In ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[560px]">
              <div
                className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-crimson/30 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/15 blur-2xl"
                aria-hidden="true"
              />
              {/* <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/5"
                aria-hidden="true"
              /> */}

              <Image
                src="/images/bingo-new/6.png"
                width={580}
                height={480}
                loading="lazy"
                alt="Already have an account? Log in"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_32px_56px_rgba(0,0,0,0.95)] transition-transform duration-700 hover:scale-[1.04]"
              />

              <div className="absolute -bottom-4 left-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-4 py-2 text-xs font-semibold text-snow shadow-2xl backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson/80">
                  <Icon name="user-plus" className="h-3 w-3" />
                </span>
                Fast Account Access
              </div>

              <div className="absolute -top-3 right-6 z-20 flex items-center gap-2 rounded-full border border-gold/30 bg-surface/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-xl backdrop-blur-md">
                <Icon name="zap" className="h-3 w-3" /> 1-Click Login
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal space-y-6">
            <div>
              <p className="eyebrow"># Existing Players</p>
              <h2 className="t-h2 mt-2">
                Already Have an Account?{" "}
                <span className="text-gold-grad">Log In</span>
              </h2>
            </div>

            <p className="t-body text-white/80 leading-relaxed">
              Existing players can access their Betwin account through the
              official login option. The usual process is:
            </p>

            {/* Interactive Step Timeline Cards */}
            <div className="space-y-2.5">
              {loginSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="group flex items-start gap-3 rounded-xl border border-white/8 bg-surface/50 p-3 backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-surface/80 hover:translate-x-1"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-crimson/20 border border-white/10 font-display text-xs font-bold text-gold group-hover:border-gold/40">
                    0{idx + 1}
                  </span>
                  <div className="text-xs">
                    <span className="font-semibold text-white group-hover:text-gold transition-colors">
                      {st.title}:{" "}
                    </span>
                    <span className="text-white/70">{st.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-white/50 italic">
              If you cannot remember your credentials, use the account-recovery
              options. Never share your password with anyone.
            </p>

            <div className="pt-2">
              <Link
                href={getRouteUrl("login")}
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="arrow-right" /> Log In to Your Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. Choosing the Right Bingo Game ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <span className="tag">
              <Icon name="layout-grid" /> # Game Selection
            </span>
            <h2 className="t-h2 mt-4">
              Choosing the Right{" "}
              <span className="text-gold-grad">Bingo Game</span>
            </h2>
            <p className="t-lead mt-4 text-white/80">
              Not every bingo game will suit every player. Compare the details
              that shape your gaming experience before selecting a room.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {choosingCriteria.map((c, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col rounded-2xl border border-white/8 bg-surface/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:bg-surface/85 hover:shadow-2xl reveal"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson/15 text-gold border border-white/10 group-hover:border-gold/40 transition-colors">
                    <Icon name={c.icon} className="h-5 w-5 text-gold" />
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/10 font-display text-xs font-bold text-gold">
                    {idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-white mt-5 group-hover:text-gold transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs text-white/70 leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. Deposits & Withdrawals for Online Bingo ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">Financial Management</p>
            <h2 className="t-h2 mt-4">
              Deposits &amp; Withdrawals for{" "}
              <span className="text-gold-grad">Online Bingo</span>
            </h2>
            <p className="t-lead mt-4">
              Manage your gaming wallet smoothly with verified deposit solutions
              and transparent cashouts.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {/* Deposits Row */}
            <div className="rounded-3xl border border-white/10 bg-surface/55 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl transition-colors duration-300 hover:border-gold/25">
              <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                <div className="reveal" data-reveal="left">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold shadow-sm">
                      <Icon name="wallet" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold/80">
                        Wallet Funding
                      </p>
                      <h3 className="t-h3 mt-0.5">Deposits for Online Bingo</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    If you decide to participate in a real-money game, review the
                    available deposit information before transferring funds.
                    Check the current platform for:
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {[
                      "Supported payment methods",
                      "Deposit limits",
                      "Transaction requirements",
                      "Verification conditions",
                      "Any applicable payment terms",
                    ].map((item, idx, arr) => (
                      <div
                        key={item}
                        className={`flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-[13px] text-white/90 ${
                          idx === arr.length - 1 ? "sm:col-span-2" : ""
                        }`}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-xs leading-relaxed text-white/65">
                    <Icon
                      name="badge-check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                    />
                    <p>
                      Always confirm the amount and payment method before
                      completing a transaction. Payment options can change, so
                      current information displayed by the operator takes
                      priority.
                    </p>
                  </div>
                </div>

                <div
                  className="reveal flex items-center justify-center"
                  data-reveal="right"
                >
                  <div className="relative w-full max-w-[260px] sm:max-w-[280px] aspect-[2/3]">
                    <div
                      className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-crimson/20 blur-3xl"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/15 blur-2xl"
                      aria-hidden="true"
                    />
                    <Image
                      src="/images/bingo-new/d.png"
                      alt="Deposits for Online Bingo"
                      width={280}
                      height={420}
                      sizes="(max-width: 640px) 260px, 280px"
                      className="relative z-10 block h-full w-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div className="absolute -bottom-2 right-2 z-20 flex items-center gap-1.5 rounded-full border border-gold/25 bg-surface/95 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                      <Icon name="wallet" className="h-3.5 w-3.5 text-gold" />{" "}
                      Instant Deposit
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Withdrawals Row */}
            <div className="rounded-3xl border border-white/10 bg-surface/55 p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl transition-colors duration-300 hover:border-gold/25">
              <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                <div
                  className="reveal order-2 lg:order-1 flex items-center justify-center"
                  data-reveal="left"
                >
                  <div className="relative w-full max-w-[260px] sm:max-w-[280px] aspect-[2/3]">
                    <div
                      className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-crimson/20 blur-3xl"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/15 blur-2xl"
                      aria-hidden="true"
                    />
                    <Image
                      src="/images/bingo-new/w.png"
                      alt="How to Withdraw Bingo Winnings"
                      width={280}
                      height={420}
                      sizes="(max-width: 640px) 260px, 280px"
                      className="relative z-10 block h-full w-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div className="absolute -bottom-2 left-2 z-20 flex items-center gap-1.5 rounded-full border border-gold/25 bg-surface/95 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                      <Icon
                        name="arrow-right"
                        className="h-3.5 w-3.5 text-gold"
                      />{" "}
                      Secure Cashouts
                    </div>
                  </div>
                </div>

                <div className="reveal order-1 lg:order-2" data-reveal="right">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold shadow-sm">
                      <Icon name="arrow-right" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold/80">
                        Cashout Guide
                      </p>
                      <h3 className="t-h3 mt-0.5">
                        How to Withdraw Bingo Winnings
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    If you receive an eligible balance from your online gaming
                    activity, you should understand the withdrawal process
                    before making a deposit. A typical withdrawal process
                    includes:
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {[
                      "Log in to your account.",
                      "Open the withdrawal or cashier section.",
                      "Select the available withdrawal method.",
                      "Enter the withdrawal amount and check details.",
                      "Submit request & complete any required verification.",
                      "Wait for transaction processing.",
                    ].map((step, idx) => (
                      <div
                        key={step}
                        className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-[13px] text-white/90"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gold/15 font-display text-[11px] font-bold text-gold">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{step}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-xs leading-relaxed text-white/65">
                    <Icon
                      name="badge-check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                    />
                    <p>
                      Withdrawal times depend on the selected payment method,
                      account verification, transaction checks, and platform
                      requirements. Make sure your account information is
                      accurate before requesting a withdrawal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 13. Tips for New Bingo Players ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow"># Beginner Advice</p>
            <h2 className="t-h2 mt-2">
              Tips for <span className="text-gold-grad">New Bingo Players</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              If you are new to Play Bingo Games Online in Namibia, start by
              understanding the rules rather than immediately focusing on
              winning. Consider these basic practices:
            </p>

            <ol className="mt-6 space-y-2.5">
              {[
                "Read the complete game instructions.",
                "Start with a budget you are comfortable with.",
                "Understand the ticket price before confirming.",
                "Check the winning pattern.",
                "Know how results are displayed.",
                "Keep track of your spending.",
                "Take regular breaks.",
                "Never chase previous losses.",
                "Do not treat bingo as a source of guaranteed income.",
              ].map((tip, idx) => (
                <li
                  key={tip}
                  className="flex items-center gap-3.5 text-sm text-white/85"
                >
                  <span className="font-display text-xs font-bold tracking-wider text-gold/85 w-5 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>

            <p className="mt-5 border-l-2 border-gold/50 pl-3.5 text-xs leading-relaxed text-white/65">
              The outcome of a bingo game cannot be guaranteed, so responsible
              participation is important.
            </p>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[310px] aspect-[640/894]">
              <div
                className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-crimson/20 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/15 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo-new/7.png"
                width={310}
                height={433}
                sizes="(max-width: 640px) 280px, 310px"
                loading="lazy"
                alt="Bingo beginner tips"
                className="relative z-10 block h-full w-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-2 right-2 z-20 flex items-center gap-1.5 rounded-full border border-gold/25 bg-surface/95 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" className="h-3.5 w-3.5 text-gold" /> Smart
                Play
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 14. Why Play Bingo Online with Betwin? ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Why Betwin</p>
            <h2 className="t-h2 mt-4">
              Why Play Bingo Online with{" "}
              <span className="text-gold-grad">Betwin?</span>
            </h2>
            <p className="t-lead mt-4">
              Choosing an online bingo platform is about more than simply
              finding a game. The overall experience also depends on how easily
              you can access the games, understand the information and manage
              your account. With Betwin, eligible players can explore the
              available bingo options through an online account.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyBetwinCards.map((card, idx) => (
              <div key={idx} className="glass p-6 reveal">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/10 font-display text-xs font-bold text-gold">
                  0{idx + 1}
                </div>
                <h3 className="t-h3 mt-3">{card.title}</h3>
                <p className="t-body mt-2 !text-xs text-white/75">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 15. Online Bingo vs Traditional Bingo (Table) ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow"># Comparison</p>
            <h2 className="t-h2 mt-4">
              Online Bingo vs{" "}
              <span className="text-gold-grad">Traditional Bingo</span>
            </h2>
            <p className="t-lead mt-4">
              Online bingo and traditional bingo share the same basic idea, but
              the way players access them is different. For people who prefer
              convenience, Play Bingo Online Namibia provides an alternative to
              travelling to a physical bingo location.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto reveal">
            <table className="w-full border-collapse rounded-2xl overflow-hidden glass border border-white/10 text-left text-sm text-white/80">
              <thead>
                <tr className="border-b border-white/10 bg-crimson-deep/60 font-display text-xs uppercase tracking-wider text-gold">
                  <th className="p-4 sm:p-5">Feature</th>
                  <th className="p-4 sm:p-5 text-white">Online Bingo</th>
                  <th className="p-4 sm:p-5 text-white/60">
                    Traditional Bingo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-white/5">
                    <td className="p-4 sm:p-5 font-semibold text-white">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-white/90">{row.online}</td>
                    <td className="p-4 sm:p-5 text-white/60">
                      {row.traditional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 17. Frequently Asked Questions ── */}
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
              Find answers to the most common questions about playing Bingo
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
                  Our bingo assistance team is ready to guide you 24/7.
                </p>
                <Link href="/contact" className="btn btn-primary btn-sm mt-4">
                  Contact Support{" "}
                  <Icon name="arrow-right" className="icon-arrow" />
                </Link>
              </div>
            </div>
          </div>

          <div className="reveal" data-reveal="right">
            <AccordionFaq items={bingoFaqs} idPrefix="bingo-faq" />
          </div>
        </div>
      </section>

      {/* ── 18. Start Playing Bingo Online Namibia (CTA) ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="glass p-8 sm:p-14 text-center border-gold/30 reveal">
            <p className="eyebrow"># Join The Action</p>
            <h2 className="t-h2 mt-3">
              Start Playing Bingo Online{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mx-auto mt-4 max-w-2xl text-white/80">
              Online bingo gives eligible players a convenient way to access a
              familiar game through a digital platform. With Bingo Games Online
              in Namibia, you can explore different bingo formats, compare game
              conditions and access supported games through a compatible device.
            </p>
            <p className="t-body mx-auto mt-3 max-w-xl text-white/75 !text-sm">
              If you are ready to Play Bingo Online Namibia, visit Betwin.co.na,
              create or access your account, explore the available bingo section
              and review the rules before choosing a game. Choose within your
              budget, understand the conditions and keep your online bingo
              experience responsible.
            </p>
            <p className="font-display text-base font-semibold text-gold mt-4">
              Explore Bingo Games Online in Namibia with Betwin today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="arrow-right" /> Register and Play Now
              </Link>
              <Link href={"/contact"} className="btn btn-secondary">
                <Icon name="headset" /> Have Questions? Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
