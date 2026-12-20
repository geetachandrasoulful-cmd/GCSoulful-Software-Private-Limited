export type Capability = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type ServiceDivision = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  navLabel: string;
  icon: string;
  visual: "staffing" | "software" | "ai" | "security" | "cloud" | "integration";
  tagline: string;
  summary: string;
  overview: string[];
  bullets: string[];
  capabilities: Capability[];
  roles: string[];
  technologies: string[];
  outcomes: string[];
  faqs: Faq[];
  priorityRoles?: { title: string; detail: string }[];
};

export const services: ServiceDivision[] = [
  {
    slug: "it-staffing",
    number: "01",
    title: "IT Staffing & Workforce Solutions",
    shortTitle: "IT Staffing & Workforce",
    navLabel: "IT Staffing & Workforce",
    icon: "users",
    visual: "staffing",
    tagline: "The right people, ready to build.",
    summary:
      "Contract, contract-to-hire and permanent technology talent — screened for the way your teams actually work.",
    overview: [
      "GCSoulful supplies technology professionals to organisations that need capacity without compromising on quality. We work from a written role definition, screen against a technical rubric, and present a short list of people who can do the job — not a stack of CVs.",
      "Engagements range from a single senior engineer embedded in your team to a complete offshore delivery centre operating under your governance. Every engagement has a named delivery lead who owns communication, onboarding and performance.",
    ],
    bullets: [
      "IT staff augmentation and contract staffing",
      "Permanent technology recruitment",
      "Contract-to-hire with pre-agreed conversion terms",
      "Dedicated and offshore development teams",
      "Recruitment process outsourcing (RPO)",
      "Remote, hybrid and onsite deployment",
    ],
    capabilities: [
      {
        title: "Staff Augmentation",
        description:
          "Individual engineers embedded in your existing team, working to your ceremonies, tools and definition of done.",
      },
      {
        title: "Contract Staffing",
        description:
          "Fixed-term deployment against a defined scope, with clear start and end dates and predictable commercial terms.",
      },
      {
        title: "Permanent Recruitment",
        description:
          "Full-time technology hires for your own payroll, screened technically and assessed for team fit.",
      },
      {
        title: "Contract-to-Hire",
        description:
          "Start on contract and convert to permanent once both sides have seen the work — with conversion terms agreed at the outset.",
      },
      {
        title: "Dedicated & Offshore Teams",
        description:
          "A complete cross-functional team, or a delivery centre operated from India under your brand and governance.",
      },
      {
        title: "Recruitment Process Outsourcing",
        description:
          "We run part or all of your technology hiring pipeline, including sourcing, screening, scheduling and reporting.",
      },
    ],
    roles: [
      "AI & GenAI Engineer",
      "Forward Deployed Engineer (FDE)",
      "Software Development Engineer (SDE I–III)",
      "Full-Stack Developer",
      "Backend Engineer",
      "Frontend Engineer",
      "Java Developer",
      "Python Developer",
      ".NET Developer",
      "Node.js Developer",
      "React Developer",
      "Mobile Developer (Android / iOS)",
      "Cloud & DevOps Engineer",
      "Cybersecurity Analyst",
      "Data Engineer",
      "QA Automation Engineer",
      "Enterprise Integration Specialist",
      "Solution Architect",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "Java",
      "C#",
      "React",
      "Node.js",
      "AWS",
      "Azure",
      "Kubernetes",
      "Snowflake",
      "SAP",
      "Salesforce",
    ],
    outcomes: [
      "A shortlist of technically validated profiles, typically within 24–48 hours for standard requirements.",
      "Written screening notes so you know what was tested, not just who passed.",
      "Onboarding support, replacement cover and a named delivery lead for the life of the engagement.",
    ],
    priorityRoles: [
      {
        title: "AI & GenAI Engineers",
        detail: "LLM applications, RAG, agentic systems and evaluation.",
      },
      {
        title: "FDE & SDE Engineers",
        detail: "Client-facing engineering and product development.",
      },
      {
        title: "Full-Stack & Backend Developers",
        detail: "React, Node.js, Python, Java and .NET.",
      },
      {
        title: "Cloud & DevOps Engineers",
        detail: "AWS, Azure, GCP, Kubernetes and platform engineering.",
      },
      {
        title: "Cybersecurity Professionals",
        detail: "SOC, cloud security, AppSec and GRC.",
      },
      {
        title: "Data Engineers & Analysts",
        detail: "Python, SQL, Spark, Databricks and BI.",
      },
      {
        title: "Enterprise Integration Specialists",
        detail: "SAP, Salesforce, MuleSoft and EDI.",
      },
    ],
    faqs: [
      {
        question: "How quickly can you present candidates?",
        answer:
          "For standard roles with a clear brief, a first shortlist typically arrives within 24–48 hours. Niche or senior positions — principal architects, specialist SAP modules, senior AI research roles — usually take longer because the screening bar is higher.",
      },
      {
        question: "Who employs the engineer?",
        answer:
          "For staffing engagements, GCSoulful remains the employer and you engage the engineer's time through us. For permanent recruitment, the candidate joins your payroll directly. Contract-to-hire sits between the two and the conversion terms are agreed in writing before the engagement begins.",
      },
      {
        question: "What if the fit does not work out?",
        answer:
          "Replacement cover is included in our staffing engagements. If a deployed engineer is not meeting the agreed standard, we replace them at no additional recruitment cost within an agreed window.",
      },
    ],
  },
  {
    slug: "software-engineering",
    number: "02",
    title: "Software & Digital Engineering",
    shortTitle: "Software Engineering",
    navLabel: "Software & Digital Engineering",
    icon: "code",
    visual: "software",
    tagline: "From architecture to production.",
    summary:
      "Product engineering, application modernisation and quality engineering delivered by teams that ship.",
    overview: [
      "We build and modernise software for organisations that need delivery capacity with engineering discipline. That means architecture decisions that are documented, code that is reviewed, tests that run in CI, and a handover that does not depend on one person's memory.",
      "Engagements can be a fixed-scope build, a dedicated product team, or augmentation of an existing engineering group. We work in your repository, your pipeline and your ticketing system.",
    ],
    bullets: [
      "Full-stack web and mobile application development",
      "API design, microservices and integration",
      "Legacy application modernisation",
      "Product engineering for SaaS and platforms",
      "Quality engineering and test automation",
      "Technical architecture and code review",
    ],
    capabilities: [
      {
        title: "Product Engineering",
        description:
          "End-to-end delivery of web and mobile products — discovery, architecture, build, release and iteration.",
      },
      {
        title: "Full-Stack Development",
        description:
          "React and Next.js on the front, Node.js, Python, Java or .NET behind it, with a typed contract between them.",
      },
      {
        title: "API & Microservices",
        description:
          "Well-documented REST and GraphQL services, event-driven integration and API lifecycle management.",
      },
      {
        title: "Application Modernisation",
        description:
          "Incremental migration away from legacy monoliths, framework upgrades and re-platforming without a rewrite.",
      },
      {
        title: "Quality Engineering",
        description:
          "Automated test suites, contract testing and CI gates that make releases boring again.",
      },
      {
        title: "Architecture & Review",
        description:
          "Independent architecture assessment, technical due diligence and code review for teams that need a second opinion.",
      },
    ],
    roles: [
      "Software Development Engineer (SDE I–III)",
      "Forward Deployed Engineer (FDE)",
      "Full-Stack Developer",
      "Backend Engineer",
      "Frontend Engineer",
      "Java Developer",
      "Python Developer",
      ".NET Developer",
      "Node.js Developer",
      "React Developer",
      "Mobile Developer",
      "QA Automation Engineer",
      "Software Architect",
      "Product Engineer",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Java",
      "Spring Boot",
      ".NET",
      "Go",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "Flutter",
      "React Native",
    ],
    outcomes: [
      "Documented architecture and a repository your team can own after handover.",
      "Automated tests and CI pipelines as a deliverable, not an afterthought.",
      "Release cadence agreed at the start and reported against throughout.",
    ],
    faqs: [
      {
        question: "Do you work in our repository and tools?",
        answer:
          "Yes. For most engagements we work in the client's GitHub or GitLab organisation, use the client's CI/CD and follow the client's branching and review conventions. Where a client has no established pipeline, we set one up and document it.",
      },
      {
        question: "Can you take over an existing codebase?",
        answer:
          "Yes, and we start with an assessment rather than a rewrite. We review architecture, test coverage, dependency health and deployment process, then propose an incremental plan with the risks made explicit.",
      },
      {
        question: "How do you estimate fixed-scope work?",
        answer:
          "We run a short discovery to define scope, assumptions and acceptance criteria, then estimate against that written baseline. Changes are handled through a documented change-request process rather than silent scope growth.",
      },
    ],
  },
  {
    slug: "ai-generative-ai",
    number: "03",
    title: "AI, Generative AI & Intelligent Automation",
    shortTitle: "AI & Generative AI",
    navLabel: "AI & Generative AI",
    icon: "sparkles",
    visual: "ai",
    tagline: "AI that survives contact with production.",
    summary:
      "LLM applications, agentic workflows, RAG systems and ML engineering — built with evaluation and observability from day one.",
    overview: [
      "Most AI pilots fail between the demo and the deployment. We build for the part after the demo: grounded retrieval, measurable evaluation, guardrails, cost control and monitoring that tells you when quality drifts.",
      "Our AI engineering team works across model providers and frameworks, and we are deliberately pragmatic about when a smaller model, a deterministic pipeline or a conventional algorithm is the better answer.",
    ],
    bullets: [
      "Generative AI product development",
      "Agentic AI and multi-step tool orchestration",
      "Retrieval-augmented generation (RAG)",
      "LLM application and prompt engineering",
      "Machine learning and computer vision",
      "LLMOps, evaluation and AI observability",
    ],
    capabilities: [
      {
        title: "Generative AI Products",
        description:
          "LLM-powered features and applications with prompt management, guardrails, fallbacks and cost controls.",
      },
      {
        title: "Agentic AI Systems",
        description:
          "Multi-step agents with tool use, structured outputs and human-in-the-loop checkpoints where risk demands it.",
      },
      {
        title: "RAG & Knowledge Systems",
        description:
          "Retrieval pipelines over your documents and databases, with chunking, hybrid search, reranking and citation.",
      },
      {
        title: "ML & Computer Vision",
        description:
          "Model development, training and deployment for classification, forecasting, detection and document intelligence.",
      },
      {
        title: "LLMOps & Evaluation",
        description:
          "Evaluation harnesses, regression suites, tracing, latency and token-cost dashboards, and drift monitoring.",
      },
      {
        title: "AI Strategy & Architecture",
        description:
          "Use-case prioritisation, build-versus-buy analysis, data readiness assessment and reference architecture.",
      },
    ],
    roles: [
      "AI Engineer",
      "Generative AI Engineer",
      "Agentic AI Engineer",
      "LLM Engineer",
      "RAG Engineer",
      "Machine Learning Engineer",
      "Deep Learning Engineer",
      "Computer Vision Engineer",
      "NLP Engineer",
      "AI Platform Engineer",
      "LLMOps Engineer",
      "AI Evaluation Engineer",
      "AI Solutions Architect",
      "AI Research Engineer",
    ],
    technologies: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "LangChain",
      "LlamaIndex",
      "Hugging Face",
      "PyTorch",
      "TensorFlow",
      "Pinecone",
      "Weaviate",
      "Milvus",
      "FAISS",
      "MCP",
      "vLLM",
    ],
    outcomes: [
      "A production AI feature with defined quality metrics and a regression suite.",
      "Token-cost and latency visibility before the first invoice surprises anyone.",
      "Documented evaluation results so quality claims are evidence-based.",
    ],
    faqs: [
      {
        question: "Can you work with our existing model provider?",
        answer:
          "Yes. We build provider-agnostic where practical and work with OpenAI, Anthropic, Google, open-weight models on your infrastructure, or a mix. Model choice is a design decision we document, not a default.",
      },
      {
        question: "How do you stop hallucinations?",
        answer:
          "There is no single switch. We combine grounded retrieval with citations, constrained output formats, refusal paths, evaluation datasets and human review for high-risk actions. We also tell clients clearly where residual risk remains.",
      },
      {
        question: "Do you handle data privacy for AI workloads?",
        answer:
          "We design for data minimisation, tenant isolation, redaction and audit logging, and we can deploy against private endpoints or self-hosted models where client data cannot leave the environment.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    number: "04",
    title: "Cybersecurity & Information Security",
    shortTitle: "Cybersecurity",
    navLabel: "Cybersecurity",
    icon: "shield",
    visual: "security",
    tagline: "Security that holds under audit.",
    summary:
      "Security engineering, operations, offensive testing and governance — delivered by practitioners, not slide decks.",
    overview: [
      "Security work is only useful if it changes the risk position. We focus on the controls that matter for your estate: identity, cloud configuration, application weaknesses and the ability to detect and respond.",
      "Our security practitioners work alongside delivery teams so that security is built into pipelines rather than bolted on before an audit.",
    ],
    bullets: [
      "Security operations centre (SOC) support",
      "Cloud and application security",
      "Penetration testing and vulnerability assessment",
      "Identity and access management",
      "DevSecOps and secure SDLC",
      "Governance, risk and compliance (GRC)",
    ],
    capabilities: [
      {
        title: "Security Operations",
        description:
          "SOC analysts and engineers for monitoring, triage, threat hunting and incident response across your SIEM and EDR stack.",
      },
      {
        title: "Cloud Security",
        description:
          "Configuration review, CSPM, workload protection and secure landing-zone design across AWS, Azure and GCP.",
      },
      {
        title: "Application Security",
        description:
          "Threat modelling, secure code review, SAST/DAST integration and remediation guidance for engineering teams.",
      },
      {
        title: "Offensive Security",
        description:
          "Scoped penetration testing, vulnerability assessment and retesting, with findings written for engineers to act on.",
      },
      {
        title: "Identity & Access",
        description:
          "IAM design, SSO, MFA, privileged access management and joiner-mover-leaver automation.",
      },
      {
        title: "GRC & Compliance",
        description:
          "Control mapping for ISO 27001, SOC 2, PCI DSS and DPDP readiness, with evidence collection built in.",
      },
    ],
    roles: [
      "Cybersecurity Engineer",
      "SOC Analyst (L1 / L2 / L3)",
      "Security Operations Engineer",
      "Penetration Tester",
      "Application Security Engineer",
      "Cloud Security Engineer",
      "DevSecOps Engineer",
      "Security Architect",
      "IAM Engineer",
      "GRC Analyst",
      "Incident Response Engineer",
      "Threat Intelligence Analyst",
    ],
    technologies: [
      "Microsoft Sentinel",
      "Splunk",
      "CrowdStrike",
      "Palo Alto",
      "Fortinet",
      "AWS Security",
      "Azure Security",
      "Wiz",
      "Burp Suite",
      "OWASP ZAP",
      "Okta",
      "HashiCorp Vault",
    ],
    outcomes: [
      "A prioritised findings register with owners, not a 90-page PDF.",
      "Detection coverage mapped to the threats your business actually faces.",
      "Evidence and control documentation that stands up to audit scrutiny.",
    ],
    faqs: [
      {
        question: "Do you provide 24×7 SOC coverage?",
        answer:
          "We can staff follow-the-sun coverage through a combination of our teams and agreed shift patterns. Scope, escalation paths and SLAs are defined in the engagement before go-live.",
      },
      {
        question: "Will penetration testing disrupt production?",
        answer:
          "Testing is scoped and scheduled with you. Unless you specifically commission a production test, we work against staging or a bounded production window with agreed guardrails and rollback plans.",
      },
      {
        question: "Can you help us prepare for an ISO 27001 audit?",
        answer:
          "Yes. We typically start with a gap assessment against the relevant control set, then support policy development, control implementation and evidence collection. Certification is issued by an accredited body, not by us.",
      },
    ],
  },
  {
    slug: "cloud-data-devops",
    number: "05",
    title: "Cloud, Data & DevOps",
    shortTitle: "Cloud, Data & DevOps",
    navLabel: "Cloud, Data & DevOps",
    icon: "cloud",
    visual: "cloud",
    tagline: "Infrastructure that gets out of the way.",
    summary:
      "Cloud migration, platform engineering, data pipelines and observability — designed for reliability and cost control.",
    overview: [
      "Cloud value comes from operating discipline, not from moving workloads. We design landing zones, automate provisioning, build pipelines and instrument systems so that teams can deploy safely and see what is happening.",
      "On the data side, we build pipelines and models that produce trusted, documented datasets — and dashboards that answer questions people actually ask.",
    ],
    bullets: [
      "Cloud migration and landing-zone design",
      "Platform engineering and internal developer platforms",
      "CI/CD, IaC and Kubernetes",
      "Data engineering and analytics",
      "Observability, SRE and cost optimisation",
      "Database administration and reliability",
    ],
    capabilities: [
      {
        title: "Cloud Migration",
        description:
          "Assessment, wave planning and migration across AWS, Azure and GCP, with rollback and cutover plans.",
      },
      {
        title: "Platform Engineering",
        description:
          "Golden paths, reusable templates and internal developer platforms that reduce the cost of shipping.",
      },
      {
        title: "DevOps & CI/CD",
        description:
          "Pipeline design, infrastructure as code, environment strategy and release automation.",
      },
      {
        title: "Kubernetes & Containers",
        description:
          "Cluster design, workload hardening, autoscaling and progressive delivery.",
      },
      {
        title: "Data Engineering",
        description:
          "Batch and streaming pipelines, lakehouse architecture, modelling and data quality checks.",
      },
      {
        title: "Analytics & SRE",
        description:
          "BI and reporting layers alongside SLOs, alerting, incident process and cloud cost optimisation.",
      },
    ],
    roles: [
      "Cloud Engineer",
      "Cloud Architect",
      "DevOps Engineer",
      "Platform Engineer",
      "Site Reliability Engineer",
      "Kubernetes Engineer",
      "AWS Engineer",
      "Azure Engineer",
      "GCP Engineer",
      "Infrastructure Engineer",
      "Network Engineer",
      "Database Administrator",
      "Data Engineer",
      "Data Scientist",
      "Analytics Engineer",
      "BI Developer",
      "MLOps Engineer",
    ],
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Kubernetes",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "Jenkins",
      "Argo CD",
      "Apache Spark",
      "Kafka",
      "Snowflake",
      "Databricks",
      "dbt",
      "Airflow",
      "Power BI",
    ],
    outcomes: [
      "Reproducible infrastructure defined in code and reviewed like application code.",
      "Documented runbooks, SLOs and alerting that shorten incident recovery.",
      "A cloud cost baseline with the largest avoidable spend identified.",
    ],
    faqs: [
      {
        question: "Which cloud provider do you recommend?",
        answer:
          "It depends on your existing estate, workload profile and team skills. We are certified across AWS, Azure and GCP and will recommend based on fit rather than a partnership incentive — and we will say so if staying put is the better decision.",
      },
      {
        question: "Can you reduce our cloud bill?",
        answer:
          "Usually yes. We start with a cost and utilisation review, identify the largest drivers — idle capacity, over-provisioning, storage lifecycle, data egress — and implement changes with measured savings.",
      },
      {
        question: "Do you build data platforms from scratch?",
        answer:
          "Yes, and we also fix existing ones. We assess ingestion, modelling, quality and access patterns, then implement incrementally so reporting does not stop while the platform changes.",
      },
    ],
  },
  {
    slug: "enterprise-integration",
    number: "06",
    title: "Enterprise Consulting & System Integration",
    shortTitle: "Enterprise Integration",
    navLabel: "Enterprise Integration",
    icon: "workflow",
    visual: "integration",
    tagline: "Make your enterprise systems talk.",
    summary:
      "ERP, CRM, API and EDI integration that removes manual work between the systems your business already runs on.",
    overview: [
      "Enterprise systems rarely fail on their own. They fail at the seams — between ERP and CRM, between the warehouse and the finance system, between a partner's EDI feed and the order desk.",
      "We design and build those seams: integration architecture, middleware, API management, EDI pipelines and the process automation that sits on top. We also provide the functional consultants who understand the modules, not just the connectors.",
    ],
    bullets: [
      "Enterprise application integration (EAI)",
      "SAP, Oracle and Workday consulting",
      "Salesforce and ServiceNow implementation",
      "API management and middleware",
      "EDI and B2B integration",
      "Business process automation and PMO",
    ],
    capabilities: [
      {
        title: "Enterprise Application Integration",
        description:
          "Event-driven and batch integration between ERP, CRM, finance, HR and operational systems.",
      },
      {
        title: "ERP Consulting",
        description:
          "SAP and Oracle functional and technical consulting, S/4HANA readiness and module-level delivery.",
      },
      {
        title: "CRM & Service Platforms",
        description:
          "Salesforce and ServiceNow configuration, customisation and integration with the back office.",
      },
      {
        title: "API & Middleware",
        description:
          "API gateway design, MuleSoft and IBM integration, lifecycle governance and developer portals.",
      },
      {
        title: "EDI & B2B",
        description:
          "X12 and EDIFACT mapping, partner onboarding, AS2/SFTP transport and transaction monitoring.",
      },
      {
        title: "Automation & PMO",
        description:
          "Workflow automation, RPA where it fits, and programme governance for multi-system change.",
      },
    ],
    roles: [
      "SAP ABAP Developer",
      "SAP FICO Consultant",
      "SAP S/4HANA Consultant",
      "Oracle ERP Consultant",
      "Salesforce Developer",
      "Salesforce Administrator",
      "ServiceNow Developer",
      "MuleSoft Developer",
      "IBM App Connect Developer",
      "IBM API Connect Developer",
      "EDI Developer",
      "API Integration Engineer",
      "Enterprise Integration Architect",
      "Workday Consultant",
    ],
    technologies: [
      "SAP",
      "Oracle ERP",
      "Salesforce",
      "ServiceNow",
      "MuleSoft",
      "Dell Boomi",
      "IBM App Connect",
      "IBM API Connect",
      "Workday",
      "EDI / X12",
      "Kafka",
      "REST / SOAP",
    ],
    outcomes: [
      "Fewer manual hand-offs between systems and fewer reconciliation errors.",
      "Documented interface contracts and monitoring for every integration.",
      "Onboarding for new trading partners without a bespoke project each time.",
    ],
    faqs: [
      {
        question: "Are you an official SAP or Salesforce partner?",
        answer:
          "We will not claim partner status we do not hold. Our team delivers implementation and integration work using platform skills, and where a project requires formal partner involvement we will say so and agree the route with you before contracting.",
      },
      {
        question: "Can you integrate systems we already run?",
        answer:
          "Yes. Most integration work is connecting existing investments rather than replacing them. We assess the current interfaces, identify the failure points and propose the least disruptive path.",
      },
      {
        question: "Do you support EDI trading partner onboarding?",
        answer:
          "Yes. We handle mapping, transport setup, test transactions and production cutover, and we monitor transaction success after go-live.",
      },
    ],
  },
];

export const servicesBySlug = Object.fromEntries(
  services.map((service) => [service.slug, service]),
) as Record<string, ServiceDivision>;

export const getService = (slug: string) => servicesBySlug[slug];
