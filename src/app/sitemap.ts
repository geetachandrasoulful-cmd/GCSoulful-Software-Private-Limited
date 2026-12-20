import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { jobs } from "@/content/jobs";
import { articles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{ path: string; priority: number; frequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, frequency: "weekly" },
    { path: "/services", priority: 0.9, frequency: "monthly" },
    { path: "/industries", priority: 0.9, frequency: "monthly" },
    { path: "/technology", priority: 0.8, frequency: "monthly" },
    { path: "/workforce-solutions", priority: 0.9, frequency: "monthly" },
    { path: "/careers", priority: 0.8, frequency: "weekly" },
    { path: "/insights", priority: 0.8, frequency: "weekly" },
    { path: "/about", priority: 0.7, frequency: "monthly" },
    { path: "/contact", priority: 0.7, frequency: "yearly" },
    { path: "/partner-with-us", priority: 0.8, frequency: "monthly" },
    { path: "/privacy-policy", priority: 0.2, frequency: "yearly" },
    { path: "/terms", priority: 0.2, frequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, frequency: "yearly" },
    { path: "/recruitment-privacy", priority: 0.2, frequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.frequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industries.map((industry) => ({
      url: `${site.url}/industries/${industry.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...jobs.map((job) => ({
      url: `${site.url}/careers/${job.slug}`,
      lastModified: new Date(job.posted),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${site.url}/insights/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
