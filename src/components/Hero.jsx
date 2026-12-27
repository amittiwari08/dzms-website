import { FileText, IndianRupee, PhoneCall, ShieldCheck } from "lucide-react";
import Guilloche from "./Guilloche.jsx";
import { Mark } from "./Logo.jsx";

const PLAN = [
  ["Goal", "What the project must achieve"],
  ["Scope", "What is included, and what is not"],
  ["Timeline", "Milestones from start to launch"],
  ["Price", "The cost of the scope above"],
  ["Support", "Help after launch, if you want it"]
];

const POINTS = [
  [FileText, "Scope agreed first", "You see the plan before work starts."],
  [IndianRupee, "Clear starting price", "Websites start at ₹15,000."],
  [PhoneCall, "Direct contact", "Call or email us about your project."],
  [ShieldCheck, "Your details stay private", "We do not sell your personal data."]
];

function PlanSheet() {
  return (
    <div className="relative bg-white p-2.5 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
      <div className="border border-navy px-6 pb-3 pt-6 sm:px-8">
        <div className="flex items-center gap-4 border-b-2 border-navy pb-5">
          <Mark className="h-12 w-12" />
          <p className="font-head text-[1.5rem] font-semibold leading-tight text-navy">What goes in your project plan</p>
        </div>
        <dl>
          {PLAN.map(([term, text]) => (
            <div key={term} className="grid items-baseline gap-x-5 border-b border-rule py-3.5 last:border-0 sm:grid-cols-[6rem_1fr]">
              <dt className="font-head text-[1.15rem] font-semibold text-navy">{term}</dt>
              <dd className="text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="on-navy relative overflow-hidden bg-navy-deep text-white">
        <Guilloche className="-right-28 top-1/2 hidden h-[820px] w-[820px] lg:block -translate-y-1/2 text-[#5F83A3] opacity-50" />
        <div className="wrap relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.4rem,4.4vw,3.6rem)] !leading-[1.06] text-white">
              IT and digital services, planned properly from day one.
            </h1>
            <p className="mt-6 max-w-[48ch] text-[19px] text-[#D5DEE6]">
              DZMS builds websites, apps and business systems, and looks after them once they are live. You approve the plan
              and the price before we begin.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">Request an estimate</a>
              <a href="#services" className="btn border border-white/60 text-white hover:bg-white hover:text-navy">See services</a>
            </div>
          </div>
          <PlanSheet />
        </div>
      </section>

      <section aria-label="What to expect" className="border-b border-rule bg-white">
        <ul className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(([Icon, title, text]) => (
            <li key={title} className="flex gap-4 py-6 lg:py-8 lg:pr-6">
              <Icon aria-hidden="true" strokeWidth={1.6} className="mt-0.5 h-7 w-7 flex-none text-amber" />
              <div>
                <p className="font-semibold text-navy">{title}</p>
                <p className="text-[15.5px] leading-snug text-slate">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
