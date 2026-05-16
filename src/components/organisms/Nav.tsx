import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { navLinks, site } from "../../data/content";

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
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-6 px-5 py-4 md:px-8">
        <NavLink to="/" className="group inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-tight">
          <span>{site.initials}</span>
          <span className="block h-1.5 w-1.5 bg-accent transition-transform duration-300 group-hover:rotate-45" />
        </NavLink>

        <nav className="hidden md:flex justify-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em]">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `relative px-3 py-1 transition-colors duration-200 ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-2 right-2 -bottom-[17px] h-[2px] bg-accent" />
                  )}
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <span className="justify-self-end font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <span className="hidden sm:inline">SG · </span>
          {time}
        </span>
      </div>

      <nav className="flex justify-center gap-1 border-t border-line py-2 font-mono text-[11px] uppercase tracking-[0.14em] md:hidden">
        {navLinks.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `px-3 py-1 ${isActive ? "text-accent" : "text-muted"}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
