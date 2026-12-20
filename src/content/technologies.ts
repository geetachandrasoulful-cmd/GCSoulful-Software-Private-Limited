export type TechDomain = {
  id: string;
  name: string;
  description: string;
  icon: string;
  items: string[];
};

export const techDomains: TechDomain[] = [
  {
    id: "ai",
    name: "AI & Generative AI",
    description:
      "Model providers, orchestration frameworks, vector stores and the tooling that keeps AI systems observable.",
    icon: "sparkles",
    items: [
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
  },
  {
    id: "languages",
    name: "Languages",
    description:
      "The core languages our engineers write in day to day, chosen for the problem rather than the trend.",
    icon: "code",
    items: ["TypeScript", "Python", "Java", "C#", "JavaScript", "Go", "SQL", "Bash"],
  },
  {
    id: "frontend",
    name: "Frontend",
    description:
      "Accessible, fast interfaces built with component systems that teams can maintain after handover.",
    icon: "layout",
    items: ["React", "Next.js", "Angular", "Vue", "TypeScript", "Tailwind CSS", "React Native", "Flutter"],
  },
  {
    id: "backend",
    name: "Backend",
    description:
      "Services, APIs and event-driven systems designed for predictable behaviour under load.",
    icon: "server",
    items: ["Node.js", "FastAPI", "Django", "Spring Boot", ".NET", "Go", "GraphQL", "gRPC", "Kafka"],
  },
  {
    id: "cloud",
    name: "Cloud",
    description:
      "Multi-cloud architecture and migration across the three major providers, with cost and reliability in view.",
    icon: "cloud",
    items: ["AWS", "Microsoft Azure", "Google Cloud", "Cloudflare", "Vercel", "AWS Lambda", "Azure Functions"],
  },
  {
    id: "devops",
    name: "DevOps & Platform",
    description:
      "Automation, infrastructure as code and delivery pipelines that make releases routine.",
    icon: "settings",
    items: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Jenkins", "Argo CD", "Helm", "Prometheus", "Grafana"],
  },
  {
    id: "data",
    name: "Data & Analytics",
    description:
      "Pipelines, warehouses, lakehouses and the BI layer that turns them into decisions.",
    icon: "database",
    items: ["Apache Spark", "Kafka", "Snowflake", "Databricks", "dbt", "Airflow", "PostgreSQL", "Power BI", "Tableau"],
  },
  {
    id: "security",
    name: "Cybersecurity",
    description:
      "Detection, identity and application security tooling used across our security engagements.",
    icon: "shield",
    items: ["Microsoft Sentinel", "Splunk", "CrowdStrike", "Palo Alto", "Fortinet", "Wiz", "Burp Suite", "OWASP ZAP", "Okta", "HashiCorp Vault"],
  },
  {
    id: "enterprise",
    name: "Enterprise Platforms",
    description:
      "The platforms our integration and functional consultants work in every week.",
    icon: "workflow",
    items: ["SAP", "Oracle ERP", "Salesforce", "ServiceNow", "MuleSoft", "Dell Boomi", "IBM App Connect", "IBM API Connect", "Workday", "EDI / X12"],
  },
];

export type RoleFamily = {
  name: string;
  icon: string;
  roles: string[];
};

export const roleFamilies: RoleFamily[] = [
  {
    name: "AI & Generative AI",
    icon: "sparkles",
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
    ],
  },
  {
    name: "Software Engineering",
    icon: "code",
    roles: [
      "SDE I / II / Senior",
      "Forward Deployed Engineer",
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
  },
  {
    name: "Cybersecurity",
    icon: "shield",
    roles: [
      "Cybersecurity Engineer",
      "SOC Analyst L1 / L2 / L3",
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
  },
  {
    name: "Cloud & DevOps",
    icon: "cloud",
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
    ],
  },
  {
    name: "Data Engineering",
    icon: "database",
    roles: [
      "Data Engineer",
      "Big Data Engineer",
      "Data Scientist",
      "Data Analyst",
      "BI Developer",
      "Analytics Engineer",
      "ETL Developer",
      "Snowflake Developer",
      "Databricks Engineer",
      "Data Architect",
      "MLOps Engineer",
      "Database Developer",
    ],
  },
  {
    name: "Enterprise Integration",
    icon: "workflow",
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
  },
  {
    name: "Business & Delivery",
    icon: "briefcase",
    roles: [
      "Business Analyst",
      "Technical Business Analyst",
      "Product Manager",
      "Technical Project Manager",
      "Scrum Master",
      "Solution Architect",
      "Technical Writer",
      "UI / UX Designer",
      "Manual QA Engineer",
      "Automation Test Engineer",
      "Embedded Systems Engineer",
      "IoT Engineer",
      "ERP Functional Consultant",
    ],
  },
];
