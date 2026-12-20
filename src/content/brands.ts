import {
  brandGroups,
  brandIcons,
  featuredBrandSlugs,
  type BrandGroup,
  type BrandIcon,
} from "./brand-icons";

export { brandGroups, featuredBrandSlugs };
export type { BrandGroup, BrandIcon };

const bySlug = new Map(brandIcons.map((icon) => [icon.slug, icon]));

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const byName = new Map<string, BrandIcon>();
for (const icon of brandIcons) {
  byName.set(normalize(icon.title), icon);
  byName.set(normalize(icon.slug), icon);
}

/**
 * Common ways our content refers to a platform, mapped to a brand slug.
 * Keys are normalised (lowercase, punctuation removed).
 */
const aliases: Record<string, string> = {
  anthropicclaude: "anthropic",
  googlegemini: "googlegemini",
  gemini: "googlegemini",
  huggingface: "huggingface",
  java: "openjdk",
  openjdk: "openjdk",
  csharp: "csharp",
  net: "dotnet",
  dotnet: "dotnet",
  nextjs: "nextdotjs",
  nextdotjs: "nextdotjs",
  nodejs: "nodedotjs",
  nodedotjs: "nodedotjs",
  vue: "vuedotjs",
  vuejs: "vuedotjs",
  tailwindcss: "tailwindcss",
  aws: "amazonwebservices",
  amazonwebservices: "amazonwebservices",
  microsoftazure: "microsoftazure",
  azure: "microsoftazure",
  googlecloud: "googlecloud",
  gcp: "googlecloud",
  kafka: "apachekafka",
  apachekafka: "apachekafka",
  spark: "apachespark",
  apachespark: "apachespark",
  airflow: "apacheairflow",
  apacheairflow: "apacheairflow",
  githubactions: "githubactions",
  argocd: "argo",
  powerbi: "powerbi",
  paloalto: "paloaltonetworks",
  paloaltonetworks: "paloaltonetworks",
  burpsuite: "burpsuite",
  owaspzap: "owasp",
  mulesoft: "mulesoft",
  ibmappconnect: "ibm",
  ibmapiconnect: "ibm",
  oracleerp: "oracle",
  microsoftsentinel: "microsoft",
  awssecurity: "amazonwebservices",
  awslambda: "amazonwebservices",
  azurefunctions: "microsoftazure",
  azureiot: "microsoftazure",
  awsiot: "amazonwebservices",
  salesforcecommerce: "salesforce",
  spring: "springboot",
  springboot: "springboot",
  reactnative: "react",
};

export function getBrand(slug: string) {
  return bySlug.get(slug);
}

export function getBrands(slugs: string[]) {
  return slugs.map((slug) => bySlug.get(slug)).filter((icon): icon is BrandIcon => Boolean(icon));
}

/** Resolve a free-text technology name (e.g. "Microsoft Azure") to a logo. */
export function resolveBrand(name: string) {
  const key = normalize(name);
  const alias = aliases[key];
  if (alias) return bySlug.get(alias);
  return byName.get(key);
}

/** Brand logos shown on each service detail page. */
export const serviceBrands: Record<string, string[]> = {
  "it-staffing": [
    "typescript",
    "python",
    "javascript",
    "react",
    "nodedotjs",
    "openjdk",
    "dotnet",
    "amazonwebservices",
    "microsoftazure",
    "docker",
    "postgresql",
    "mongodb",
  ],
  "software-engineering": [
    "react",
    "nextdotjs",
    "nodedotjs",
    "python",
    "openjdk",
    "dotnet",
    "typescript",
    "graphql",
    "postgresql",
    "mongodb",
    "docker",
    "githubactions",
  ],
  "ai-generative-ai": [
    "openai",
    "anthropic",
    "googlegemini",
    "langchain",
    "huggingface",
    "pytorch",
    "tensorflow",
    "milvus",
    "nvidia",
  ],
  cybersecurity: [
    "splunk",
    "paloaltonetworks",
    "fortinet",
    "okta",
    "burpsuite",
    "owasp",
    "amazonwebservices",
    "microsoftazure",
    "docker",
    "kubernetes",
  ],
  "cloud-data-devops": [
    "amazonwebservices",
    "microsoftazure",
    "googlecloud",
    "docker",
    "kubernetes",
    "terraform",
    "githubactions",
    "snowflake",
    "databricks",
    "apachespark",
    "postgresql",
    "grafana",
  ],
  "enterprise-integration": [
    "ibm",
    "mulesoft",
    "sap",
    "oracle",
    "salesforce",
    "microsoft",
    "apachekafka",
    "graphql",
  ],
};

/** Platforms highlighted on the partner page. */
export const partnerBrands = ["ibm", "mulesoft", "sap", "oracle", "salesforce", "microsoft", "amazonwebservices", "googlecloud"];
