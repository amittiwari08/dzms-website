import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, NOTIFY_EMAILS } from "../emailConfig.js";
import { COMPANY } from "../data/company.js";
import { SERVICE_NAMES } from "../data/services.js";

const SERVICE_OPTIONS = [...SERVICE_NAMES, "Not sure yet"];
const BUSINESS = ["Startup", "Company", "Restaurant", "Hospital or clinic", "School or college", "Agency", "Other"];
const BUDGETS = ["₹15,000 to ₹50,000", "₹50,000 to ₹2,00,000", "₹2,00,000 to ₹10,00,000", "Above ₹10,00,000", "Not decided"];
const TIMELINES = ["As soon as possible", "Within 1 month", "Within 3 months", "Flexible"];

function Field({ label, name, error, optional, children }) {
  return (
    <div>
      <label htmlFor={name} className="font-semibold text-navy">
        {label}
        {optional && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1.5 text-[15.5px] font-medium text-[#A61B1B]">{error}</p>}
    </div>
  );
}

function Select({ name, options, placeholder = "Select one", ...rest }) {
  return (
    <select id={name} name={name} defaultValue="" className="field" {...rest}>
      <option value="" disabled>{placeholder}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

function check(d) {
  const errors = {};
  if (d.name.length < 2) errors.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(d.email)) errors.email = "Enter an email address like name@company.com.";
  if (!d.service) errors.service = "Select a service, or choose “Not sure yet”.";
  if (d.description.length < 10) errors.description = "Describe what you need in a sentence or two.";
  if (!d.consent) errors.consent = "Tick this box so we can use your details to reply.";
  return errors;
}

export default function Contact() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  async function onSubmit(e) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(formRef.current));
    const d = Object.fromEntries(
      ["name", "email", "phone", "company", "country", "service", "business", "budget", "timeline", "description", "consent"]
        .map((k) => [k, String(raw[k] || "").trim()])
    );
    const found = check(d);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current.elements[first].focus();
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: NOTIFY_EMAILS.join(", "),
          service: d.service,
          business_type: d.business || "Not given",
          budget: d.budget || "Not given",
          timeline: d.timeline || "Not given",
          description: d.description,
          file_names: "None (files are requested by email)",
          from_name: d.name,
          from_company: d.company || "Not given",
          from_email: d.email,
          from_phone: d.phone || "Not given",
          from_country: d.country || "Not given"
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const invalid = (name) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined
  });

  return (
    <section id="contact" className="band bg-mist">
      <div className="wrap grid gap-14 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <div>
          <h2 className="h2">Request an estimate</h2>
          <p className="lead">Tell us what you need and we will follow up with questions or next steps.</p>
          <dl className="mt-8 border-t border-navy">
            <div className="border-b border-rule py-4">
              <dt className="font-semibold text-navy">Call</dt>
              <dd><a href={COMPANY.phoneHref} className="link">{COMPANY.phone}</a></dd>
            </div>
            <div className="border-b border-rule py-4">
              <dt className="font-semibold text-navy">Email</dt>
              <dd><a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a></dd>
              <dd className="mt-1 text-[16px] text-slate">Send briefs and reference files here.</dd>
            </div>
          </dl>
        </div>

        {status === "sent" ? (
          <div role="status" className="self-start border bg-white border-rule border-t-4 border-t-navy p-8 sm:p-10">
            <h3 className="text-[1.6rem]">Request sent</h3>
            <p className="mt-3 max-w-[56ch] text-slate">
              We have your details and will reply by email. To add files or anything you missed, write to{" "}
              <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>.
            </p>
            <button type="button" className="btn-outline mt-7" onClick={() => setStatus("idle")}>Send another request</button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-white border border-rule border-t-4 border-t-navy p-6 sm:p-10">
            <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <Field label="Full name" name="name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className="field" {...invalid("name")} />
              </Field>
              <Field label="Email" name="email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" className="field" {...invalid("email")} />
              </Field>
              <Field label="Phone" name="phone" optional>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" />
              </Field>
              <Field label="Company" name="company-name" optional>
                <input id="company-name" name="company" autoComplete="organization" className="field" />
              </Field>
              <Field label="Country" name="country" optional>
                <input id="country" name="country" autoComplete="country-name" className="field" />
              </Field>
              <Field label="Type of business" name="business" optional>
                <Select name="business" options={BUSINESS} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Service" name="service" error={errors.service}>
                  <Select name="service" options={SERVICE_OPTIONS} {...invalid("service")} />
                </Field>
              </div>
              <Field label="Budget" name="budget" optional>
                <Select name="budget" options={BUDGETS} />
              </Field>
              <Field label="Timeline" name="timeline" optional>
                <Select name="timeline" options={TIMELINES} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="What do you need?" name="description" error={errors.description}>
                  <textarea id="description" name="description" rows={5} className="field" {...invalid("description")} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <label className="flex gap-3 text-[16px]">
                  <input id="consent" name="consent" type="checkbox" value="yes" className="mt-1 h-5 w-5 flex-none accent-navy" {...invalid("consent")} />
                  <span>
                    I agree that {COMPANY.brand} may use these details to reply to my request, as described in the{" "}
                    <a href="/privacy.html" className="link">privacy policy</a>.
                  </span>
                </label>
                {errors.consent && <p id="consent-error" className="mt-1.5 text-[15.5px] font-medium text-[#A61B1B]">{errors.consent}</p>}
              </div>
            </div>

            {status === "failed" && (
              <p role="alert" className="mt-6 border-l-4 border-[#A61B1B] bg-[#FBF0F0] p-4 text-[16px]">
                Your request was not sent. Check your connection and try again, or email{" "}
                <a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a>.
              </p>
            )}

            <button type="submit" disabled={status === "sending"} className="btn-primary mt-8 w-full disabled:opacity-60 sm:w-auto">
              {status === "sending" ? "Sending request" : "Send request"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
