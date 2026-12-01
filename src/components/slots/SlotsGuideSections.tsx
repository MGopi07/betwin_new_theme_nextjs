import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl, SITE } from "@/data/site";
import {
  choosingCriteria,
  depositSteps,
  withdrawSteps,
  supportTopics,
  slotFaqs,
} from "@/data/slots";

export function SlotsGuideSections() {
  return (
    <>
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
            <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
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
                width={560}
                height={560}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 360px"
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
