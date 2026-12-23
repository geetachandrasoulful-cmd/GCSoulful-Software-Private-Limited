export const site = {
  name: "GCSoulful",
  // Exact MCA-registered name (Certificate of Incorporation / PAN):
  // GEETACHANDRASOULFUL SOFTWARE PRIVATE LIMITED. "GCSoulful" above is the
  // short trading brand used in the logo and headlines.
  legalName: "GeetaChandraSoulful Software Private Limited",
  tagline: "Excellence with Passion",
  motto: "Employment and company growth",
  shortDescription:
    "Enterprise integration, IT consulting, software development and AI solutions — with the people and training to sustain them.",
  description:
    "GeetaChandraSoulful Software Private Limited (GCSoulful) is an Indian IT services and technology consulting company. Our primary focus is enterprise integration and middleware solutions — IBM technologies, MuleSoft, API integration and system connectivity — alongside IT consulting, custom software and web development, AI & machine learning, cybersecurity, workforce solutions and practical technology training.",
  url: "https://www.gcsoulful.com",
  // Company inbox at the purchased domain (mail also delivered to the
  // geetachandrasoulful@gmail.com backup via ENQUIRY_TO_EMAIL — see
  // .env.example). Careers still uses the Gmail inbox until a careers@
  // mailbox is created.
  email: "office@gcsoulful.com",
  careersEmail: "geetachandrasoulful@gmail.com",
  phone: "+91 91105 93837",
  phoneHref: "+919110593837",
  whatsapp: "https://wa.me/919110593837",
  address: {
    line1: "Villa No. 25, SSP AR Villa, AB Gardenia Sadahalli",
    line2: "Sadahalli, Devanhalli",
    city: "Bangalore Rural",
    state: "Karnataka",
    postalCode: "562110",
    country: "India",
  },
  // MCA registration details. GSTIN is intentionally empty until issued —
  // the footer omits the GSTIN line while this is blank; do not placeholder it.
  cin: "U62011KA2026PTC233378",
  gstin: "",
  srn: "AC8308295",
  incorporatedOn: "7 December 2026",
  founded: "2026",
  industry: "IT Services and IT Consulting",
  locations: ["Bengaluru", "Remote · Global"],
  socials: {
    linkedin: "https://www.linkedin.com/company/gcsoulful-software-private-limited",
    github: "",
    x: "",
  },
  responseTime: "Within one business day",
} as const;

export type NavChild = {
  label: string;
  href: string;
  description: string;
  icon?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "IT Staffing & Workforce",
        href: "/services/it-staffing",
        description: "Screened engineers, contract and permanent.",
        icon: "users",
      },
      {
        label: "Software & Digital Engineering",
        href: "/services/software-engineering",
        description: "Product engineering and modernisation.",
        icon: "code",
      },
      {
        label: "AI & Generative AI",
        href: "/services/ai-generative-ai",
        description: "LLM apps, agents, RAG and MLOps.",
        icon: "sparkles",
      },
      {
        label: "Cybersecurity",
        href: "/services/cybersecurity",
        description: "SOC, AppSec, cloud security and GRC.",
        icon: "shield",
      },
      {
        label: "Cloud, Data & DevOps",
        href: "/services/cloud-data-devops",
        description: "Migration, platform and data engineering.",
        icon: "cloud",
      },
      {
        label: "Enterprise Integration",
        href: "/services/enterprise-integration",
        description: "ERP, CRM, API and EDI integration.",
        icon: "workflow",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "Banking & Financial Services",
        href: "/industries/bfsi",
        description: "Payments, risk, fraud and compliance.",
        icon: "landmark",
      },
      {
        label: "Healthcare & Life Sciences",
        href: "/industries/healthcare",
        description: "HealthTech platforms and clinical data.",
        icon: "heart",
      },
      {
        label: "Retail & E-commerce",
        href: "/industries/retail-ecommerce",
        description: "Commerce, inventory and CRM.",
        icon: "shopping",
      },
      {
        label: "Manufacturing & Industrial",
        href: "/industries/manufacturing",
        description: "Industrial IoT, ERP and automation.",
        icon: "factory",
      },
      {
        label: "Telecommunications",
        href: "/industries/telecommunications",
        description: "Network, cloud and data platforms.",
        icon: "radio",
      },
      {
        label: "IT & Software",
        href: "/industries/it-software",
        description: "SaaS, product engineering and teams.",
        icon: "layers",
      },
      {
        label: "Logistics & Supply Chain",
        href: "/industries/logistics-supply-chain",
        description: "EDI, tracking and supply-chain analytics.",
        icon: "truck",
      },
      {
        label: "Energy & Utilities",
        href: "/industries/energy-utilities",
        description: "Smart grids, data and OT security.",
        icon: "zap",
      },
    ],
  },
  { label: "Technology", href: "/technology" },
  { label: "Workforce", href: "/workforce-solutions" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
];

export const footerNav = {
  services: [
    { label: "IT Staffing & Workforce", href: "/services/it-staffing" },
    { label: "Software & Digital Engineering", href: "/services/software-engineering" },
    { label: "AI & Generative AI", href: "/services/ai-generative-ai" },
    { label: "Cybersecurity", href: "/services/cybersecurity" },
    { label: "Cloud, Data & DevOps", href: "/services/cloud-data-devops" },
    { label: "Enterprise Integration", href: "/services/enterprise-integration" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Technology", href: "/technology" },
    { label: "Workforce Solutions", href: "/workforce-solutions" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  industries: [
    { label: "BFSI", href: "/industries/bfsi" },
    { label: "Healthcare", href: "/industries/healthcare" },
    { label: "Retail & E-commerce", href: "/industries/retail-ecommerce" },
    { label: "Manufacturing", href: "/industries/manufacturing" },
    { label: "Telecommunications", href: "/industries/telecommunications" },
    { label: "Logistics", href: "/industries/logistics-supply-chain" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Recruitment Privacy", href: "/recruitment-privacy" },
  ],
};

export const stats = [
  { value: "6", label: "Service divisions", detail: "From staffing to AI delivery" },
  { value: "8", label: "Industries served", detail: "Sector-aware technology teams" },
  { value: "24–48h", label: "First shortlist", detail: "For standard requirements" },
  { value: "100%", label: "Profiles screened", detail: "Before they reach your inbox" },
];

export const values = [
  {
    title: "Integrity",
    description:
      "Transparent scoping, honest capability statements and commercial terms you can read without a lawyer in the room.",
  },
  {
    title: "Innovation",
    description:
      "We adopt emerging technology early — but only where it earns its place in a working system.",
  },
  {
    title: "Excellence",
    description:
      "Screening, code review and delivery standards that hold up when a client audits them.",
  },
  {
    title: "Collaboration",
    description:
      "Our engineers work inside your teams, your ceremonies and your definition of done.",
  },
  {
    title: "Accountability",
    description:
      "One named point of contact. Clear commitments. No hand-offs into a support queue.",
  },
  {
    title: "Purpose",
    description:
      "Every engagement should leave the client's technology estate stronger than we found it.",
  },
];

export const differentiators = [
  {
    title: "Screened, not scraped",
    description:
      "Every profile goes through role-specific technical evaluation before it reaches you. No CV dumps, no keyword matching.",
    icon: "search",
  },
  {
    title: "People and delivery",
    description:
      "Hire one engineer, a full team, or ask us to own an outcome. The same organisation supports all three.",
    icon: "layers",
  },
  {
    title: "Built for modern stacks",
    description:
      "AI engineering, platform engineering and cloud-native delivery sit alongside conventional enterprise skills.",
    icon: "cpu",
  },
  {
    title: "Flexible engagement models",
    description:
      "Contract, contract-to-hire, permanent, dedicated team, offshore centre or fixed-scope project — defined up front.",
    icon: "workflow",
  },
  {
    title: "India-based, globally available",
    description:
      "Delivery from India with overlap hours for US, UK and Gulf time zones, and onsite options where they matter.",
    icon: "globe",
  },
  {
    title: "One accountable contact",
    description:
      "A named delivery lead coordinates screening, onboarding, reporting and escalations for the life of the engagement.",
    icon: "badge",
  },
];

export const process = [
  {
    step: "01",
    title: "Understand",
    description:
      "A structured discovery call covering the role, the stack, the team context, the timeline and the constraints.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "We agree the engagement model, success criteria, screening approach and commercial shape before work starts.",
  },
  {
    step: "03",
    title: "Evaluate",
    description:
      "Candidates or solution scope are assessed against a written technical rubric — not a keyword list.",
  },
  {
    step: "04",
    title: "Approve",
    description:
      "You interview and select. For projects, you approve architecture, milestones and acceptance criteria.",
  },
  {
    step: "05",
    title: "Deploy",
    description:
      "Structured onboarding, tooling access, documentation and a named delivery lead from day one.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Regular reporting, performance check-ins and replacement cover if a fit is not working out.",
  },
];

export type EngagementModel = {
  title: string;
  description: string;
  duration: string;
  bestFor: string;
  icon: string;
};

export const engagementModels: EngagementModel[] = [
  {
    title: "Staff Augmentation",
    description:
      "Individual professionals embedded in your existing team, working to your process and your priorities.",
    duration: "Monthly rolling",
    bestFor: "Filling a specific gap quickly",
    icon: "user-plus",
  },
  {
    title: "Contract Staffing",
    description:
      "Professionals deployed for a fixed contractual period with defined scope and end date.",
    duration: "3–12 months",
    bestFor: "Time-boxed delivery pressure",
    icon: "calendar",
  },
  {
    title: "Permanent Recruitment",
    description:
      "We identify, screen and present full-time technology hires for your own payroll.",
    duration: "4–8 weeks",
    bestFor: "Building a core team",
    icon: "badge",
  },
  {
    title: "Contract-to-Hire",
    description:
      "Start on contract, convert to permanent under pre-agreed terms once both sides are certain.",
    duration: "3–6 months",
    bestFor: "Low-risk senior hires",
    icon: "repeat",
  },
  {
    title: "Dedicated Teams",
    description:
      "A complete cross-functional team with a lead, working exclusively on your product roadmap.",
    duration: "6–24 months",
    bestFor: "Sustained product delivery",
    icon: "users",
  },
  {
    title: "Offshore Development Centre",
    description:
      "A dedicated delivery capability operated from India under your brand and governance.",
    duration: "12+ months",
    bestFor: "Scaling engineering capacity",
    icon: "building",
  },
  {
    title: "Managed Services",
    description:
      "We take responsibility for an agreed technology service, against defined SLAs.",
    duration: "Annual",
    bestFor: "Run-and-maintain operations",
    icon: "settings",
  },
  {
    title: "Project-Based Delivery",
    description:
      "A defined scope, fixed milestones and acceptance criteria, delivered end to end.",
    duration: "8–24 weeks",
    bestFor: "Discrete builds and migrations",
    icon: "target",
  },
  {
    title: "Consulting Engagement",
    description:
      "Specialist advisory, architecture review and technology strategy, without a build commitment.",
    duration: "2–12 weeks",
    bestFor: "Direction before investment",
    icon: "compass",
  },
];

export const sectors = [
  "Banking & Financial Services",
  "Healthcare & Life Sciences",
  "Retail & E-commerce",
  "Manufacturing & Industrial",
  "Telecommunications",
  "IT & Software",
  "Logistics & Supply Chain",
  "Energy & Utilities",
];
