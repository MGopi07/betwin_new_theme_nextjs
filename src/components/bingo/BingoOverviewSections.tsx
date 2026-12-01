import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl } from "@/data/site";
import { advantages } from "@/data/bingo";

export function BingoOverviewSections() {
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
    </>
  );
}
