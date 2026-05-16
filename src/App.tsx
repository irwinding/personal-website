import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Work } from "./components/Work";
import { Writing } from "./components/Writing";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <div
        aria-hidden
        className="grain pointer-events-none fixed inset-0 z-[100] opacity-[0.06] mix-blend-overlay"
      />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Writing />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
