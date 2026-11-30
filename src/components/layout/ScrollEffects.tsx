"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Reset navbar state on route change
    const navbar = document.getElementById("navbar");
    if (navbar) {
      navbar.classList.remove("scrolled", "is-hidden");
    }

    // Scroll to top immediately on route change unless a hash is targeted
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname]);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    const init = () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const supportsScrollTimeline =
        typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");

      const navbar = document.getElementById("navbar");
      const progressBar = document.getElementById("scrollProgress");
      const parallaxItems = reduceMotion
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      const driftItems = reduceMotion
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>("[data-drift]"));

      let lastY = window.scrollY;
      let ticking = false;

      const onScroll = () => {
        const y = window.scrollY;
        const vh = window.innerHeight;
        const max = document.documentElement.scrollHeight - vh;

        if (navbar) {
          navbar.classList.toggle("scrolled", y > 50);
          const menuOpen = document.getElementById("mobileMenu")?.classList.contains("open");
          if (y > 320 && y > lastY + 4 && !menuOpen) navbar.classList.add("is-hidden");
          else if (y < lastY - 4 || y <= 320) navbar.classList.remove("is-hidden");
        }
        lastY = y;

        if (progressBar && !supportsScrollTimeline) {
          progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
        }

        parallaxItems.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > vh + 200) return;
          const factor = parseFloat(el.dataset.parallax || "0");
          const offset = (rect.top + rect.height / 2 - vh / 2) * -factor;
          el.style.translate = `0 ${offset.toFixed(1)}px`;
        });

        driftItems.forEach((el) => {
          const parent = el.parentElement;
          if (!parent) return;
          const rect = parent.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const factor = parseFloat(el.dataset.drift || "0");
          const offset = (rect.top + rect.height / 2 - vh / 2) * factor;
          el.style.translate = `${offset.toFixed(1)}px 0`;
        });

        ticking = false;
      };

      const requestTick = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      };

      window.addEventListener("scroll", requestTick, { passive: true });
      window.addEventListener("resize", requestTick, { passive: true });

      const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("visible");
            obs.unobserve(el);
          });
        },
        { threshold: 0.05 }
      );

      revealEls.forEach((el) => {
        revealObserver.observe(el);
      });

      const spotlightCards = Array.from(
        document.querySelectorAll<HTMLElement>("[data-spotlight]")
      );
      const onPointerMove = (e: PointerEvent) => {
        const card = e.currentTarget as HTMLElement;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      spotlightCards.forEach((c) => c.addEventListener("pointermove", onPointerMove));

      cleanup = () => {
        window.removeEventListener("scroll", requestTick);
        window.removeEventListener("resize", requestTick);
        revealObserver.disconnect();
        spotlightCards.forEach((c) => c.removeEventListener("pointermove", onPointerMove));
      };
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(init, { timeout: 250 });
      return () => {
        win.cancelIdleCallback?.(id);
        cleanup?.();
      };
    }

    const timer = setTimeout(init, 60);
    return () => {
      clearTimeout(timer);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
