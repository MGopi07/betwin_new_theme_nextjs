"use client";

import { useRef, useState, useEffect, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl } from "@/data/site";

export interface SlotCategoryItem {
  title: string;
  desc: string;
  img: string;
  badge: string;
}

const DURATION = 4500;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () =>
  typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
const getReducedMotionServer = () => false;

export function SlotCategoriesSlider({
  categories,
}: {
  categories: SlotCategoryItem[];
}) {
  const registerHref = getRouteUrl("register");
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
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
    const updateDots = () => {
      setDotCount(getLastIndex() + 1);
    };
    updateDots();
    const ro = new ResizeObserver(updateDots);
    ro.observe(track);
    return () => ro.disconnect();
  }, [getLastIndex]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 }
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
      className={`slider carousel mt-8 md:mt-12 ${!isPlaying ? "is-paused" : ""} ${
        holding ? "is-holding" : ""
      } ${!onScreen ? "is-offscreen" : ""} ${dotCount < 2 ? "is-single" : ""}`}
      style={{ "--slide-duration": `${DURATION}ms` } as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label="Slot game categories slider"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHolding(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHolding(false)}
      onFocusCapture={() => setHolding(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHolding(false);
      }}
    >
      <ul
        ref={trackRef}
        id="slotCategoriesTrack"
        className="carousel-track"
        tabIndex={0}
        aria-live={isPlaying ? "off" : "polite"}
      >
        {categories.map((cat, i) => (
          <li key={i} className="list-none">
            <article
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${categories.length}: ${cat.title}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-crimson-deep/40 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  width={400}
                  height={250}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 360px"
                />
                <div className="absolute top-3 left-3 rounded-full bg-crimson-bright/90 px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-white border border-white/20">
                  {cat.badge}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-white group-hover:text-gold transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70 flex-1">
                  {cat.desc}
                </p>
                <div className="mt-5 pt-3 border-t border-white/5">
                  <a
                    href={registerHref}
                    className="btn btn-primary btn-sm w-full justify-center text-xs font-semibold !py-2.5"
                  >
                    Play Now <Icon name="arrow-right" className="icon-arrow text-xs ml-1" />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {/* Slider Controls */}
      <div className="slider-controls mt-6">
        <div className="slider-dots" role="group" aria-label="Choose a category">
          {Array.from({ length: dotCount }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`slider-dot cursor-pointer ${index === i ? "is-active" : ""}`}
              aria-label={`Show slide ${i + 1}`}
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
              className="icon-btn cursor-pointer"
              aria-label={isPlaying ? "Pause slider" : "Play slider"}
              onClick={() => setPlaying((p) => !p)}
            >
              {isPlaying ? <Icon name="pause" /> : <Icon name="play" />}
            </button>
          )}
          <button
            type="button"
            className="icon-btn cursor-pointer"
            aria-label="Previous category"
            onClick={() => go(index <= 0 ? getLastIndex() : index - 1)}
          >
            <Icon name="chevron-left" />
          </button>
          <button
            type="button"
            className="icon-btn cursor-pointer"
            aria-label="Next category"
            onClick={() => go(index >= getLastIndex() ? 0 : index + 1)}
          >
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>
    </div>
  );
}
