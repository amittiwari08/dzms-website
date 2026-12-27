import LegalPage, { Mail } from "./LegalPage.jsx";
import { COMPANY, COMPANY_NAME } from "../data/company.js";

export default function Terms() {
  return (
    <LegalPage title="Terms of service">
      <p>
        These terms cover your use of this website, operated by {COMPANY_NAME} (“we”). Project work is covered by a
        separate agreement between you and us.
      </p>

      <h2>Information on this website</h2>
      <p>
        We try to keep this website accurate, but service descriptions and starting prices are general information. They are
        not a binding offer.
      </p>

      <h2>Estimates and project work</h2>
      <p>
        Sending an enquiry does not create a contract. Work begins once you and we have agreed the scope, price and timeline.
        That agreement sets out payment, changes, cancellation, refunds, ownership of the work and support. If it conflicts
        with these terms, the agreement applies.
      </p>

      <h2>Search and marketing results</h2>
      <p>
        Search rankings, indexing dates, traffic and sales depend on factors outside our control. We do not guarantee them.
      </p>

      <h2>Content and trademarks</h2>
      <p>
        The text, design and logo on this website belong to us or are used with permission. Other company and product names belong to
        their owners. Please ask before you reuse our content.
      </p>

      <h2>Links to other websites</h2>
      <p>If we link to another website, its owners are responsible for their content and policies.</p>

      <h2>Acceptable use</h2>
      <p>Do not use this website to break the law, send spam, or try to disrupt it or gain access you are not allowed.</p>

      <h2>Liability</h2>
      <p>
        We provide this website as it is. To the extent the law allows, we are not liable for loss caused by relying on its
        general information. Nothing here limits rights that cannot be limited by law.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India.
        {COMPANY.courts && ` The courts at ${COMPANY.courts} have jurisdiction.`}
      </p>

      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <Mail />.</p>
    </LegalPage>
  );
}
