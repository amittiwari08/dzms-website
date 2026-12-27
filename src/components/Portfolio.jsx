import { PORTFOLIO } from "../data/portfolio.js";

export default function Portfolio() {
  if (!PORTFOLIO.length) return null;
  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2 className="h2">Our work</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.map((p) => (
            <li key={p.name} className="border border-rule">
              {p.image && <img src={p.image} alt={`${p.name} website`} loading="lazy" className="aspect-[16/10] w-full border-b border-rule object-cover object-top" />}
              <div className="p-6">
                <h3 className="text-[1.4rem]">{p.name}</h3>
                <p className="text-[16px] text-slate">{p.type}</p>
                <p className="mt-3 text-[16px]">{p.desc}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block">
                  {p.domain}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
