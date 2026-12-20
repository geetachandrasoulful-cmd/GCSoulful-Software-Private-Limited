export type Job = {
  slug: string;
  title: string;
  department: string;
  experience: string;
  experienceLevel: "Entry" | "Associate" | "Mid" | "Senior" | "Lead";
  location: string;
  mode: "Hybrid" | "Remote" | "On-site";
  type: "Full-time" | "Contract" | "Contract-to-hire";
  posted: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  skills: string[];
};

export const departments = [
  "AI & Machine Learning",
  "Software Engineering",
  "Cybersecurity",
  "Cloud & DevOps",
  "Data Engineering",
  "Enterprise Integration",
  "Business & Delivery",
] as const;

export const experienceLevels = ["Entry", "Associate", "Mid", "Senior", "Lead"] as const;

export const jobs: Job[] = [
  {
    slug: "senior-generative-ai-engineer",
    title: "Senior Generative AI Engineer",
    department: "AI & Machine Learning",
    experience: "4–7 years",
    experienceLevel: "Senior",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    posted: "2026-11-28",
    summary:
      "Design and ship LLM-powered product features with grounded retrieval, evaluation and production observability.",
    responsibilities: [
      "Design and build generative AI features from prototype through production.",
      "Implement retrieval pipelines with hybrid search, reranking and citation.",
      "Build evaluation harnesses and regression suites for model quality.",
      "Work with product and client teams to translate use cases into testable requirements.",
      "Monitor latency, token cost and quality drift after release.",
    ],
    requirements: [
      "Strong Python and working TypeScript.",
      "Hands-on experience with at least one major LLM provider and an orchestration framework.",
      "Practical knowledge of embeddings, vector databases and retrieval evaluation.",
      "Experience deploying services to a cloud environment.",
      "Clear written communication for design and review documents.",
    ],
    niceToHave: [
      "Experience with agent frameworks and tool calling.",
      "Familiarity with MCP or similar tool-protocol integrations.",
      "Fine-tuning or model distillation experience.",
    ],
    skills: ["Python", "RAG", "LangChain", "Vector databases", "AWS", "Evaluation"],
  },
  {
    slug: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    department: "Software Engineering",
    experience: "3–6 years",
    experienceLevel: "Mid",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    posted: "2026-11-24",
    summary:
      "Work directly with client teams to integrate our technology into their real environments and workflows.",
    responsibilities: [
      "Embed with client engineering and operations teams during delivery.",
      "Translate operational problems into working technical solutions.",
      "Build integrations, data flows and application features in client environments.",
      "Own technical onboarding and handover documentation.",
      "Feed field learnings back into the core engineering team.",
    ],
    requirements: [
      "Strong full-stack engineering skills in TypeScript or Python.",
      "Experience working directly with external customers or stakeholders.",
      "Comfort with ambiguity and incomplete requirements.",
      "Ability to debug across application, data and infrastructure layers.",
      "Excellent written and verbal communication.",
    ],
    niceToHave: [
      "Prior consulting or solutions engineering experience.",
      "Experience in regulated or enterprise environments.",
      "Cloud certification.",
    ],
    skills: ["TypeScript", "Python", "APIs", "Client delivery", "Cloud"],
  },
  {
    slug: "full-stack-developer-react-node",
    title: "Full-Stack Developer (React / Node.js)",
    department: "Software Engineering",
    experience: "2–5 years",
    experienceLevel: "Mid",
    location: "Remote — India",
    mode: "Remote",
    type: "Full-time",
    posted: "2026-11-20",
    summary:
      "Build product features across a modern React and Node.js stack, with tests and review as part of the job.",
    responsibilities: [
      "Develop front-end features in React and Next.js.",
      "Build and maintain Node.js APIs and data models.",
      "Write unit and integration tests for the features you ship.",
      "Participate in code review and architecture discussions.",
      "Work with design to turn specifications into accessible interfaces.",
    ],
    requirements: [
      "Strong React and TypeScript.",
      "Solid Node.js and REST API experience.",
      "Understanding of relational data modelling.",
      "Experience with Git-based collaboration and CI.",
      "Attention to accessibility and performance.",
    ],
    niceToHave: ["Next.js App Router experience.", "PostgreSQL and Prisma.", "Testing with Playwright."],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    slug: "cloud-devops-engineer-aws",
    title: "Cloud & DevOps Engineer (AWS)",
    department: "Cloud & DevOps",
    experience: "3–6 years",
    experienceLevel: "Mid",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    posted: "2026-11-18",
    summary:
      "Build and operate the infrastructure and delivery pipelines behind client platforms.",
    responsibilities: [
      "Design and maintain infrastructure as code with Terraform.",
      "Build and improve CI/CD pipelines and release automation.",
      "Operate Kubernetes workloads and support production incidents.",
      "Implement monitoring, alerting and cost controls.",
      "Document runbooks and platform standards.",
    ],
    requirements: [
      "Hands-on AWS experience across compute, networking and IAM.",
      "Strong Terraform and container experience.",
      "Practical Kubernetes operations knowledge.",
      "Scripting in Python, Bash or Go.",
      "Comfort with on-call and incident response.",
    ],
    niceToHave: ["AWS certification.", "Argo CD and GitOps.", "Observability stack ownership."],
    skills: ["AWS", "Terraform", "Kubernetes", "CI/CD", "Linux"],
  },
  {
    slug: "soc-analyst-l2",
    title: "Cybersecurity Analyst (SOC L2)",
    department: "Cybersecurity",
    experience: "2–4 years",
    experienceLevel: "Associate",
    location: "Bengaluru",
    mode: "On-site",
    type: "Full-time",
    posted: "2026-11-15",
    summary:
      "Investigate and escalate security events across a multi-tenant SOC, with real ownership of detection quality.",
    responsibilities: [
      "Triage and investigate alerts from SIEM and EDR platforms.",
      "Perform deeper analysis on escalated incidents.",
      "Tune detections to reduce noise and improve coverage.",
      "Document investigations and hand off cleanly to L3 and clients.",
      "Support incident response during active events.",
    ],
    requirements: [
      "Experience with a major SIEM (Sentinel, Splunk or QRadar).",
      "Understanding of network, endpoint and identity attack techniques.",
      "Familiarity with MITRE ATT&CK.",
      "Clear written incident documentation.",
      "Willingness to work in a shift pattern.",
    ],
    niceToHave: ["SC-200 or equivalent certification.", "Threat hunting experience.", "Scripting for automation."],
    skills: ["SIEM", "EDR", "Incident response", "MITRE ATT&CK"],
  },
  {
    slug: "data-engineer-databricks",
    title: "Data Engineer (Databricks)",
    department: "Data Engineering",
    experience: "3–6 years",
    experienceLevel: "Mid",
    location: "Remote — India",
    mode: "Remote",
    type: "Full-time",
    posted: "2026-11-12",
    summary:
      "Build reliable lakehouse pipelines and modelled datasets that analytics and data science teams can trust.",
    responsibilities: [
      "Build batch and streaming pipelines on Databricks and Spark.",
      "Model curated datasets for analytics and reporting.",
      "Implement data quality checks and pipeline observability.",
      "Work with analysts to define and refine data requirements.",
      "Optimise storage and compute cost.",
    ],
    requirements: [
      "Strong SQL and Python.",
      "Production experience with Spark and a lakehouse platform.",
      "Understanding of data modelling and partitioning.",
      "Experience with orchestration tools such as Airflow.",
      "Ability to document lineage and assumptions.",
    ],
    niceToHave: ["dbt experience.", "Delta Lake optimisation.", "Streaming with Kafka."],
    skills: ["Python", "SQL", "Spark", "Databricks", "Airflow"],
  },
  {
    slug: "sap-integration-consultant",
    title: "SAP Integration Consultant",
    department: "Enterprise Integration",
    experience: "5–8 years",
    experienceLevel: "Senior",
    location: "Mumbai",
    mode: "Hybrid",
    type: "Contract-to-hire",
    posted: "2026-11-08",
    summary:
      "Deliver SAP integration work across a multi-system landscape, from mapping through to production cutover.",
    responsibilities: [
      "Design and deliver interfaces between SAP and surrounding systems.",
      "Own mapping specifications and interface documentation.",
      "Coordinate testing across functional and technical teams.",
      "Support cutover, hypercare and issue resolution.",
      "Work with client architects on integration standards.",
    ],
    requirements: [
      "Hands-on SAP integration experience across at least two modules.",
      "Experience with IDoc, RFC, OData or a middleware platform.",
      "Strong understanding of business processes in finance or supply chain.",
      "Experience working with offshore delivery teams.",
      "Clear client-facing communication.",
    ],
    niceToHave: ["S/4HANA migration exposure.", "MuleSoft or Boomi experience.", "SAP certification."],
    skills: ["SAP", "IDoc", "OData", "Integration", "S/4HANA"],
  },
  {
    slug: "qa-automation-engineer",
    title: "QA Automation Engineer",
    department: "Business & Delivery",
    experience: "2–4 years",
    experienceLevel: "Associate",
    location: "Bengaluru",
    mode: "Hybrid",
    type: "Full-time",
    posted: "2026-11-04",
    summary:
      "Own automated test coverage for web applications and integrate it into the release pipeline.",
    responsibilities: [
      "Write and maintain end-to-end tests with Playwright or Cypress.",
      "Build API test suites alongside application teams.",
      "Integrate tests into CI and report on reliability.",
      "Review requirements for testability.",
      "Investigate and triage failures with engineering.",
    ],
    requirements: [
      "Strong experience with a modern browser automation framework.",
      "Understanding of API testing and test data management.",
      "Ability to read application code to diagnose failures.",
      "Experience with CI tools.",
      "Methodical, detail-oriented approach.",
    ],
    niceToHave: ["Performance testing experience.", "Contract testing with Pact.", "Accessibility testing."],
    skills: ["Playwright", "API testing", "CI/CD", "TypeScript"],
  },
];

export const jobsBySlug = Object.fromEntries(jobs.map((job) => [job.slug, job])) as Record<string, Job>;

export const getJob = (slug: string) => jobsBySlug[slug];
