import { Check } from "lucide-react";

const PLANS = [
  { name: "Website", price: "From ₹15,000", desc: "A new company website, or a replacement for an old one.", features: ["Works on phones and computers", "Services, contact details and enquiry form", "Basic SEO setup", "Help with domain and launch"] },
  { name: "Custom software", price: "Priced after planning", desc: "A web app, mobile app or portal made for one job.", features: ["Features chosen with you", "Connections to tools you already use", "Delivery in agreed stages", "Access and handover at launch"] },
  { name: "Systems and support", price: "Priced after planning", desc: "ERP, cloud and regular IT help for your team.", features: ["Review of your current setup", "Installation and data transfer", "Backups and access control", "Ongoing maintenance if needed"] }
];

export default function Pricing() {
  return (
    <section id="pricing" className="band bg-mist">
      <div className="wrap">
        <h2 className="h2">Pricing</h2>
        <p className="lead">The amount of work sets the price. You get an estimate first, and you decide whether to go ahead.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className="flex flex-col border border-rule border-t-4 border-t-navy bg-white p-7 sm:p-8">
              <h3 className="text-[1.5rem]">{p.name}</h3>
              <p className="mt-2 font-head text-[1.5rem] font-semibold text-amber">{p.price}</p>
              <p className="mt-3 text-slate">{p.desc}</p>
              <ul className="mb-8 mt-5 space-y-2.5 border-t border-rule pt-5 text-[16px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-navy" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-outline mt-auto">Request an estimate</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
