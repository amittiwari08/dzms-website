import { COMPANY, LEGAL_UPDATED } from "../data/company.js";

export const Mail = () => <a className="link" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

export default function LegalPage({ title, children }) {
  return (
    <article className="wrap band">
      <div className="prose-legal max-w-[72ch]">
        <h1 className="text-[clamp(2.1rem,4vw,3rem)]">{title}</h1>
        <p className="border-b border-navy pb-6 text-slate">Last updated {LEGAL_UPDATED}</p>
        {children}
      </div>
    </article>
  );
}
