import { useEffect, useState } from "react";
import { navLinks, site } from "../data/content";

function useClock(tz: string) {
  const [time, setTime] = useState("—");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
}

export function Nav() {
  const time = useClock(site.timezone);

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center px-5 py-5 md:px-8 font-mono text-[11px] uppercase tracking-[0.08em] backdrop-blur-md bg-gradient-to-b from-ink/85 to-transparent">
      <a href="#top" className="inline-flex items-center gap-2 font-serif italic font-medium normal-case text-lg tracking-tight">
        <span>{site.initials}</span>
        <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
      </a>

      <nav className="hidden md:flex gap-8 justify-center">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="group relative">
            {l.label}
            <span className="absolute -bottom-1 left-0 right-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-x-100" />
          </a>
        ))}
      </nav>

      <span className="justify-self-end text-muted">
        SG · {time} {site.tzLabel}
      </span>
    </header>
  );
}
