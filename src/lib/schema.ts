import { site } from "@/content/site";
import type { ServiceDivision } from "@/content/services";
import type { Industry } from "@/content/industries";
import type { Job } from "@/content/jobs";
import type { Article } from "@/content/insights";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    legalName: site.legalName,
    alternateName: site.name,
    identifier: site.cin,
    url: site.url,
    logo: `${site.url}/brand/gcsoulful-logo.svg`,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    slogan: site.tagline,
    foundingDate: site.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: Object.values(site.socials).filter(Boolean),
    knowsAbout: [
      "Enterprise integration and middleware",
      "IBM integration technologies",
      "MuleSoft integration",
      "API integration and management",
      "IT consulting",
      "Software engineering",
      "Artificial intelligence and machine learning",
      "Cybersecurity",
      "Cloud engineering",
      "Workforce solutions and technology training",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    publisher: { "@type": "Organization", name: site.legalName },
  };
}

export function serviceSchema(service: ServiceDivision) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@type": "Organization", name: site.legalName, url: site.url },
    areaServed: "Worldwide",
    serviceType: service.shortTitle,
  };
}

export function industrySchema(industry: Industry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.shortTitle} technology services`,
    description: industry.summary,
    url: `${site.url}/industries/${industry.slug}`,
    provider: { "@type": "Organization", name: site.legalName, url: site.url },
  };
}

export function jobPostingSchema(job: Job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.posted,
    employmentType: job.type.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: site.legalName,
      sameAs: site.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "IN",
      },
    },
    directApply: true,
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: site.legalName },
    mainEntityOfPage: `${site.url}/insights/${article.slug}`,
  };
}

export function breadcrumbSchema(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.href}`,
    })),
  };
}
