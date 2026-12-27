const STEPS = [
  ["Talk", "You tell us what you need. We ask questions until the goal is clear."],
  ["Plan", "You receive the scope, timeline and price to review and approve."],
  ["Design", "You see the screens and comment before we build them."],
  ["Build and test", "We build in stages and test on phones and computers."],
  ["Launch", "We put it live, hand over access and agree any ongoing support."]
];

export default function Process() {
  return (
    <section id="process" className="band">
      <div className="wrap">
        <h2 className="h2">How we work</h2>
        <p className="lead">Five steps. Nothing is built until you have approved the plan.</p>
        <ol className="mt-12 grid gap-y-8 lg:grid-cols-5">
          {STEPS.map(([title, desc], i) => (
            <li key={title} className="relative flex gap-5 lg:block lg:pr-7">
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-8 left-6 top-12 w-px bg-navy lg:bottom-auto lg:left-12 lg:right-0 lg:top-6 lg:h-px lg:w-auto" />
              )}
              <span className="relative flex h-12 w-12 flex-none items-center justify-center rounded-full border border-navy bg-white font-head text-[1.35rem] font-semibold text-navy">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="text-[1.4rem]">{title}</h3>
                <p className="mt-2 text-[16px] text-slate">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
