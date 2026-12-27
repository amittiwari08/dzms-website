import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Process from "./components/Process.jsx";
import Pricing from "./components/Pricing.jsx";
import About from "./components/About.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Pricing />
      <About />
      <FAQ />
      <Contact />
    </>
  );
}

const PAGES = { privacy: Privacy, terms: Terms };

export default function App({ page }) {
  const Page = PAGES[page] || Home;

  // Sections do not exist until React renders, so links such as /#pricing need this.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: "instant" }));
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Navbar home={Page === Home} />
      <main id="main">
        <Page />
      </main>
      <Footer home={Page === Home} />
    </>
  );
}
