"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { GAMES } from "@/data/games";
import { GameCard } from "@/components/games/GameCard";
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

export function GamesCarousel() {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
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
    return Math.max(
      0,
      Math.round((track.scrollWidth - track.clientWidth) / step),
    );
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
    [getLastIndex, getStep, reduceMotion],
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
      { threshold: 0.35 },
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
      className={`slider carousel mt-10 md:mt-12 ${!isPlaying ? "is-paused" : ""} ${
        holding ? "is-holding" : ""
      } ${!onScreen ? "is-offscreen" : ""} ${dotCount < 2 ? "is-single" : ""}`}
      style={{ "--slide-duration": `${DURATION}ms` } as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label="Game categories"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHolding(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHolding(false)}
      onFocusCapture={() => setHolding(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setHolding(false);
      }}
    >
      <ul
        ref={trackRef}
        id="gamesGrid"
        className="carousel-track"
        tabIndex={0}
        aria-live={isPlaying ? "off" : "polite"}
      >
        {GAMES.map((game, i) => (
          <li key={game.id} id={game.id}>
            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${GAMES.length}: ${game.title}`}
            >
              <GameCard game={game} />
            </div>
          </li>
        ))}
      </ul>

      <div className="slider-controls">
        <div className="slider-dots" role="group" aria-label="Choose a game">
          {Array.from({ length: dotCount }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`slider-dot ${index === i ? "is-active" : ""}`}
              aria-label={`Show game ${i + 1}`}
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
              aria-label={isPlaying ? "Pause games" : "Play games"}
              onClick={() => setPlaying((p) => !p)}
            >
              {isPlaying ? <Icon name="pause" /> : <Icon name="play" />}
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label="Previous game"
            onClick={() => go(index <= 0 ? getLastIndex() : index - 1)}
          >
            <Icon name="chevron-left" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Next game"
            onClick={() => go(index >= getLastIndex() ? 0 : index + 1)}
          >
            <Icon name="chevron-right" />
          </button>
        </div>
      </div>
    </div>
  );
}
