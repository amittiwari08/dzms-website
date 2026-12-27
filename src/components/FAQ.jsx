import { FAQ as ITEMS } from "../data/faq.js";

export default function FAQ() {
  return (
    <section id="faq" className="band">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[20rem_1fr]">
        <h2 className="h2">Common questions</h2>
        <div className="border-t border-navy">
          {ITEMS.map((item) => (
            <details key={item.q} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[18px] font-semibold text-navy hover:text-amber [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1.5 h-4 w-4 flex-none transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 5l6 6 6-6" />
                </svg>
              </summary>
              <p className="max-w-[66ch] pb-6 text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
