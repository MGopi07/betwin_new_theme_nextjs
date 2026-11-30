interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  lead?: string;
  centered?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  lead,
  centered = false,
}: SectionHeaderProps) {
  return (
    <div className={`section-head reveal ${centered ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="t-h2 mt-2">
        {title} <span className="text-gold-grad">{highlight}</span>
      </h2>
      {lead && <p className="t-lead mt-3">{lead}</p>}
    </div>
  );
}
