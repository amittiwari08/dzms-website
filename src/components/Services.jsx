import { SERVICE_GROUPS } from "../data/services.js";
import { TECH } from "../data/tech.js";

export default function Services() {
  return (
    <section id="services" className="band bg-mist">
      <div className="wrap">
        <h2 className="h2">Services</h2>
        <p className="lead">Choose one, or combine several under one plan.</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.title} className="border border-rule bg-white">
              <div className="bg-navy px-7 py-6 lg:min-h-[9.5rem]">
                <h3 className="text-[1.8rem] text-white">{group.title}</h3>
                <p className="mt-1.5 text-[16px] leading-snug text-[#D5DEE6]">{group.desc}</p>
              </div>
              <ul className="px-7">
                {group.items.map(({ name, icon: Icon, desc }) => (
                  <li key={name} className="flex gap-4 border-b border-rule py-5 last:border-0">
                    <Icon aria-hidden="true" strokeWidth={1.6} className="mt-0.5 h-6 w-6 flex-none text-amber" />
                    <div>
                      <h4 className="font-semibold leading-snug text-navy">{name}</h4>
                      <p className="mt-1 text-[16px] leading-normal text-slate">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[16px] text-slate">
          <span className="font-semibold text-navy">Technologies we work with: </span>
          {TECH.join(", ")}.
        </p>
      </div>
    </section>
  );
}
