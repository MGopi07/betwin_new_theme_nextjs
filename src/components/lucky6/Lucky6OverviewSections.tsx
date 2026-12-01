import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl } from "@/data/site";
import { howToSteps, guideCards, rulesPoints } from "@/data/lucky6";

export function Lucky6OverviewSections() {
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

    </>
  );
}
