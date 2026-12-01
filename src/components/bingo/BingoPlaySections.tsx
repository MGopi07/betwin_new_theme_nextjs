import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl } from "@/data/site";
import {
  bingoFormats,
  mobileFeatures,
  registerSteps,
  loginSteps,
  choosingCriteria,
} from "@/data/bingo";

export function BingoPlaySections() {
  return (
    <>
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

    </>
  );
}
