import { buildMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/sections/legal";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How GeetaChandraSoulful Software Private Limited collects, uses, stores and protects personal information across its website and client engagements.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `${site.legalName} ("GCSoulful", "we", "us") is an IT services and technology consulting company incorporated in India (CIN: ${site.cin}). This policy explains how we handle personal information collected through this website and in the course of our business.`,
      `Our registered office is ${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}, ${site.address.country}. For questions about this policy or a specific request, contact us at ${site.email} or ${site.phone}.`,
    ],
  },
  {
    heading: "Information we collect",
    paragraphs: ["We collect information in three broad ways:"],
    list: [
      "Information you provide directly — for example your name, company, email address, phone number and requirement details when you submit an enquiry, or your CV and work history when you apply for a role.",
      "Information collected automatically — standard technical data such as browser type, device type, approximate location and pages visited, where analytics are enabled and you have consented.",
      "Information received in the course of an engagement — documents, system access details and correspondence shared by clients or candidates as part of a project or recruitment process.",
    ],
  },
  {
    heading: "Why we use it",
    list: [
      "To respond to enquiries and provide the services you request.",
      "To assess candidate applications and manage recruitment.",
      "To deliver, support and improve client engagements.",
      "To meet legal, regulatory and contractual obligations.",
      "To send relevant updates where you have asked to receive them, with an unsubscribe option in every message.",
    ],
  },
  {
    heading: "Legal bases",
    paragraphs: [
      "Where applicable law requires a legal basis for processing, we rely on one or more of the following: your consent; the performance of a contract with you; compliance with a legal obligation; and our legitimate interests in operating and improving our business, balanced against your rights.",
    ],
  },
  {
    heading: "Sharing and disclosure",
    paragraphs: [
      "We do not sell personal information. We share it only where necessary to provide a service, and only with parties who are bound by confidentiality and data-protection obligations. This may include:",
    ],
    list: [
      "Client organisations, where you have been submitted as a candidate with your knowledge.",
      "Service providers such as email, hosting and analytics providers acting on our instructions.",
      "Professional advisers, auditors and insurers where required.",
      "Authorities, where we are legally required to disclose information.",
    ],
  },
  {
    heading: "International transfers",
    paragraphs: [
      "We operate from India and may work with clients and service providers in other countries. Where personal information is transferred internationally, we take reasonable steps to ensure it receives an appropriate level of protection consistent with applicable law.",
    ],
  },
  {
    heading: "Retention",
    paragraphs: [
      "We keep personal information only as long as needed for the purpose it was collected for, plus any period required by law or contract. Retention periods vary by data type: enquiry records are typically kept for a limited period after resolution, and candidate records are kept for a defined period unless you ask us to remove them sooner. When information is no longer needed, we delete or anonymise it.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use administrative, technical and physical safeguards designed to protect personal information against unauthorised access, loss or misuse. These include access controls, encrypted transport, restricted retention and confidentiality obligations for staff and contractors. No system is completely secure, but we take these obligations seriously and review our controls regularly.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Depending on where you are located, you may have rights over your personal information, including the right to access, correct, delete, restrict or object to its processing, and to withdraw consent. To exercise a right, contact us. We may need to verify your identity before acting on a request.",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "This website uses essential cookies to function and, where enabled, optional analytics cookies. You can control optional cookies through the consent banner and your browser settings. See our cookie policy for detail.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy to reflect changes in our practices or the law. The updated version will be published on this page with a revised date. Where changes are material, we will take reasonable steps to bring them to your attention.",
    ],
  },
  {
    heading: "Contact and complaints",
    paragraphs: [
      `If you have a concern about how we have handled your information, contact ${site.email}. We will investigate and respond. If you are not satisfied with our response, you may have the right to complain to the relevant data-protection authority in your jurisdiction.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="How we collect, use and protect personal information across our website, recruitment process and client engagements."
      updated="20 December 2026"
      sections={sections}
    />
  );
}
