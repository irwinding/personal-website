import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Nav } from "../components/organisms/Nav";
import { Footer } from "../components/organisms/Footer";

export function RootLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <div
        aria-hidden
        className="grid-paper pointer-events-none fixed inset-0 z-0 opacity-60"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Nav />
        <main key={location.pathname} className="fade-in flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
