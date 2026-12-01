"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

const DURATION = 7000;
const TOTAL_SLIDES = 3;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServer = () => false;

export function HeroSlider() {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [holding, setHolding] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isPlaying = playing && !reduceMotion;

  const go = useCallback(
    (next: number, direction?: 1 | -1) => {
      const target = (next + TOTAL_SLIDES) % TOTAL_SLIDES;
      if (target === index) return;
      setDir(direction ?? (next > index ? 1 : -1));
      setIndex(target);
    },
    [index],
  );

  useEffect(() => {
    if (!isPlaying || holding) return;
    const timer = setTimeout(() => go(index + 1, 1), DURATION);
    return () => clearTimeout(timer);
  }, [index, isPlaying, holding, go]);

  return (
    <div
      className={`slider ${!isPlaying ? "is-paused" : ""} ${holding ? "is-holding" : ""} ${
        reduceMotion ? "is-static" : ""
      }`}
      style={{ "--slide-duration": `${DURATION}ms` } as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label="BETWIN highlights"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHolding(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHolding(false)}
      onFocusCapture={() => setHolding(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setHolding(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1, 1);
        if (e.key === "ArrowLeft") go(index - 1, -1);
      }}
    >
      <div
        className="slider-viewport"
        style={{ "--dir": dir } as React.CSSProperties}
        aria-live={isPlaying ? "off" : "polite"}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") return;
          touchStartRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          if (!touchStartRef.current) return;
          const dx = e.clientX - touchStartRef.current.x;
          const dy = e.clientY - touchStartRef.current.y;
          touchStartRef.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          touchStartRef.current = null;
        }}
      >
        {/* Slide 1: Brand promotion */}
        <article
          className={`slide ${index === 0 ? "is-active" : ""}`}
          aria-roledescription="slide"
          aria-label="1 of 3"
          aria-hidden={index !== 0}
          inert={index !== 0 ? true : undefined}
        >
          <div>
            <span className="tag">
              <Icon name="gamepad-2" /> Brand promotion
            </span>
            <p className="t-display mt-6">
              Explore Online Casino Games with{" "}
              <span className="text-gold-grad">Betwin</span>
            </p>
            <p className="t-lead mt-6 max-w-[34rem]">
              Discover an exciting collection of online casino games in Namibia
              with Betwin. Explore Aviator, slot games, Lucky 6, bingo and other
              popular casino games, all in one destination.
            </p>
            <div className="mt-8">
              <Link
                href="/games"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Explore All Games{" "}
                <Icon name="arrow-right" className="icon-arrow" />
              </Link>
            </div>
          </div>

          <div className="hero-visual" data-parallax="0.06" aria-hidden="true">
            {/* Seamless, ultra-soft luxury backdrop glow (no harsh edges or circular borders) */}
            <div
              className="pointer-events-none absolute -inset-16 -z-10 rounded-full opacity-60 blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(228,6,59,0.38) 0%, rgba(200,16,46,0.18) 45%, transparent 75%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-4 -z-10 rounded-full opacity-45 blur-[60px]"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(212,175,55,0.28) 0%, transparent 65%)",
              }}
            />

            <Image
              src="/images/new_banner/casino-update1.png"
              alt="BETWIN premium games showcase"
              width={700}
              height={700}
              priority
              fetchPriority="high"
              decoding="sync"
              sizes="(max-width: 768px) 340px, (max-width: 1024px) 580px, 700px"
              className="hero-cutout"
            />
            <div className="float-chip bottom-[8%] left-0 sm:left-[2%]">
              <span className="icon-circle">
                <Icon name="gamepad-2" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">
                  One destination
                </span>
                <span className="block text-sm font-semibold">
                  Aviator · Slots · Lucky 6 · Bingo
                </span>
              </span>
            </div>
          </div>
        </article>

        {/* Slide 2: Aviator Game in Namibia */}
        <article
          className={`slide ${index === 1 ? "is-active" : ""}`}
          aria-roledescription="slide"
          aria-label="2 of 3"
          aria-hidden={index !== 1}
          inert={index !== 1 ? true : undefined}
        >
          <div>
            <span className="tag">
              <Icon name="zap" /> Aviator Game in Namibia
            </span>
            <h1 className="t-display mt-6">
              Aviator Game in <span className="text-gold-grad">Namibia</span>
            </h1>
            <p className="t-lead mt-6 max-w-[34rem]">
              Play Aviator Game Online in Namibia with BetWin and experience
              fast-paced rounds, rising multipliers, and real-time cash-out.
              Place your bet, watch the multiplier climb, and cash out before
              the round ends.
            </p>
            <p className="t-body mt-4 max-w-[34rem]">
              Enjoy a simple gaming experience on mobile or desktop, subject to
              platform availability and applicable terms.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/games#aviator"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Explore Aviator Games Namibia{" "}
                <Icon name="arrow-right" className="icon-arrow" />
              </Link>
            </div>
          </div>

          <div className="hero-visual" data-parallax="0.06" aria-hidden="true">
            <div className="absolute inset-[12%] rounded-full bg-gold/20 blur-3xl" />
            <Image
              src="/images/new_banner/aviator-new.png"
              alt=""
              width={700}
              height={700}
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 768px) 340px, (max-width: 1024px) 580px, 700px"
              className="hero-cutout"
            />
            {/* <div className="absolute inset-[3%] rounded-full border border-gold/25" /> */}
            {/* <div className="absolute inset-[15%] rounded-full border border-gold/20" /> */}
            {/* <div className="float-chip right-0 top-[10%] sm:right-[2%]">
              <span className="icon-circle">
                <Icon name="zap" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Crash gaming</span>
                <span className="block text-sm font-semibold">
                  Real-time cash-out
                </span>
              </span>
            </div> */}
          </div>
        </article>

        {/* Slide 3: Explore Lucky 6 Game in Namibia */}
        <article
          className={`slide ${index === 2 ? "is-active" : ""}`}
          aria-roledescription="slide"
          aria-label="3 of 3"
          aria-hidden={index !== 2}
          inert={index !== 2 ? true : undefined}
        >
          <div>
            <span className="tag">
              <Icon name="sparkles" /> Lucky 6 Namibia
            </span>
            <h2 className="t-display mt-6">
              Explore Lucky 6 Game in{" "}
              <span className="text-gold-grad">Namibia</span>
            </h2>
            <p className="t-lead mt-6 max-w-[34rem]">
              Experience Lucky 6 on Betwin and learn about its game features,
              rules, and how to play. Enjoy a range of online games available on
              one platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/games#lucky-6"
                className="btn btn-primary btn-lg w-full sm:w-auto"
              >
                Play Lucky 6 on Betwin{" "}
                <Icon name="arrow-right" className="icon-arrow" />
              </Link>
            </div>
          </div>

          <div className="hero-visual" data-parallax="0.06" aria-hidden="true">
            {/* <div className="absolute inset-[12%] rounded-full bg-gold/20 blur-3xl" /> */}
            {/* <div className="absolute inset-[3%] rounded-full border border-gold/20" /> */}
            {/* <div className="absolute inset-[15%] rounded-full border border-gold/15" /> */}
            <Image
              src="/images/new_banner/lucky-1.png"
              alt=""
              width={700}
              height={700}
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 768px) 340px, (max-width: 1024px) 580px, 700px"
              className="hero-cutout"
            />
          </div>
        </article>
      </div>

      {/* Slider controls */}
      <div className="slider-controls">
        <div className="flex items-center gap-3">
          <div className="slider-dots" role="group" aria-label="Choose a slide">
            {[
              "Slide 1: Explore premium games",
              "Slide 2: Play bigger, win bigger",
              "Slide 3: Fast and convenient payments",
            ].map((label, i) => (
              <button
                key={label}
                type="button"
                className={`slider-dot ${index === i ? "is-active" : ""}`}
                aria-label={label}
                aria-current={index === i ? "true" : undefined}
                onClick={() => go(i)}
              >
                <span className="slider-dot-track">
                  <span className="slider-dot-fill" />
                </span>
              </button>
            ))}
          </div>
          <p className="slider-count hidden sm:block" aria-hidden="true">
            <strong>{String(index + 1).padStart(2, "0")}</strong> / 03
          </p>
        </div>
        <div className="flex items-center gap-2">
          {!reduceMotion && (
            <button
              type="button"
              className="icon-btn"
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setPlaying((p) => !p)}
            >
              {isPlaying ? <Icon name="pause" /> : <Icon name="play" />}
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label="Previous slide"
            onClick={() => go(index - 1, -1)}
          >
            <Icon name="chevron-left" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Next slide"
            onClick={() => go(index + 1, 1)}
          >
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>
    </div>
  );
}
