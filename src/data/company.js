/**
 * Company facts shown in the header, footer, contact section and legal pages.
 *
 * Fill in the empty values exactly as they appear on your registration
 * documents. Anything left as "" is simply not shown on the website, so
 * nothing unverified is ever published.
 */
export const COMPANY = {
  brand: "DZMS",
  // Registered name, exactly as on your registration certificate.
  // Leave empty until confirmed: the site then uses the brand name only.
  legalName: "",
  email: "ceo@dzms.co.in",
  phone: "+91 96540 34295",
  phoneHref: "tel:+919654034295",

  cin: "", // Corporate Identification Number (21 characters)
  gstin: "", // GST number (15 characters)
  registeredOffice: "", // Full registered office address with PIN code
  officeHours: "", // e.g. "Monday to Saturday, 10:00 to 18:30 IST"
  grievanceOfficer: "", // Name of the person who handles privacy requests
  courts: "", // City whose courts have jurisdiction, e.g. "New Delhi"

  // Real profile URLs only, e.g. { label: "LinkedIn", href: "https://..." }
  social: []
};

export const COMPANY_NAME = COMPANY.legalName || COMPANY.brand;

export const LEGAL_UPDATED = "27 December 2026";

export const COMPANY_DETAILS = [
  ["Registered name", COMPANY.legalName],
  ["CIN", COMPANY.cin],
  ["GSTIN", COMPANY.gstin],
  ["Registered office", COMPANY.registeredOffice],
  ["Office hours", COMPANY.officeHours]
].filter(([, value]) => value);
