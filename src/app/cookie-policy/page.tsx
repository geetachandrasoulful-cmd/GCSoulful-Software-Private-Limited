import { buildMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/sections/legal";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "What cookies and similar technologies the GCSoulful website uses, why, and how you can control them.",
  path: "/cookie-policy",
});

const sections: LegalSection[] = [
  {
    heading: "What cookies are",
    paragraphs: [
      "Cookies are small text files stored on your device when you visit a website. They help sites work correctly, remember preferences and, where enabled, understand how visitors use the site. Similar technologies such as local storage may be used for comparable purposes.",
    ],
  },
  {
    heading: "Cookies we use",
    paragraphs: ["This website is designed to use as few cookies as possible. The categories are:"],
    list: [
      "Essential — required for the site and its security to function. These cannot be switched off through the consent banner because the site will not work without them.",
      "Preference — used to remember a choice you make, such as dismissing the cookie banner. Stored locally in your browser.",
      "Analytics — optional. If enabled, they help us understand which pages are used so we can improve the site. These are only set where you have consented.",
    ],
  },
  {
    heading: "Specific storage we use",
    paragraphs: ["The current site uses the following browser storage:"],
    list: [
      "gc-cookie-consent — records whether you accepted or declined optional cookies. Stored in local storage. No personal data is contained in the value.",
      "Analytics cookies — where an analytics provider is configured and you have consented. These are not set by default.",
    ],
  },
  {
    heading: "Managing cookies",
    paragraphs: [
      "You can accept or decline optional cookies using the banner shown on your first visit. You can also clear stored data and block cookies through your browser settings. Blocking essential storage may affect how parts of the site behave.",
      "Because browser controls differ, refer to your browser's help pages for the exact steps.",
    ],
  },
  {
    heading: "Third parties",
    paragraphs: [
      "Where optional analytics are enabled, the relevant provider may set cookies subject to its own privacy policy. We do not use advertising or cross-site tracking cookies on this site.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "If we add or remove cookie categories, we will update this policy and, where required, ask for consent again.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [`Questions about cookies can be sent to ${site.email}.`],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      description="The cookies and browser storage this site uses, and how to control them."
      updated="20 December 2026"
      sections={sections}
      contactNote="If you have a question about cookies or consent, contact us and we will explain exactly what is stored and why."
    />
  );
}
