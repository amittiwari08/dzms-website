import { useState } from "react";
import Logo from "./Logo.jsx";
import { PORTFOLIO } from "../data/portfolio.js";
import { COMPANY } from "../data/company.js";

const LINKS = [
  ["Services", "#services"],
  ...(PORTFOLIO.length ? [["Our work", "#work"]] : []),
  ["Process", "#process"],
  ["Pricing", "#pricing"],
  ["Company", "#company"],
  ["FAQ", "#faq"]
];

export default function Navbar({ home }) {
  const [open, setOpen] = useState(false);
  const to = (hash) => (home ? hash : `/${hash}`);

  return (
    <>
      <div className="on-navy bg-navy text-[14.5px] text-white">
        <div className="wrap flex flex-wrap justify-between gap-x-6 py-1.5">
          <a href={COMPANY.phoneHref} className="py-1 hover:underline">
            {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="py-1 hover:underline">
            {COMPANY.email}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-white">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <a href={home ? "#main" : "/"} aria-label="DZMS, home">
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {LINKS.map(([label, hash]) => (
              <a key={hash} href={to(hash)} className="py-2 text-base font-medium underline-offset-8 hover:text-amber hover:underline">
                {label}
              </a>
            ))}
            <a href={to("#contact")} className="btn-primary !min-h-[44px] !px-5 !py-2">
              Contact us
            </a>
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="min-h-[44px] rounded-[3px] border border-navy px-3.5 text-base font-semibold text-navy lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Main" className="wrap border-t border-rule pb-5 lg:hidden">
            {[...LINKS, ["Contact us", "#contact"]].map(([label, hash]) => (
              <a key={hash} href={to(hash)} onClick={() => setOpen(false)} className="block border-b border-rule py-3 font-medium">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
