import { marqueeItems } from "../data/content";

export function Marquee() {
  const loop = [...marqueeItems, ...marqueeItems];
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-paper/10 py-5 font-serif italic text-[clamp(1.2rem,2.5vw,2rem)] text-paper/55"
    >
      <div className="inline-flex animate-marquee gap-9 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-9">
            {item}
            <span className="text-accent">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
