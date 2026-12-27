import Logo from "./Logo.jsx";
import { PORTFOLIO } from "../data/portfolio.js";
import { COMPANY, COMPANY_NAME, COMPANY_DETAILS } from "../data/company.js";

const LINKS = [
  ["Services", "#services"],
  ...(PORTFOLIO.length ? [["Our work", "#work"]] : []),
  ["Process", "#process"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
  ["Contact us", "#contact"]
];

export default function Footer({ home }) {
  const item = "block py-1.5 underline-offset-4 hover:underline";
  return (
    <footer className="on-navy bg-navy-deep text-[16px] text-[#CBD6DF]">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <dl className="mt-5 max-w-[42ch] space-y-1.5">
            {COMPANY_DETAILS.map(([term, value]) => (
              <div key={term}>
                <dt className="inline">{term}: </dt>
                <dd className="inline text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <nav aria-label="Footer">
          <p className="mb-2 font-semibold text-white">Website</p>
          {LINKS.map(([label, hash]) => (
            <a key={hash} href={home ? hash : `/${hash}`} className={item}>{label}</a>
          ))}
        </nav>
        <nav aria-label="Legal">
          <p className="mb-2 font-semibold text-white">Legal</p>
          <a href="/privacy.html" className={item}>Privacy policy</a>
          <a href="/terms.html" className={item}>Terms of service</a>
        </nav>
        <div>
          <p className="mb-2 font-semibold text-white">Contact</p>
          <a href={COMPANY.phoneHref} className={item}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className={item}>{COMPANY.email}</a>
          {COMPANY.social.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className={item}>{s.label}</a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className="wrap py-5 text-[15px]">
          © {new Date().getFullYear()} {COMPANY_NAME.replace(/\.$/, "")}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
