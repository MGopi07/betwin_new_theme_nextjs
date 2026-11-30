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
  title: "Play Bingo Online Namibia | Real Money Bingo Games | Betwin",
  description:
    "Explore Bingo Games Online in Namibia with Betwin. Discover 75-ball and 90-ball bingo formats, mobile gameplay, secure banking, and expert beginner advice.",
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
    desc: "Play whenever a game is available without travelling to a physical venue.",
  },
  {
    icon: "layout-grid",
    title: "MULTIPLE WAYS TO PLAY",
    desc: "Explore different versions of bingo, from traditional cards to newer online layouts.",
  },
  {
    icon: "smartphone",
    title: "DEVICE FLEXIBILITY",
    desc: "Use a desktop computer, tablet or compatible smartphone to participate.",
  },
  {
    icon: "compass",
    title: "EASY GAME DISCOVERY",
    desc: "Browse through game categories and view basic information before entering.",
  },
  {
    icon: "wallet",
    title: "DIGITAL ACCOUNT MANAGEMENT",
    desc: "Track game balance, deposit options, and account activity online.",
  },
  {
    icon: "shield-check",
    title: "FLEXIBLE ONLINE EXPERIENCE",
    desc: "Choose when to play, which game format to explore, and how long to participate.",
  },
];

const bingoFormats = [
  {
    title: "75-Ball Bingo",
    desc: "75-ball bingo uses numbers from 1 to 75 and is played on a 5x5 grid with a free center space. Players complete lines, shapes, or full card patterns to win.",
    img: "/images/bingo/bingo_75.jpg",
    badge: "5x5 Grid",
  },
  {
    title: "90-Ball Bingo",
    desc: "90-ball bingo features cards with 9 columns and 3 rows containing 15 numbers. Games award prizes across three exciting stages: 1 Line, 2 Lines, and Full House.",
    img: "/images/bingo/bingo_90.jpg",
    badge: "3-Stage Wins",
  },
  {
    title: "Other Variations",
    desc: "Specialized speed bingo, themed patterns, multi-card jackpot games, and innovative variants designed for rapid gameplay and dynamic payout structures.",
    img: "/images/bingo/bingo_other.jpg",
    badge: "Fast Pace",
  },
];

const mobileFeatures = [
  {
    title: "Sign In to Your Account",
    desc: "Access your profile swiftly using touch biometric or standard login credentials.",
  },
  {
    title: "Browse Bingo Games",
    desc: "Scan available live rooms, ticket prices, and starting countdown timers.",
  },
  {
    title: "View Game Details",
    desc: "Check room rules, prize pools, participant counts, and pattern requirements.",
  },
  {
    title: "Access Your Bingo Card",
    desc: "Manage multiple active cards with clean zoom and high-contrast number displays.",
  },
  {
    title: "Follow Called Numbers",
    desc: "Watch live number callouts with automatic dabbing and instant winner notifications.",
  },
  {
    title: "Review Account Information",
    desc: "Check balance adjustments, round histories, and active gaming limits.",
  },
  {
    title: "Manage Account Functions",
    desc: "Execute mobile deposits, submit cashouts, or contact customer support.",
  },
];

const registerSteps = [
  {
    step: "01",
    title: "Visit Betwin.co.na",
    desc: "Open your browser and visit Betwin.co.na to access our bingo platform.",
  },
  {
    step: "02",
    title: "Registration Option",
    desc: "Click the register or sign-up button located in the top navigation bar.",
  },
  {
    step: "03",
    title: "Complete Details",
    desc: "Enter your personal details accurately into the secure registration form.",
  },
  {
    step: "04",
    title: "Create Credentials",
    desc: "Set a strong, unique password to safeguard your player profile.",
  },
  {
    step: "05",
    title: "Verification",
    desc: "Complete SMS or email verification to confirm your identity.",
  },
  {
    step: "06",
    title: "Review Terms",
    desc: "Read and accept the terms and conditions and responsible gaming policy.",
  },
  {
    step: "07",
    title: "Access Bingo Section",
    desc: "Log in to your newly created account and browse the available bingo rooms.",
  },
];

const loginSteps = [
  {
    step: "01",
    title: "Open Betwin.co.na",
    desc: "Visit the official Betwin gaming platform on desktop or mobile.",
  },
  {
    step: "02",
    title: "Select Login",
    desc: "Click the login button at the top right of the homepage.",
  },
  {
    step: "03",
    title: "Enter Credentials",
    desc: "Type in your registered mobile number or email and account password.",
  },
  {
    step: "04",
    title: "Verification",
    desc: "Complete two-factor authentication or captcha verification if requested.",
  },
  {
    step: "05",
    title: "Access Account",
    desc: "Enter your dashboard to manage funds, bonuses, and profile settings.",
  },
  {
    step: "06",
    title: "Start Playing",
    desc: "Navigate to the bingo lobby, pick your preferred game, and join the room.",
  },
];

const choosingCriteria = [
  {
    title: "Check the Number Range",
    desc: "Understand which numbers can appear during the game (e.g., 1-75 vs 1-90).",
  },
  {
    title: "Understand the Card",
    desc: "Review the layout, grid size, and quantity of numbers on each individual ticket.",
  },
  {
    title: "Check the Winning Pattern",
    desc: "Know whether winning requires horizontal lines, diagonal crosses, or a complete coverall.",
  },
  {
    title: "Review the Entry Conditions",
    desc: "Check the ticket price, minimum buy-ins, and maximum card limits per round.",
  },
  {
    title: "Consider Your Device",
    desc: "Ensure the selected room's interface and card animations display smoothly on your screen.",
  },
  {
    title: "Read the Game Rules",
    desc: "Examine room-specific payout allocations, jackpot criteria, and auto-dabbing mechanics.",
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
    online: "Digital card or ticket with auto-dabbing",
    traditional: "Physical paper card with manual marker",
  },
  {
    feature: "Number Calling",
    online: "Numbers displayed electronically in real time",
    traditional: "Numbers announced by a live caller",
  },
  {
    feature: "Participation",
    online: "Account-based access anytime 24/7",
    traditional: "Venue-based scheduled event sessions",
  },
  {
    feature: "Mobility",
    online: "Play anywhere on compatible mobile devices",
    traditional: "Requires physical attendance at the hall",
  },
  {
    feature: "Payments",
    online: "Digital payment and instant wallet options",
    traditional: "Cash or physical cashier counter",
  },
];

const whyBetwinCards = [
  {
    title: "Convenient Online Access",
    desc: "Join active bingo games from anywhere in Namibia on smartphone, tablet, or PC.",
  },
  {
    title: "Different Bingo Options",
    desc: "Explore 75-ball, 90-ball, and specialty speed variations with diverse themes.",
  },
  {
    title: "Mobile-Friendly Experience",
    desc: "Optimized touch layout, crisp card rendering, and automated number marking.",
  },
  {
    title: "Easy Game Discovery",
    desc: "Transparent room information detailing entry stakes, prize pots, and timer cutoffs.",
  },
  {
    title: "Account Management",
    desc: "Integrated wallet for quick local deposits, trackable balances, and secure cashouts.",
  },
  {
    title: "Flexible Digital Experience",
    desc: "Play at your own pace with customizable audio cues and multi-card buy-in settings.",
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
              <Breadcrumb items={[{ label: "Bingo Games Namibia" }]} />
              <span className="tag mt-4">
                <Icon name="circle-dot" /> # Online Bingo Entertainment
              </span>
              <h1 className="t-page mt-4">
                Play Bingo Online{" "}
                <span className="text-gold-grad text-glow">Namibia</span>
              </h1>
              <p className="t-lead mt-5 max-w-xl text-white/90">
                Play Bingo Online Namibia with Betwin. Discover the convenience
                of digital bingo rooms, fast-paced 75-ball and 90-ball
                variations, certified fair draws, and seamless real-money gaming
                across desktop and mobile devices.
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
          <div data-reveal="left" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/banner/bingo.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Online bingo entertainment"
              />
              <span className="tag">
                <Icon name="sparkles" /> Classic &amp; Modern Rooms
              </span>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># Game Exploration</p>
            <h2 className="t-h2 mt-2">
              Explore Bingo Games Online in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-body mt-4">
              Online bingo provides a modern way to enjoy the classic numbers
              game. Instead of visiting a community hall or holding printed
              paper tickets, eligible players in Namibia can connect through
              internet-enabled devices.
            </p>
            <p className="t-body mt-3">
              With automated number dabbing, multi-card play, and synchronized
              live draws, online bingo combines social excitement with
              effortless digital convenience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="chip">
                <Icon name="check" /> Auto-Dabbing
              </span>
              <span className="chip">
                <Icon name="check" /> Instant Payouts
              </span>
              <span className="chip">
                <Icon name="check" /> Multi-Card Tickets
              </span>
            </div>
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
              Playing bingo online brings all the anticipation of traditional
              rooms directly to your screen. Certified Random Number Generators
              ensure that ball callouts are strictly fair and unbiased.
            </p>
            <p className="t-body mt-3">
              You never have to worry about missing a called number or checking
              your card too slowly; the software highlights winning patterns
              automatically as the draw unfolds.
            </p>
            <div className="mt-8">
              <Link
                href={getRouteUrl("register")}
                className="btn btn-primary shadow-glow-sm"
              >
                <Icon name="play" /> Start Playing Today
              </Link>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/bingo/7.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Digital bingo experience"
              />
              <span className="tag">
                <Icon name="circle-dot" /> Live Callouts
              </span>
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
              Discover why thousands of players prefer the speed, accessibility,
              and variety of digital bingo halls.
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
          <div data-reveal="left" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/bingo/6.png"
                width={500}
                height={400}
                loading="lazy"
                alt="How bingo works online"
              />
              <span className="tag">
                <Icon name="sparkles" /> Automated Mechanics
              </span>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <p className="eyebrow"># Game Mechanics</p>
            <h2 className="t-h2 mt-2">
              How Bingo Works <span className="text-gold-grad">Online</span>
            </h2>
            <p className="t-body mt-4">
              The foundational concept remains identical to traditional bingo:
              obtain a card with numbered squares, follow called numbers, and
              form designated patterns.
            </p>
            <p className="t-body mt-3">
              In the online environment, the software manages the manual work
              for you. Cards are marked electronically, potential winning
              patterns are tracked in real time, and returns are credited
              directly to your player wallet the moment a winning ticket is
              confirmed.
            </p>
            <div className="mt-6 space-y-2.5 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Select
                number of cards per round.
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Watch
                animated balls drawn by certified RNG.
              </div>
              <div className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Instant
                line and coverall payout verification.
              </div>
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
              Select your preferred card grid, ball count, and winning structure
              from our versatile rooms.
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
              desktop computer. Enjoy responsive controls, clear audio alerts,
              and full account tools on any device.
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
              Participating in real-money bingo gives players the opportunity to
              win real cash returns upon completing winning line or full card
              combinations.
            </p>
            <p className="t-body mt-3 font-semibold text-gold">
              Before Participating, Understand:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-white/80">
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Minimum
                card purchase costs.
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Payout
                ratios and guaranteed prize splits.
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Account
                verification criteria prior to cashout.
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="text-gold shrink-0" /> Responsible
                gaming and personal spending limits.
              </li>
            </ul>
          </div>

          <div data-reveal="right" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/bingo/secure_bingo.jpg"
                width={500}
                height={350}
                loading="lazy"
                alt="Real money bingo games in Namibia"
                className="w-full object-cover"
              />
              <span className="tag">
                <Icon name="shield-check" /> Certified Payouts
              </span>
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
              Getting started is quick and easy. Follow these simple steps to
              create your account and start playing your favorite bingo games.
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
          <div data-reveal="left" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/bingo/login_illustration.jpg"
                width={500}
                height={400}
                loading="lazy"
                alt="Already have an account? Log in"
                className="w-full object-cover"
              />
              <span className="tag">
                <Icon name="user-plus" /> Fast Account Access
              </span>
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
              official login option. Follow these simple steps:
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

            <div className="mt-8">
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
              and rapid cashouts.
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
                  available deposit information before transferring funds.
                  Always confirm the amount and payment method before completing
                  a transaction.
                </p>
                <div className="mt-6 space-y-2.5 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Supported local Mobile Money and cards.
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Instant
                    wallet crediting upon confirmation.
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Zero
                    hidden deposit handling surcharges.
                  </div>
                </div>
              </div>

              <div className="reveal" data-reveal="right">
                <div className="media-frame">
                  <Image
                    src="/images/bingo/deposit.png"
                    alt="Deposits for Online Bingo"
                    width={480}
                    height={360}
                    className="w-full object-contain"
                  />
                  <span className="tag">
                    <Icon name="wallet" /> Instant Deposit
                  </span>
                </div>
              </div>
            </div>

            {/* Withdrawals Row */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="reveal order-2 lg:order-1" data-reveal="left">
                <div className="media-frame">
                  <Image
                    src="/images/bingo/withdraw.png"
                    alt="How to Withdraw Bingo Winnings"
                    width={480}
                    height={360}
                    className="w-full object-contain"
                  />
                  <span className="tag">
                    <Icon name="arrow-right" /> Secure Cashouts
                  </span>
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
                  activity, understand the withdrawal process before requesting.
                  Processing times vary by payment method, account verification,
                  and platform requirements.
                </p>
                <div className="mt-6 space-y-2.5 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Fast
                    payouts processed to verified accounts.
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" /> Clear
                    transaction status tracking in profile.
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="check" className="text-gold shrink-0" />{" "}
                    Protected by bank-grade security protocols.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 13. Tips for New Players ── */}
      <section className="section section-deferred">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="reveal">
            <p className="eyebrow"># Beginner Advice</p>
            <h2 className="t-h2 mt-2">
              Tips for <span className="text-gold-grad">New Players</span>
            </h2>
            <p className="t-body mt-4">
              If you are new to Play Bingo Games Online in Namibia, start by
              understanding the rules rather than immediately focusing on
              winning. The outcome of a bingo game cannot be guaranteed, so
              responsible participation is important.
            </p>
            <div className="mt-6 space-y-3 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>
                  Start with single card tickets until comfortable with game
                  pacing.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>
                  Set clear spending and session time boundaries before opening
                  a room.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>
                  Explore quieter rooms with fewer total participants for varied
                  dynamics.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="check" className="text-gold shrink-0 mt-0.5" />
                <span>
                  Always verify room terms, ticket costs, and prize allocation
                  rules.
                </span>
              </div>
            </div>
          </div>

          <div data-reveal="right" className="reveal">
            <div className="media-frame">
              <Image
                src="/images/bingo/5.png"
                width={500}
                height={400}
                loading="lazy"
                alt="Bingo beginner tips"
              />
              <span className="tag">
                <Icon name="sparkles" /> Smart Play
              </span>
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
              your account.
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
              the way players access them is different.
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

      {/* ── 16. Customer Support ── */}
      <section className="section bg-band section-deferred">
        <div className="wrap">
          <div className="glass p-8 sm:p-12 reveal border-gold/30">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="tag">
                  <Icon name="headset" /> # We Are Here To Help
                </span>
                <h2 className="t-h2 mt-3">
                  Betwin{" "}
                  <span className="text-gold-grad">Customer Support</span>
                </h2>
                <p className="t-body mt-4 !text-base">
                  Do you have questions about online bingo rules, ticket
                  pricing, account verification, or payment transfers? Our
                  support team is ready to guide you around the clock.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href={"/contact"}
                    className="btn btn-primary shadow-glow-sm"
                  >
                    <Icon name="headset" /> Contact Support Team
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="p-6 rounded-2xl border border-white/10 bg-white/5 space-y-3 text-xs text-white/80 w-full max-w-sm">
                  <div className="flex items-center gap-3">
                    <Icon name="check" className="text-gold" />
                    <span>24/7 Dedicated Assistance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="check" className="text-gold" />
                    <span>Fast Ticket &amp; Room Query Resolution</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="check" className="text-gold" />
                    <span>Account Verification Help</span>
                  </div>
                </div>
              </div>
            </div>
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
              Step into active rooms, experience automatic dabbing, and enjoy
              transparent payouts with Betwin. Create your account in minutes
              and explore the full lineup of online bingo games today.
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
