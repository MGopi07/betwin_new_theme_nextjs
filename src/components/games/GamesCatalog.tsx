"use client";

import { useState } from "react";
import { GAME_CATEGORIES } from "@/data/games";
import { CategorizedGameCard } from "./CategorizedGameCard";
import { Icon } from "@/components/ui/Icon";

export function GamesCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const totalGamesCount = GAME_CATEGORIES.reduce(
    (acc, cat) => acc + cat.games.length,
    0
  );

  const filteredCategories =
    activeCategory === "all"
      ? GAME_CATEGORIES
      : GAME_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="catalog" className="section section-deferred">
      <div className="wrap">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Complete Lobby</p>
          <h2 className="t-h2 mt-4">
            Most Popular Games in{" "}
            <span className="text-gold-grad">Namibia</span>
          </h2>
          <p className="t-lead mt-4">
            Browse our complete portfolio of real-money games. Spin slots, test
            your table strategy, challenge instant crash games, or play number lotteries.
          </p>

          {/* Category Filter Tabs */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter games by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`chip-link transition-all cursor-pointer ${
                activeCategory === "all" ? "is-active" : ""
              }`}
            >
              <Icon name="gamepad-2" /> All Games
              <span className="chip-count">{totalGamesCount}</span>
            </button>
            {GAME_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`chip-link transition-all cursor-pointer ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <Icon name={cat.icon} /> {cat.title}
                  <span className="chip-count">{cat.games.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories & Cards Grid */}
        <div className="mt-14 space-y-16">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className="scroll-mt-24 is-entering"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4 gap-3">
                <div>
                  <span className="font-display text-sm font-bold tracking-wider text-gold">
                    {cat.tag}
                  </span>
                  <h3 className="t-h2 mt-1">{cat.title}</h3>
                  <p className="t-body mt-2 text-sm text-white/70 max-w-2xl">
                    {cat.desc}
                  </p>
                </div>
                <span className="text-xs font-semibold text-white/50 tracking-wider">
                  {cat.games.length} AVAILABLE TITLES
                </span>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {cat.games.map((game) => (
                  <CategorizedGameCard key={game.id} game={game} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
