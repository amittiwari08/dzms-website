import LegalPage, { Mail } from "./LegalPage.jsx";
import { COMPANY, COMPANY_NAME } from "../data/company.js";

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy explains what personal data {COMPANY_NAME} (“we”) collects through this website, why we collect it
        and the choices you have.
      </p>

      <h2>What we collect</h2>
      <p>We collect only what you enter in the enquiry form or send us by email or phone:</p>
      <ul>
        <li>your name and email address</li>
        <li>your phone number, company, country and type of business, if you give them</li>
        <li>the service, budget, timeline and project description you provide</li>
      </ul>
      <p>
        This website does not use advertising or analytics cookies. Our hosting and email providers may keep technical
        records, such as IP addresses, for security and delivery.
      </p>

      <h2>Why we use it</h2>
      <p>
        We use your details to reply to your enquiry, prepare a plan or estimate, and carry out work you ask us to do. The
        enquiry form asks for your consent before you send it. We do not sell your personal data.
      </p>

      <h2>Who receives it</h2>
      <p>
        Enquiries are delivered to our mailboxes through EmailJS, a form delivery service, and our email providers. These
        providers may process data outside India. We may also disclose data where the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details for as long as needed to deal with your enquiry or project, and longer only where the law
        requires it, for example for tax records.
      </p>

      <h2>Your choices</h2>
      <p>Email <Mail /> to:</p>
      <ul>
        <li>ask what personal data we hold about you</li>
        <li>correct or update it</li>
        <li>ask us to erase it</li>
        <li>withdraw your consent, which does not affect use before you withdrew it</li>
      </ul>
      <p>We may need to confirm your identity before we act on a request.</p>

      <h2>Children</h2>
      <p>This website is for businesses. Please do not send us personal data about anyone under 18.</p>

      <h2>Questions and complaints</h2>
      <p>
        {COMPANY.grievanceOfficer ? `Write to ${COMPANY.grievanceOfficer} at ` : "Write to "}
        <Mail /> or call <a className="link" href={COMPANY.phoneHref}>{COMPANY.phone}</a>. If we do not resolve your complaint, you may have the
        right to approach the Data Protection Board of India under the Digital Personal Data Protection Act, 2023.
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will publish the new version here with a new date.</p>
    </LegalPage>
  );
}
