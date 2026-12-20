import { buildMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/sections/legal";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Recruitment Privacy Notice",
  description:
    "How GCSoulful collects and uses candidate information during recruitment, and the choices available to applicants.",
  path: "/recruitment-privacy",
});

const sections: LegalSection[] = [
  {
    heading: "Scope",
    paragraphs: [
      "This notice explains how GCSoulful handles personal information provided by candidates and applicants, whether through this website, by email, through a recruiter or via a third-party job board. It supplements our general privacy policy.",
    ],
  },
  {
    heading: "Information we collect",
    list: [
      "Contact details such as name, email address, phone number and location.",
      "Professional information such as your CV, work history, skills, education, certifications and references.",
      "Links you choose to share, such as a LinkedIn, GitHub or portfolio profile.",
      "Assessment outputs from technical screens or interviews, recorded against a defined rubric.",
      "Right-to-work, availability and compensation expectations where relevant to a role.",
    ],
  },
  {
    heading: "How we use candidate information",
    list: [
      "To assess your application against the role you applied for.",
      "To consider you for other roles that may be a fit, unless you ask us not to.",
      "To contact you about your application and the recruitment process.",
      "To submit your profile to a client, only with your knowledge and for a specific role.",
      "To meet legal, contractual and record-keeping obligations.",
    ],
  },
  {
    heading: "Sharing with clients",
    paragraphs: [
      "We do not send your CV to a client without telling you which client and which role. Where a client engages us to fill a position, your profile may be shared with the hiring team for assessment. We ask clients to treat candidate information confidentially.",
    ],
  },
  {
    heading: "Retention",
    paragraphs: [
      "We keep candidate records for a defined period after the recruitment process ends so we can consider you for future roles. If you would prefer we delete your record, tell us and we will do so, subject to any legal retention requirement.",
    ],
  },
  {
    heading: "Your choices",
    list: [
      "Ask us what information we hold about you and request a copy.",
      "Ask us to correct inaccurate information.",
      "Ask us to delete your candidate record.",
      "Withdraw consent to be considered for future roles.",
      "Ask us not to share your profile with clients.",
    ],
  },
  {
    heading: "Assessments and automated decisions",
    paragraphs: [
      "Our screening involves human review against a written rubric. We do not make hiring decisions by automated processing alone. Where an assessment exercise is used, its purpose and format are explained to you in advance.",
    ],
  },
  {
    heading: "Equal opportunity",
    paragraphs: [
      "We assess candidates on capability and potential. We do not discriminate on the basis of gender, age, religion, caste, disability or any other protected characteristic. If you need an accommodation during the process, tell us and we will arrange it.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Candidate information is stored in access-controlled systems and shared on a need-to-know basis. We do not sell candidate data.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `For any recruitment privacy request, contact ${site.careersEmail} with the subject line "Candidate data request". We may need to verify your identity before acting on a request.`,
    ],
  },
];

export default function RecruitmentPrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Recruitment Privacy Notice"
      description="How we handle candidate information during recruitment, and the choices available to you."
      updated="20 December 2026"
      sections={sections}
      contactNote={`Recruitment data requests can be sent to ${site.careersEmail} with the subject line "Candidate data request".`}
    />
  );
}
