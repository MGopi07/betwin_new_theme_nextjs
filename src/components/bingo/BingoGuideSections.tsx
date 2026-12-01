import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { AccordionFaq } from "@/components/ui/AccordionFaq";
import { getRouteUrl } from "@/data/site";
import { whyBetwinCards, comparisonRows, bingoFaqs } from "@/data/bingo";

export function BingoGuideSections() {
  return (
    <>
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
