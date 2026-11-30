import Image from "next/image";
import type { GameItem } from "@/data/games";
import { Icon } from "@/components/ui/Icon";
import { getRouteUrl, isExternalUrl } from "@/data/site";

export function GameCard({ game }: { game: GameItem }) {
  const playHref = getRouteUrl("play");

  return (
    <article className="game-card group">
      <div className="game-media has-img">
        <Image
          src={game.img}
          alt={game.title}
          width={900}
          height={800}
          quality={95}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 420px"
          loading="lazy"
        />
      </div>
      <div className="game-shade" aria-hidden="true" />

      <div className="game-top">
        {game.live ? (
          <span className="game-badge game-badge-live">
            <span className="live-dot" /> Live
          </span>
        ) : game.badge ? (
          <span className="game-badge">{game.badge}</span>
        ) : (
          <span />
        )}
        <span className="game-icon" aria-hidden="true">
          <Icon name={game.icon} />
        </span>
      </div>

      <div className="game-panel">
        <div className="game-header">
          <p className="game-cat">{game.cat}</p>
          <h3 className="game-title">{game.title}</h3>
        </div>
        <div className="game-drawer">
          <div className="game-drawer-inner">
            <p className="game-desc">{game.desc}</p>
            <a
              href={playHref}
              target={isExternalUrl(playHref) ? "_blank" : undefined}
              rel={isExternalUrl(playHref) ? "noopener" : undefined}
              className="btn btn-primary btn-sm game-play stretched"
            >
              Play now<span className="sr-only">: {game.title}</span>{" "}
              <Icon name="arrow-right" className="icon-arrow" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
