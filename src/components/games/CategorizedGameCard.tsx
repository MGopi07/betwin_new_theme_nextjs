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
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/90 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {game.badge ? (
            <span className="rounded-full bg-crimson-bright/90 px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wider text-white shadow-md border border-white/20">
              {game.badge}
            </span>
          ) : (
            <span />
          )}
        </div>
      </div>

      {/* Details container */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base sm:text-lg font-bold text-white transition-colors group-hover:text-gold">
            {game.internalHref ? (
              <Link href={game.internalHref} className="hover:underline">
                {game.name}
              </Link>
            ) : (
              game.name
            )}
          </h3>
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
        <div className="mt-4 flex items-center gap-2 pt-2 border-t border-white/5">
          <a
            href={playHref}
            target={isExternalUrl(playHref) ? "_blank" : undefined}
            rel={isExternalUrl(playHref) ? "noopener" : undefined}
            className="btn btn-primary btn-sm w-full justify-center !py-2 text-xs font-semibold"
          >
            Play Now <Icon name="arrow-right" className="icon-arrow text-xs ml-1" />
          </a>
          {game.internalHref && (
            <Link
              href={game.internalHref}
              className="btn btn-secondary btn-sm px-2.5 !py-2 text-xs shrink-0"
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
