import { buildMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/home/hero";
import { StatsBand } from "@/components/home/stats";
import { WhoWeAre } from "@/components/home/who-we-are";
import { Divisions } from "@/components/home/divisions";
import { EngagementModels } from "@/components/home/engagement";
import { IndustriesGrid } from "@/components/home/industries";
import { TechEcosystem } from "@/components/home/tech-ecosystem";
import { WhyUs } from "@/components/home/why-us";
import { ProcessTimeline } from "@/components/home/process";
import { InsightsPreview } from "@/components/home/insights-preview";
import { DualCta } from "@/components/home/dual-cta";

export const metadata = buildMetadata({
  title: "GCSoulful — Technology Consulting & Workforce Solutions",
  description:
    "GeetaChandraSoulful Software Private Limited (GCSoulful) delivers enterprise integration, technology consulting, screened engineering talent, dedicated teams and AI, cloud and security projects from Bengaluru, India. Excellence with Passion.",
  path: "/",
  keywords: [
    "IT staffing company",
    "technology consulting",
    "workforce solutions",
    "AI engineering",
    "cloud consulting",
    "cybersecurity services",
    "enterprise integration",
  ],
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsBand />
      <WhoWeAre />
      <Divisions />
      <EngagementModels />
      <IndustriesGrid />
      <TechEcosystem />
      <WhyUs />
      <ProcessTimeline />
      <InsightsPreview />
      <DualCta />
    </>
  );
}
