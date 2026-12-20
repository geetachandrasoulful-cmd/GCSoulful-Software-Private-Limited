import { buildMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/sections/legal";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "The terms governing use of the GCSoulful website and the basis on which we provide information and services.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `These terms govern your use of this website, operated by ${site.legalName}. By accessing or using the site, you agree to these terms. If you do not agree, please do not use the site.`,
      "Separate written agreements govern client engagements and recruitment. Where a signed contract or statement of work exists, that document takes precedence over these website terms for the matters it covers.",
    ],
  },
  {
    heading: "Use of the website",
    paragraphs: ["You may use this website for lawful purposes only. You agree not to:"],
    list: [
      "Attempt to gain unauthorised access to the site, its systems or connected data.",
      "Interfere with the site's operation, including through automated scraping that degrades performance.",
      "Submit false, misleading or unlawful information through any form.",
      "Use the site to transmit malware or any harmful code.",
      "Infringe the intellectual property or privacy rights of others.",
    ],
  },
  {
    heading: "Information on the site",
    paragraphs: [
      "The content on this website is provided for general information. It does not constitute legal, financial or professional advice, and it is not a binding offer to provide services.",
      "We aim to keep information accurate and current, but we make no warranty that every page is complete, accurate or up to date. Capability descriptions, role catalogues and industry pages describe the services we offer; they are not claims of specific client engagements, certifications or partnerships unless expressly stated.",
    ],
  },
  {
    heading: "No vendor-partnership claims",
    paragraphs: [
      "Technology names and platform references on this site describe skills and capability. They do not imply that GCSoulful holds an official partnership, reseller status or certification with any vendor unless a separate documented agreement exists and is stated.",
      "Third-party product names, logos and brands shown on this site are the trademarks or registered trademarks of their respective owners. They are used only to identify the tools and platforms our teams work with. Their use does not indicate any affiliation with, sponsorship by, or endorsement from those owners.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "Unless otherwise stated, the site's design, text, graphics and code are owned by or licensed to GCSoulful and are protected by intellectual property laws. You may view and print pages for your own reference. You may not reproduce, republish or redistribute content for commercial purposes without our written permission.",
    ],
  },
  {
    heading: "Third-party links",
    paragraphs: [
      "The site may link to third-party websites. We do not control those sites and are not responsible for their content, policies or availability. Following a third-party link is at your own discretion.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, GCSoulful is not liable for any indirect, incidental, special or consequential loss arising from your use of, or inability to use, this website. Nothing in these terms limits liability that cannot lawfully be limited.",
      "If you are a client, the liability provisions in your signed agreement apply to the services we provide.",
    ],
  },
  {
    heading: "Confidentiality of enquiries",
    paragraphs: [
      "Information you submit through an enquiry form is treated as confidential business information. We use it to respond to your enquiry and, where relevant, to prepare a proposal. We will not disclose it to third parties except as needed to respond or as required by law.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Subject to any separate agreement, the courts of Bengaluru, Karnataka have exclusive jurisdiction over disputes arising from use of this website.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms from time to time. The current version is published on this page. Continued use of the site after a change constitutes acceptance of the updated terms.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [`Questions about these terms can be sent to ${site.email}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      description="The basis on which this website may be used, and how our published information should be understood."
      updated="20 December 2026"
      sections={sections}
    />
  );
}
