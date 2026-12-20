/**
 * Generates src/content/brand-icons.ts from Simple Icons.
 *
 * Simple Icons is CC0 1.0. Brand names and logos are trademarks of their
 * respective owners; they are used here only to describe technologies we work
 * with, not to imply partnership or endorsement.
 *
 * Run with: node scripts/generate-brand-icons.mjs
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const VERSIONS = ["12.1.0", "15.0.0"];

const groups = [
  {
    id: "ai",
    name: "AI & Generative AI",
    slugs: ["openai", "anthropic", "googlegemini", "langchain", "huggingface", "pytorch", "tensorflow", "milvus", "nvidia"],
  },
  {
    id: "languages",
    name: "Languages",
    slugs: ["typescript", "python", "javascript", "openjdk", "csharp", "dotnet", "go", "sqlite"],
  },
  {
    id: "frontend",
    name: "Frontend",
    slugs: ["react", "nextdotjs", "angular", "vuedotjs", "tailwindcss", "flutter"],
  },
  {
    id: "backend",
    name: "Backend",
    slugs: ["nodedotjs", "fastapi", "django", "springboot", "graphql", "apachekafka"],
  },
  {
    id: "cloud",
    name: "Cloud",
    slugs: ["amazonwebservices", "microsoftazure", "googlecloud", "cloudflare", "vercel"],
  },
  {
    id: "devops",
    name: "DevOps & Platform",
    slugs: [
      "docker",
      "kubernetes",
      "terraform",
      "githubactions",
      "jenkins",
      "argo",
      "helm",
      "prometheus",
      "grafana",
      "git",
      "github",
      "gitlab",
    ],
  },
  {
    id: "data",
    name: "Data & Analytics",
    slugs: [
      "apachespark",
      "snowflake",
      "databricks",
      "dbt",
      "apacheairflow",
      "postgresql",
      "mongodb",
      "redis",
      "mysql",
      "powerbi",
      "tableau",
    ],
  },
  {
    id: "security",
    name: "Cybersecurity",
    slugs: ["splunk", "paloaltonetworks", "fortinet", "okta", "burpsuite", "owasp"],
  },
  {
    id: "enterprise",
    name: "Enterprise Platforms",
    slugs: ["ibm", "mulesoft", "sap", "oracle", "salesforce", "microsoft"],
  },
];

const featured = [
  "ibm",
  "mulesoft",
  "mongodb",
  "nextdotjs",
  "python",
  "javascript",
  "typescript",
  "react",
  "nodedotjs",
  "openjdk",
  "dotnet",
  "amazonwebservices",
  "microsoftazure",
  "googlecloud",
  "docker",
  "kubernetes",
  "terraform",
  "postgresql",
  "snowflake",
  "apachekafka",
  "sap",
  "salesforce",
  "openai",
  "anthropic",
  "pytorch",
  "githubactions",
  "tailwindcss",
  "graphql",
];

const labels = {
  amazonwebservices: "AWS",
  microsoftazure: "Azure",
  googlecloud: "Google Cloud",
  openjdk: "Java",
  dotnet: ".NET",
  csharp: "C#",
  nextdotjs: "Next.js",
  nodedotjs: "Node.js",
  vuedotjs: "Vue.js",
  mulesoft: "MuleSoft",
  googlegemini: "Google Gemini",
  apachekafka: "Apache Kafka",
  apachespark: "Apache Spark",
  apacheairflow: "Apache Airflow",
  githubactions: "GitHub Actions",
  paloaltonetworks: "Palo Alto Networks",
  powerbi: "Power BI",
  burpsuite: "Burp Suite",
  microsoft: "Microsoft",
  ibm: "IBM",
};

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${res.status} ${url}`);
  return res.json();
}

async function getSvg(slug) {
  for (const version of VERSIONS) {
    const url = `https://cdn.jsdelivr.net/npm/simple-icons@${version}/icons/${slug}.svg`;
    const res = await fetch(url);
    if (!res.ok) continue;
    const svg = await res.text();
    if (svg.includes("<svg") && svg.includes("</svg>")) return svg;
  }
  return null;
}

function extractPaths(svg) {
  const paths = [];
  const re = /<path\b([^>]*)\/?>/g;
  let match;
  while ((match = re.exec(svg))) {
    const attrs = match[1];
    const d = /\bd="([^"]+)"/.exec(attrs)?.[1];
    if (!d) continue;
    const fillRule = /\bfill-rule="([^"]+)"/.exec(attrs)?.[1];
    const clipRule = /\bclip-rule="([^"]+)"/.exec(attrs)?.[1];
    paths.push({
      d,
      ...(fillRule ? { fillRule } : {}),
      ...(clipRule ? { clipRule } : {}),
    });
  }
  return paths;
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const metadata = new Map();
for (const version of VERSIONS) {
  try {
    const data = await getJson(`https://cdn.jsdelivr.net/npm/simple-icons@${version}/_data/simple-icons.json`);
    for (const icon of data.icons ?? []) {
      metadata.set(normalize(icon.title), icon.hex);
    }
  } catch (error) {
    console.warn(`Metadata v${version} skipped: ${error.message}`);
  }
}

const allSlugs = [...new Set([...groups.flatMap((group) => group.slugs), ...featured])];
const icons = [];

for (const slug of allSlugs) {
  const svg = await getSvg(slug);
  if (!svg) {
    console.warn(`MISSING  ${slug}`);
    continue;
  }
  const title = (/<title>(.*?)<\/title>/.exec(svg)?.[1] ?? slug).trim();
  const paths = extractPaths(svg);
  if (!paths.length) {
    console.warn(`NO PATH  ${slug}`);
    continue;
  }
  const hex = metadata.get(normalize(title)) ?? "0A211A";
  icons.push({
    slug,
    title: labels[slug] ?? title,
    hex,
    paths,
  });
  console.log(`ok  ${slug.padEnd(20)} ${labels[slug] ?? title}`);
}

icons.sort((a, b) => allSlugs.indexOf(a.slug) - allSlugs.indexOf(b.slug));

const output = `// AUTO-GENERATED by scripts/generate-brand-icons.mjs — do not edit by hand.
// Source: Simple Icons (CC0 1.0). Brand names and logos are trademarks of their
// respective owners and are used to describe tools and platforms we work with.
// This does not imply partnership, certification or endorsement.

export type BrandPath = {
  d: string;
  fillRule?: string;
  clipRule?: string;
};

export type BrandIcon = {
  slug: string;
  title: string;
  hex: string;
  paths: BrandPath[];
};

export type BrandGroup = {
  id: string;
  name: string;
  slugs: string[];
};

export const brandIcons: BrandIcon[] = ${JSON.stringify(icons, null, 2)};

export const brandGroups: BrandGroup[] = ${JSON.stringify(groups, null, 2)};

export const featuredBrandSlugs: string[] = ${JSON.stringify(featured, null, 2)};
`;

const target = resolve(__dirname, "..", "src", "content", "brand-icons.ts");
await mkdir(dirname(target), { recursive: true });
await writeFile(target, output, "utf8");
console.log(`\nWrote ${icons.length} icons to ${target}`);
