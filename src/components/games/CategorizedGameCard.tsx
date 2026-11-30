import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl, isExternalUrl } from "@/data/site";
import type { CategorizedGame } from "@/data/games";

export function CategorizedGameCard({ game }: { game: CategorizedGame }) {
  const playHref = getRouteUrl("play");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-crimson-deep/40 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-2xl hover:shadow-crimson/20">
      {/* Media container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/60">
        <Image
          src={game.img}
          alt={game.alt}
          title={game.title}
          width={600}
          height={375}
          quality={95}
          loading="lazy"
          className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-crimson-deep/85 via-transparent to-black/15" />
      </div>

      {/* Details container */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base sm:text-lg font-bold text-white transition-colors group-hover:text-gold">
            {game.internalHref ? (
              <Link href={game.internalHref} className="hover:underline">
                {game.name}
              </Link>
            ) : (
              game.name
            )}
          </h3>
          {game.badge && (
            <span className="shrink-0 rounded-full border border-gold/25 bg-gold/10 px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-gold">
              {game.badge}
            </span>
          )}
        </div>

        {/* Star rating */}
        <div className="mt-2 flex items-center gap-1 text-gold text-xs">
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span className="text-gold/80">★</span>
          <span className="ml-1.5 text-[11px] text-white/60">{game.reviews}</span>
        </div>

        {/* Description */}
        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-white/70">
          {game.desc}
        </p>

        {/* CTA Actions */}
        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/8">
          <a
            href={playHref}
            target={isExternalUrl(playHref) ? "_blank" : undefined}
            rel={isExternalUrl(playHref) ? "noopener" : undefined}
            className="btn btn-primary btn-sm flex-1 justify-center !py-2 text-xs font-semibold"
          >
            Play Now <Icon name="arrow-right" className="icon-arrow text-xs ml-1" />
          </a>
          {game.internalHref && (
            <Link
              href={game.internalHref}
              className="btn btn-secondary btn-sm shrink-0 border border-white/15 bg-white/[0.05] px-3 !py-2 text-xs font-medium !text-white/90 hover:border-gold/40 hover:bg-white/10 hover:!text-white"
              title={`Read guide for ${game.name}`}
            >
              Guide
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
