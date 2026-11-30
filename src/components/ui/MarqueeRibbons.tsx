const BACK_ITEMS = [
  "Play Bigger",
  "Win Bigger",
  "Live Dealers",
  "Big Bonuses",
  "Play on Mobile",
  "Secure Play",
];

const FRONT_ITEMS = [
  "Slots",
  "Live Casino",
  "Sports Betting",
  "Aviator",
  "Deposits & Withdrawals",
  "Welcome Bonus",
  "24/7 Support",
];

function MarqueeTrack({ items }: { items: string[] }) {
  // Repeat 4x to cover wide screens seamlessly without client DOM cloning
  const repeated = [0, 1, 2, 3];
  return (
    <ul className="ribbon-track">
      {repeated.map((copy) =>
        items.map((label, idx) => (
          <li key={`${copy}-${idx}`} aria-hidden={copy > 0 ? true : undefined}>
            {label}
          </li>
        ))
      )}
    </ul>
  );
}

export function MarqueeRibbons() {
  return (
    <div className="ribbons" aria-label="What you'll find on BETWIN">
      <div className="ribbon ribbon-back" aria-hidden="true">
        <MarqueeTrack items={BACK_ITEMS} />
      </div>
      <div className="ribbon ribbon-front">
        <MarqueeTrack items={FRONT_ITEMS} />
      </div>
    </div>
  );
}
