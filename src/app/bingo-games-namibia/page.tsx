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
  },
  {
    title: "Browse Bingo Games",
    desc: "Explore all supported bingo games and rooms directly from your mobile browser.",
  },
  {
    title: "View Game Details",
    desc: "Inspect individual game rules, ticket structures, limits, and winning conditions on screen.",
  },
  {
    title: "Access Your Bingo Card",
    desc: "Display and view your active bingo cards and tickets clearly on your phone or tablet.",
  },
  {
    title: "Follow Called Numbers",
    desc: "Watch numbers drawn in real time with clear visual highlights on your digital ticket.",
  },
  {
    title: "Review Account Information",
    desc: "Monitor your account balances, activity history, and settings from a single view.",
  },
  {
    title: "Manage Account Functions",
    desc: "Handle supported deposit methods, withdrawal requests, and player account services on mobile.",
  },
];

const registerSteps = [
  {
    step: "01",
    title: "Visit Betwin.co.na",
    desc: "Open the official Betwin website using a supported device and browser.",
  },
  {
    step: "02",
    title: "Open Registration Option",
    desc: "Select the registration or sign-up option provided on the platform.",
  },
  {
    step: "03",
    title: "Complete Your Information",
    desc: "Enter the details requested during registration. Make sure the information is accurate and belongs to you.",
  },
  {
    step: "04",
    title: "Create Account Credentials",
    desc: "Set up the required login information and create a secure password.",
  },
  {
    step: "05",
    title: "Complete Any Verification",
    desc: "If additional verification is requested, follow the instructions provided by the platform.",
  },
  {
    step: "06",
    title: "Review the Terms",
    desc: "Before using the account for gaming or transactions, review the applicable account, game and payment conditions.",
  },
  {
    step: "07",
    title: "Access the Bingo Section",
    desc: "After completing registration, sign in and explore the bingo games currently available to your account.",
  },
];

const loginSteps = [
  {
    step: "01",
    title: "Open Betwin.co.na",
    desc: "Visit the official Betwin platform using your preferred browser.",
  },
  {
    step: "02",
    title: "Select Login or Sign In",
    desc: "Click on the Login or Sign In option located on the platform.",
  },
  {
    step: "03",
    title: "Enter Your Registered Credentials",
    desc: "Provide your registered username, phone number or email, and password.",
  },
  {
    step: "04",
    title: "Complete Any Requested Verification",
    desc: "Follow on-screen prompts for any security verification if required.",
  },
  {
    step: "05",
    title: "Access Your Account",
    desc: "Log in to view your dashboard, game balance, and settings.",
  },
  {
    step: "06",
    title: "Navigate to Available Bingo Games",
    desc: "Browse the bingo section and choose a suitable game to play.",
  },
];

const choosingCriteria = [
  {
    title: "Check the Number Range",
    desc: "Understand which numbers can appear during the game (e.g. 1-75 or 1-90).",
  },
  {
    title: "Understand the Card",
    desc: "Look at how the numbers are arranged on the ticket or card.",
  },
  {
    title: "Check the Winning Pattern",
    desc: "Know what needs to be completed for a winning result (line, pattern, or full card).",
  },
  {
    title: "Review the Entry Conditions",
    desc: "If the game requires a payment or ticket purchase, understand the amount before confirming.",
  },
  {
    title: "Consider Your Device",
    desc: "If you prefer mobile gaming, check that the game works properly on your device.",
  },
  {
    title: "Read the Game Rules",
    desc: "The rules are the most reliable source of information for the particular game you are considering.",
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
                <div className="about-floor" />
                <Image
                  src="/images/new_banner/bingo_hero.png"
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
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[480px]">
              {/* Multi-layered ambient lighting behind floating bingo artwork */}
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />

              <Image
                src="/images/banner/bingo.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Online bingo entertainment"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Classic &amp; Modern Rooms
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># Game Exploration</p>
            <h2 className="t-h2 mt-2">
              Explore Bingo Games Online in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-body mt-4">
              Online bingo combines a familiar game concept with the convenience
              of digital access. Instead of using a printed ticket at a physical
              venue, the bingo card or ticket is presented through the online
              game interface. Numbers are drawn during the round, and matching
              numbers are identified on the player&apos;s card according to the
              game&apos;s format.
            </p>
            <p className="t-body mt-3">
              The experience can differ from one bingo game to another. Some
              games may use different number ranges, card designs or winning
              patterns, which is why checking individual game information is
              important before playing.
            </p>
            <p className="t-body mt-4 font-semibold text-white">
              When exploring Bingo Games Online in Namibia, look at:
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> The type of
                bingo game
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Number
                range
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Card or
                ticket format
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Winning
                requirements
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Entry
                conditions
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Game limits
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Available
                features
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Applicable
                account terms
              </div>
            </div>
            <p className="t-body mt-4 !text-xs text-white/70">
              Knowing these details beforehand gives you a clearer understanding
              of the game you are about to enter.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. A Digital Bingo Experience for Namibian Players ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow">Digital Evolution</p>
            <h2 className="t-h2 mt-2">
              A Digital Bingo Experience for{" "}
              <span className="text-gold-grad">Namibian Players</span>
            </h2>
            <p className="t-body mt-4">
              Traditional bingo is usually associated with a physical location,
              printed cards and manually marked numbers. Online bingo moves
              those elements onto a digital screen.
            </p>
            <p className="t-body mt-3">
              The basic concept remains easy to recognise: you select a game,
              receive or select the relevant ticket or card, follow the numbers
              drawn during the round, and check your card against the
              game&apos;s winning requirement.
            </p>
            <p className="t-body mt-4 font-semibold text-white">
              Depending on the game, you may be able to view:
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Your bingo
                card
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Numbers
                being called
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Game
                information
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Winning
                conditions
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Account
                details
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Available
                playing options
              </div>
            </div>
            <div className="mt-8">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="play" /> Start Playing Today
              </Link>
            </div>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[480px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo/7.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Digital bingo experience"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="circle-dot" /> Live Callouts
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
            <div className="relative w-full max-w-[480px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo/6.png"
                width={500}
                height={400}
                loading="lazy"
                alt="How bingo works online"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Automated Mechanics
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># Game Mechanics</p>
            <h2 className="t-h2 mt-2">
              How Bingo Works <span className="text-gold-grad">Online</span>
            </h2>
            <p className="t-body mt-4">
              You do not need extensive experience to understand the basic idea
              behind online bingo. Once you open a game, the platform presents
              the relevant card or ticket and the information required to follow
              the round.
            </p>
            <div className="mt-6 space-y-3 text-xs text-white/80">
              <div>
                <span className="font-semibold text-white">Select a Game:</span>{" "}
                Start by browsing the available bingo options and choosing a
                format that interests you.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Read the Game Information:
                </span>{" "}
                Check the rules, number range, ticket structure and winning
                requirement.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Enter the Round:
                </span>{" "}
                Follow the instructions displayed by the selected game.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Follow the Draw:
                </span>{" "}
                Numbers are generated or drawn according to the rules of that
                game.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Check Your Card:
                </span>{" "}
                When a number matches one on your card, the online interface may
                highlight or mark it.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Watch the Winning Condition:
                </span>{" "}
                The objective depends on the selected bingo format.
              </div>
              <div>
                <span className="font-semibold text-white">
                  Check the Result:
                </span>{" "}
                Once the relevant condition is reached, the platform determines
                the result according to the game&apos;s rules.
              </div>
            </div>
            <p className="t-body mt-4 !text-xs text-gold">
              The most important point is simple: do not assume every bingo game
              follows exactly the same rules.
            </p>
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
            <p className="eyebrow"># Mobile Access</p>
            <h2 className="t-h2 mt-4">
              Play Bingo Online Namibia on{" "}
              <span className="text-gold-grad">Mobile</span>
            </h2>
            <p className="t-lead mt-4">
              A smartphone can make online bingo accessible without requiring a
              desktop computer. If mobile access is supported, you can use a
              compatible browser or official platform option to explore
              available bingo games.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mobileFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="glass p-5 reveal flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold text-gold">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-sm font-semibold text-white mt-1">
                    {feat.title}
                  </h4>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 glass p-4 rounded-xl border border-white/10 text-xs text-white/75 reveal">
            <div>
              For a smoother experience, use a reliable internet connection and
              an updated compatible browser.
            </div>
            <div className="text-gold font-semibold shrink-0">
              Always use the official Betwin website or official access method.
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Real-Money Bingo Games in Namibia ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow"># Real Money Play</p>
            <h2 className="t-h2 mt-2">
              Real-Money Bingo Games in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-body mt-4">
              Some players are interested in online bingo where real money is
              involved. If real-money bingo is available to an eligible account,
              it should be approached differently from casual entertainment
              because money is at risk.
            </p>
            <p className="t-body mt-3 font-semibold text-white">
              Before participating, understand:
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> The amount
                required to enter
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> The
                game&apos;s rules
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> The winning
                conditions
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Deposit
                requirements
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Withdrawal
                requirements
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Applicable
                account terms
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" />{" "}
                Verification requirements
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Your own
                spending limit
              </div>
            </div>
            <p className="t-body mt-4 !text-xs text-white/70">
              There is no guaranteed result in bingo. A previous win does not
              make another win certain, and a previous loss does not mean that
              the next round will produce a better outcome. Treat real-money
              bingo as entertainment rather than a way to generate regular
              income.
            </p>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[480px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo/secure_bingo.jpg"
                width={500}
                height={350}
                loading="lazy"
                alt="Real money bingo games in Namibia"
                className="relative z-10 h-auto w-full rounded-2xl object-cover filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="shield-check" /> Certified Payouts
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. Register to Play Bingo Online Namibia (7 Easy Steps) ── */}
      <section className="section section-deferred">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">7 Easy Steps</p>
            <h2 className="t-h2 mt-4">
              Register to Play Bingo Online{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mt-4">
              Getting started begins with creating an eligible Betwin account.
              Follow these simple steps:
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {registerSteps.map((item, idx) => (
              <div
                key={idx}
                className="glass p-5 reveal flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-gold">
                    STEP {item.step}
                  </span>
                  <h4 className="font-display text-sm font-semibold text-white mt-2">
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

      {/* ── 10. Already Have an Account? Log In ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            data-reveal="left"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[440px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo/login_illustration.jpg"
                width={500}
                height={400}
                loading="lazy"
                alt="Already have an account? Log in"
                className="relative z-10 h-auto w-full rounded-2xl object-cover filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="user-plus" /> Fast Account Access
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># Existing Players</p>
            <h2 className="t-h2 mt-2">
              Already Have an Account?{" "}
              <span className="text-gold-grad">Log In</span>
            </h2>
            <p className="t-body mt-4">
              Existing players can access their Betwin account through the
              official login option. The usual process is:
            </p>

            <div className="mt-6 space-y-3">
              {loginSteps.map((st, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-xs text-white/80"
                >
                  <span className="font-display font-bold text-gold shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="font-semibold text-white">
                      {st.title}:{" "}
                    </span>
                    <span>{st.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="t-body mt-4 !text-xs text-white/70">
              If you cannot remember your credentials, use the account-recovery
              options provided by the platform. Never give your password to
              another person.
            </p>

            <div className="mt-6">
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
            <p className="eyebrow"># Game Selection</p>
            <h2 className="t-h2 mt-4">
              Choosing the Right{" "}
              <span className="text-gold-grad">Bingo Game</span>
            </h2>
            <p className="t-lead mt-4">
              Not every bingo game will suit every player. Instead of selecting
              a game simply because it looks attractive, compare the details
              that affect the actual playing experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {choosingCriteria.map((c, idx) => (
              <div key={idx} className="glass p-6 reveal">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/10 font-display text-xs font-bold text-gold">
                  {idx + 1}
                </div>
                <h3 className="t-h3 mt-3">{c.title}</h3>
                <p className="t-body mt-2 !text-xs text-white/75">{c.desc}</p>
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

          <div className="mt-12 space-y-12">
            {/* Deposits Row */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="reveal" data-reveal="left">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name="wallet" />
                  </div>
                  <h3 className="t-h3">Deposits for Online Bingo</h3>
                </div>
                <p className="t-body !text-sm">
                  If you decide to participate in a real-money game, review the
                  available deposit information before transferring funds. Check
                  the current platform for:
                </p>
                <div className="mt-4 space-y-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Supported payment methods
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Deposit
                    limits
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Transaction requirements
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Verification conditions
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Any
                    applicable payment terms
                  </div>
                </div>
                <p className="t-body mt-4 !text-xs text-white/70">
                  Always confirm the amount and payment method before completing
                  a transaction. Payment options can change, so current
                  information displayed by the operator takes priority.
                </p>
              </div>

              <div
                className="reveal flex items-center justify-center"
                data-reveal="right"
              >
                <div className="relative w-full max-w-[440px]">
                  <div
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                    aria-hidden="true"
                  />
                  <Image
                    src="/images/bingo/deposit.png"
                    alt="Deposits for Online Bingo"
                    width={480}
                    height={360}
                    className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                    <Icon name="wallet" /> Instant Deposit
                  </div>
                </div>
              </div>
            </div>

            {/* Withdrawals Row */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div
                className="reveal order-2 lg:order-1 flex items-center justify-center"
                data-reveal="left"
              >
                <div className="relative w-full max-w-[440px]">
                  <div
                    className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                    aria-hidden="true"
                  />
                  <Image
                    src="/images/bingo/withdraw.png"
                    alt="How to Withdraw Bingo Winnings"
                    width={480}
                    height={360}
                    className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute -bottom-3 left-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                    <Icon name="arrow-right" /> Secure Cashouts
                  </div>
                </div>
              </div>

              <div className="reveal order-1 lg:order-2" data-reveal="right">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <Icon name="arrow-right" />
                  </div>
                  <h3 className="t-h3">How to Withdraw Bingo Winnings</h3>
                </div>
                <p className="t-body !text-sm">
                  If you receive an eligible balance from your online gaming
                  activity, you should understand the withdrawal process before
                  making a deposit. A typical withdrawal process includes:
                </p>
                <div className="mt-4 space-y-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">1.</span> Log in to
                    your account.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">2.</span> Open the
                    withdrawal or cashier section.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">3.</span> Select the
                    available withdrawal method.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">4.</span> Enter the
                    withdrawal amount and check details.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">5.</span> Submit
                    request &amp; complete any required verification.
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gold font-bold">6.</span> Wait for
                    transaction processing.
                  </div>
                </div>
                <p className="t-body mt-4 !text-xs text-white/70">
                  Withdrawal times depend on the selected payment method,
                  account verification, transaction checks, and platform
                  requirements. Make sure your account information is accurate
                  before requesting a withdrawal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 13. Tips for New Bingo Players ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow"># Beginner Advice</p>
            <h2 className="t-h2 mt-2">
              Tips for <span className="text-gold-grad">New Bingo Players</span>
            </h2>
            <p className="t-body mt-4">
              If you are new to Play Bingo Games Online in Namibia, start by
              understanding the rules rather than immediately focusing on
              winning. Consider these basic practices:
            </p>
            <div className="mt-6 space-y-2.5 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Read the complete game instructions.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Start with a budget you are comfortable with.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Understand the ticket price before confirming.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Check the winning pattern.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Know how results are displayed.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Keep track of your spending.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Take regular breaks.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>Never chase previous losses.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>
                  Do not treat bingo as a source of guaranteed income.
                </span>
              </div>
            </div>
            <p className="t-body mt-4 !text-xs text-white/70">
              The outcome of a bingo game cannot be guaranteed, so responsible
              participation is important.
            </p>
          </div>

          <div
            data-reveal="right"
            className="reveal flex items-center justify-center"
          >
            <div className="relative w-full max-w-[480px]">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-crimson/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-gold/20 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/images/bingo/5.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Bingo beginner tips"
                className="relative z-10 h-auto w-full object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute -bottom-3 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-snow shadow-xl backdrop-blur-md">
                <Icon name="sparkles" /> Smart Play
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
