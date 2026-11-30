"use client";

import { useRef, useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { REVIEWS } from "@/data/reviews";
import { Icon } from "@/components/ui/Icon";

const DURATION = 4500;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServer = () => false;

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ReviewsCarousel() {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dotCount, setDotCount] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [holding, setHolding] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const isPlaying = playing && !reduceMotion;

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return track?.clientWidth || 320;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const getLastIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const step = getStep();
    return Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step));
  }, [getStep]);

  const go = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const last = getLastIndex();
      const clamped = Math.max(0, Math.min(next, last));
      setIndex(clamped);
      track.scrollTo({
        left: clamped * getStep(),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [getLastIndex, getStep, reduceMotion]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(() => {
      setDotCount(getLastIndex() + 1);
    });
    ro.observe(track);
    return () => ro.disconnect();
  }, [getLastIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.35 }
    );
    obs.observe(root);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || holding || !onScreen || dotCount <= 1) return;
    const timer = setTimeout(() => {
      const last = getLastIndex();
      go(index >= last ? 0 : index + 1);
    }, DURATION);
    return () => clearTimeout(timer);
  }, [index, isPlaying, holding, onScreen, dotCount, getLastIndex, go]);

  return (
    <div
      ref={rootRef}
      className={`slider carousel ${!isPlaying ? "is-paused" : ""} ${
        holding ? "is-holding" : ""
      } ${!onScreen ? "is-offscreen" : ""} ${dotCount < 2 ? "is-single" : ""}`}
      style={{ "--slide-duration": `${DURATION}ms` } as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label="Player reviews"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHolding(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHolding(false)}
      onFocusCapture={() => setHolding(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHolding(false);
      }}
    >
      <div
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        aria-live={isPlaying ? "off" : "polite"}
      >
        {REVIEWS.map((r, i) => (
          <figure
            key={r.name}
            className="card review-card"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${REVIEWS.length}`}
          >
            <div className="flex items-center justify-between">
              <span
                className="flex gap-0.5 text-gold"
                role="img"
                aria-label={`Rated ${r.rating} out of 5`}
              >
                {Array.from({ length: r.rating }, (_, s) => (
                  <Icon key={s} name="star" className="h-4 w-4 fill-current" />
                ))}
              </span>
              <Icon name="quote" className="h-7 w-7 text-gold/70" />
            </div>
            <blockquote className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-snow/90">
              “{r.text}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <span className="review-avatar grid h-11 w-11 shrink-0 place-items-center rounded-full border border-red-500/30 bg-[#16161B] font-display text-sm font-bold text-white shadow-sm">
                {initials(r.name)}
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-white">
                  {r.name}
                </span>
                {r.verified ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                    <Icon name="badge-check" className="h-3.5 w-3.5 text-emerald-400" />{" "}
                    Verified player
                  </span>
                ) : (
                  <span className="block text-xs text-muted">{r.role}</span>
                )}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="slider-controls">
        <div className="slider-dots" role="group" aria-label="Choose a review">
          {Array.from({ length: dotCount }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`slider-dot ${index === i ? "is-active" : ""}`}
              aria-label={`Show review ${i + 1}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => go(i)}
            >
              <span className="slider-dot-track">
                <span className="slider-dot-fill" />
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {!reduceMotion && (
            <button
              type="button"
              className="icon-btn"
              aria-label={isPlaying ? "Pause reviews" : "Play reviews"}
              onClick={() => setPlaying((p) => !p)}
            >
              {isPlaying ? <Icon name="pause" /> : <Icon name="play" />}
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label="Previous review"
            onClick={() => go(index <= 0 ? getLastIndex() : index - 1)}
          >
            <Icon name="chevron-left" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Next review"
            onClick={() => go(index >= getLastIndex() ? 0 : index + 1)}
          >
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>
    </div>
  );
}
