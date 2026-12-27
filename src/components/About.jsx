import { COMPANY, COMPANY_DETAILS } from "../data/company.js";

export default function About() {
  const rows = [
    ...COMPANY_DETAILS,
    ["Phone", <a className="underline underline-offset-4" href={COMPANY.phoneHref}>{COMPANY.phone}</a>],
    ["Email", <a className="underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>]
  ];
  return (
    <section id="company" className="band on-navy relative overflow-hidden bg-navy text-white">
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h2 text-white">Straight answers before you spend money</h2>
          <p className="mt-5 max-w-[56ch] text-[#D5DEE6]">
            DZMS works with businesses that need dependable websites, software and IT help. If something will not work, costs
            too much or is not needed, we say so.
          </p>
          <p className="mt-4 max-w-[56ch] text-[#D5DEE6]">We do not promise search rankings or sales figures, because nobody controls those.</p>
        </div>
        <dl className="border-t border-white/60">
          {rows.map(([term, value]) => (
            <div key={term} className="grid gap-x-5 border-b border-white/25 py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="text-[#D5DEE6]">{term}</dt>
              <dd className="text-[18px] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
