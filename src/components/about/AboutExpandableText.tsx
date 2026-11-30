"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function AboutExpandableText() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-6 space-y-3.5">
      <p className="t-lead">
        Betwin is an online casino platform designed to bring different
        gaming options together in one place. We aim to provide a
        straightforward experience where players can explore games,
        understand how they work and access the platform through desktop
        and mobile devices.
      </p>

      {/* Expandable 2 paragraphs */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          expanded
            ? "grid-rows-[1fr] opacity-100 mt-3.5"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden space-y-3.5">
          <p className="t-body !text-[0.9375rem] sm:!text-[1.02rem] !leading-[1.65]">
            From casino games and slots to Aviator and bingo, Betwin offers
            different gaming categories to explore. We focus on providing a
            convenient platform with accessible information, clear
            navigation and support when players need assistance.
          </p>
          <p className="t-body !text-[0.9375rem] sm:!text-[1.02rem] !leading-[1.65]">
            Whether you are exploring online gaming for the first time or
            looking for different gaming categories, Betwin makes it easier
            to find your preferred games in one place.
          </p>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="group inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold transition-all duration-300 hover:border-gold hover:bg-gold/20 hover:shadow-glow-sm"
          aria-expanded={expanded}
        >
          <span>{expanded ? "Read Less" : "Read More"}</span>
          <Icon
            name="chevron-right"
            className={`text-xs transition-transform duration-300 ${
              expanded ? "-rotate-90 text-crimson-bright" : "rotate-90 group-hover:translate-y-0.5"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
