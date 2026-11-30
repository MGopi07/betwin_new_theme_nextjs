import { Icon } from "./Icon";
import type { IconName } from "@/data/site";

const STATS: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Happy Players", text: "A friendly community of players" },
  { icon: "zap", title: "Fast Withdrawals", text: "Withdraw via available payment methods on BetWin" },
  { icon: "shield-check", title: "Secure & Fair Play", text: "Your account safety comes first" },
  { icon: "headset", title: "24/7 Support", text: "Help whenever you need it" },
];

export function TrustStats({
  id,
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  return (
    <ul
      id={id}
      className={`stats glass !rounded-card ${className}`}
      aria-label="Why players choose BETWIN"
    >
      {STATS.map((item) => (
        <li key={item.title} className="stat">
          <span className="icon-circle">
            <Icon name={item.icon} />
          </span>
          <div>
            <p className="stat-title">{item.title}</p>
            <p className="stat-text">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
