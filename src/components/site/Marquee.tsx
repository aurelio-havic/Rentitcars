const KEYWORDS = [
  "Premium Vermietung",
  "AMG",
  "BMW M",
  "Audi RS",
  "Porsche",
  "Schweiz",
  "Car Sharing",
];

export default function Marquee() {
  const items = [...KEYWORDS, ...KEYWORDS, ...KEYWORDS];
  return (
    <div className="bg-ink-900 border-y border-gold/20 py-5 marquee">
      <div className="marquee-track">
        {items.map((name, i) => (
          <span
            key={`a-${i}`}
            className="font-sans font-light text-gold text-sm md:text-base tracking-[0.4em] uppercase whitespace-nowrap flex items-center gap-12"
          >
            {name}
            <span className="text-gold/40">·</span>
          </span>
        ))}
      </div>
      <div className="marquee-track" aria-hidden="true">
        {items.map((name, i) => (
          <span
            key={`b-${i}`}
            className="font-sans font-light text-gold text-sm md:text-base tracking-[0.4em] uppercase whitespace-nowrap flex items-center gap-12"
          >
            {name}
            <span className="text-gold/40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
