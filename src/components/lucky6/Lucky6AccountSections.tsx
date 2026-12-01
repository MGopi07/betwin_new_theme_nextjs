import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl } from "@/data/site";
import {
  regCards,
  bonusPoints,
  moreGames,
  whyCards,
  luckyFaqs,
} from "@/data/lucky6";

export function Lucky6AccountSections() {
  return (
    <>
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
