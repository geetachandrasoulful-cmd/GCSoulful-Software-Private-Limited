import type { Capability } from "./services";

export type Industry = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: string;
  visual: string;
  tagline: string;
  summary: string;
  overview: string[];
  challenges: Capability[];
  solutions: Capability[];
  roles: string[];
  platforms: string[];
  useCases: Capability[];
};

export const industries: Industry[] = [
  {
    slug: "bfsi",
    number: "01",
    title: "Banking & Financial Services",
    shortTitle: "Banking & Financial Services",
    icon: "landmark",
    visual: "integration",
    tagline: "Systems that carry money must not fail quietly.",
    summary:
      "Payments, risk, fraud and regulatory reporting — engineered for auditability and uptime.",
    overview: [
      "Financial services technology carries a different burden: every transaction is evidenced, every change is regulated, and downtime has a price. We staff and deliver with that constraint in mind.",
      "Our teams work across core banking integration, payment rails, fraud analytics, regulatory reporting and the data platforms that connect them — with change control that satisfies both engineering and compliance.",
    ],
    challenges: [
      {
        title: "Legacy core, modern demands",
        description:
          "Decades-old core systems must support real-time products without a full replacement programme.",
      },
      {
        title: "Regulatory reporting pressure",
        description:
          "Reporting deadlines keep moving while source data remains fragmented across systems.",
      },
      {
        title: "Fraud moving faster than controls",
        description:
          "Detection rules age quickly and manual review does not scale with transaction volume.",
      },
    ],
    solutions: [
      {
        title: "Core & payment integration",
        description:
          "API layers and event streams that expose core banking functions without destabilising them.",
      },
      {
        title: "Risk & regulatory data",
        description:
          "Governed data pipelines and reporting models with lineage and reconciliation controls.",
      },
      {
        title: "Fraud & anomaly analytics",
        description:
          "Feature pipelines and models that score transactions with monitored precision and recall.",
      },
      {
        title: "Security & compliance engineering",
        description:
          "IAM, segmentation, audit logging and control evidence built into the delivery pipeline.",
      },
    ],
    roles: [
      "Backend Engineer (Java / .NET)",
      "Payments Integration Engineer",
      "Data Engineer",
      "Risk Data Analyst",
      "Fraud Analytics Specialist",
      "Cloud Security Engineer",
      "GRC Analyst",
      "SAP FICO Consultant",
      "API Integration Engineer",
    ],
    platforms: ["SAP", "Oracle", "MuleSoft", "Kafka", "Snowflake", "AWS", "Azure", "Salesforce"],
    useCases: [
      {
        title: "Real-time payment status",
        description:
          "An event-driven layer that surfaces payment state changes to channels and operations without polling the core.",
      },
      {
        title: "Regulatory data mart",
        description:
          "A governed reporting layer with documented lineage and reconciliation against the general ledger.",
      },
      {
        title: "Transaction fraud scoring",
        description:
          "A feature store and scoring service with drift monitoring and an analyst review queue.",
      },
    ],
  },
  {
    slug: "healthcare",
    number: "02",
    title: "Healthcare & Life Sciences",
    shortTitle: "Healthcare & Life Sciences",
    icon: "heart",
    visual: "ai",
    tagline: "Clinical context is not optional.",
    summary:
      "HealthTech platforms, clinical data interoperability and automation built around patient safety and privacy.",
    overview: [
      "Healthcare technology fails when it ignores clinical workflow. We build with the assumption that a clinician has ninety seconds, the data is incomplete, and the consequence of a wrong default is serious.",
      "Our work spans patient-facing platforms, clinical data integration, imaging and document intelligence, and the compliance controls that surround them.",
    ],
    challenges: [
      {
        title: "Fragmented clinical data",
        description:
          "Patient records live across EHRs, labs, imaging and third-party systems with inconsistent identifiers.",
      },
      {
        title: "Privacy and consent",
        description:
          "Data access must be minimised, logged and consent-aware without slowing clinical work.",
      },
      {
        title: "Adoption by busy clinicians",
        description:
          "Interfaces that add clicks get abandoned, regardless of how good the backend is.",
      },
    ],
    solutions: [
      {
        title: "Interoperability layers",
        description:
          "HL7 and FHIR integration, terminology mapping and patient identity resolution.",
      },
      {
        title: "Clinical workflow applications",
        description:
          "Purpose-built tools for intake, triage, care coordination and follow-up.",
      },
      {
        title: "Document & imaging intelligence",
        description:
          "OCR, extraction and classification pipelines with human review for clinical outputs.",
      },
      {
        title: "Privacy-by-design engineering",
        description:
          "Role-based access, audit trails, de-identification and consent enforcement.",
      },
    ],
    roles: [
      "Full-Stack Developer",
      "Healthcare Data Engineer",
      "FHIR / HL7 Integration Specialist",
      "AI / ML Engineer",
      "Cloud Engineer",
      "Security Engineer",
      "QA Automation Engineer",
      "Business Analyst (Healthcare)",
    ],
    platforms: ["FHIR", "HL7", "AWS HealthLake", "Azure Health Data Services", "PostgreSQL", "Snowflake"],
    useCases: [
      {
        title: "Unified patient timeline",
        description:
          "A normalised view of encounters, results and medications from multiple source systems.",
      },
      {
        title: "Clinical document extraction",
        description:
          "Structured data pulled from referrals and discharge summaries, with confidence thresholds and review.",
      },
      {
        title: "Care coordination portal",
        description:
          "A shared workspace for care teams with task assignment and auditable access.",
      },
    ],
  },
  {
    slug: "retail-ecommerce",
    number: "03",
    title: "Retail & E-commerce",
    shortTitle: "Retail & E-commerce",
    icon: "shopping",
    visual: "cloud",
    tagline: "Every second of latency is a lost basket.",
    summary:
      "Commerce platforms, inventory accuracy, personalisation and CRM integration for omnichannel retail.",
    overview: [
      "Retail technology is judged at peak. The architecture that works at ten orders a minute has to work at ten thousand, and the inventory number the customer sees has to match the warehouse.",
      "We build and support commerce platforms, order and inventory integrations, recommendation services and the analytics that tell you what is actually selling.",
    ],
    challenges: [
      {
        title: "Inventory truth",
        description:
          "Stock levels diverge between store, warehouse, marketplace and website until overselling begins.",
      },
      {
        title: "Peak load",
        description:
          "Seasonal traffic exposes caching, queueing and database bottlenecks that never appear in testing.",
      },
      {
        title: "Fragmented customer data",
        description:
          "CRM, support, loyalty and commerce each hold a partial view of the same customer.",
      },
    ],
    solutions: [
      {
        title: "Commerce engineering",
        description:
          "Headless storefronts, checkout optimisation and platform extensions built for conversion.",
      },
      {
        title: "Order & inventory integration",
        description:
          "Event-driven synchronisation between ERP, WMS, marketplaces and storefront.",
      },
      {
        title: "Personalisation services",
        description:
          "Recommendation and search services with measurable lift and fallback behaviour.",
      },
      {
        title: "Customer data unification",
        description:
          "Identity resolution and a governed customer profile available to CRM and service teams.",
      },
    ],
    roles: [
      "Full-Stack Developer",
      "E-commerce Platform Engineer",
      "Backend Engineer",
      "Data Engineer",
      "Cloud & DevOps Engineer",
      "QA Automation Engineer",
      "Salesforce Developer",
      "UI/UX Designer",
    ],
    platforms: ["Shopify", "Salesforce Commerce", "Adobe Commerce", "SAP", "Kafka", "AWS", "Snowflake"],
    useCases: [
      {
        title: "Real-time stock sync",
        description:
          "Inventory events propagated to all channels with conflict resolution and audit history.",
      },
      {
        title: "Peak-ready storefront",
        description:
          "Cache strategy, queue-based checkout and load-tested autoscaling ahead of seasonal peaks.",
      },
      {
        title: "Unified customer profile",
        description:
          "A single customer record assembled from commerce, loyalty and support systems.",
      },
    ],
  },
  {
    slug: "manufacturing",
    number: "04",
    title: "Manufacturing & Industrial",
    shortTitle: "Manufacturing & Industrial",
    icon: "factory",
    visual: "integration",
    tagline: "The shop floor and the ERP have to agree.",
    summary:
      "Industrial IoT, ERP integration, predictive maintenance and operational analytics for production environments.",
    overview: [
      "Manufacturing data is generated continuously and used inconsistently. The gap between what a machine reports and what the ERP believes is where margin leaks.",
      "We connect operational technology to enterprise systems, build the data foundation for OEE and predictive maintenance, and deliver the dashboards operations teams actually use.",
    ],
    challenges: [
      {
        title: "OT and IT separation",
        description:
          "Plant systems are isolated for good safety reasons, which makes enterprise visibility hard.",
      },
      {
        title: "Reactive maintenance",
        description:
          "Unplanned downtime is discovered by the line stopping, not by a signal.",
      },
      {
        title: "Manual production reporting",
        description:
          "Shift data is entered by hand, arrives late and disagrees with the MES.",
      },
    ],
    solutions: [
      {
        title: "Industrial data platforms",
        description:
          "Secure ingestion from PLCs, SCADA and MES with contextualised time-series storage.",
      },
      {
        title: "ERP & MES integration",
        description:
          "Production orders, consumption and confirmation synchronised with SAP or Oracle.",
      },
      {
        title: "Predictive maintenance",
        description:
          "Condition monitoring and anomaly detection with maintenance-system integration.",
      },
      {
        title: "OEE & operations analytics",
        description:
          "Availability, performance and quality metrics with drill-down by line and shift.",
      },
    ],
    roles: [
      "IoT / Embedded Engineer",
      "Data Engineer",
      "SAP Consultant",
      "Integration Engineer",
      "Cloud Engineer",
      "ML Engineer",
      "BI Developer",
      "Cybersecurity Engineer (OT)",
    ],
    platforms: ["SAP", "Oracle", "Ignition", "Kafka", "TimescaleDB", "Azure IoT", "AWS IoT"],
    useCases: [
      {
        title: "Line-level OEE dashboard",
        description:
          "Live availability and performance metrics reconciled against production orders.",
      },
      {
        title: "Predictive maintenance pilot",
        description:
          "Vibration and temperature telemetry scored for early failure signatures with a maintenance queue.",
      },
      {
        title: "Production confirmation automation",
        description:
          "Automatic goods receipt and confirmation posting from MES events into ERP.",
      },
    ],
  },
  {
    slug: "telecommunications",
    number: "05",
    title: "Telecommunications",
    shortTitle: "Telecommunications",
    icon: "radio",
    visual: "cloud",
    tagline: "Scale is a design constraint, not an outcome.",
    summary:
      "Network-adjacent engineering, cloud platforms, data pipelines and security for telecom operators and vendors.",
    overview: [
      "Telecom systems operate at volumes that break naive designs. We bring engineering discipline to the platforms around the network — provisioning, mediation, assurance, analytics and the cloud estate that supports them.",
      "Our teams support both operators and the software vendors that serve them, with the integration and data skills that telecom environments demand.",
    ],
    challenges: [
      {
        title: "Volume and cardinality",
        description:
          "Billions of events per day make storage, retention and query design non-trivial.",
      },
      {
        title: "Multi-vendor integration",
        description:
          "OSS and BSS stacks from different vendors rarely share a clean data model.",
      },
      {
        title: "Regulatory and lawful access",
        description:
          "Data retention and access obligations must be enforced without exposing unrelated traffic.",
      },
    ],
    solutions: [
      {
        title: "Data & mediation platforms",
        description:
          "High-throughput ingestion, normalisation and retention for network and usage data.",
      },
      {
        title: "OSS / BSS integration",
        description:
          "Service provisioning, assurance and billing integration across vendor boundaries.",
      },
      {
        title: "Cloud-native network support",
        description:
          "Kubernetes platforms, observability and automation for network functions.",
      },
      {
        title: "Security & assurance",
        description:
          "Threat detection, access control and resilience engineering for critical services.",
      },
    ],
    roles: [
      "Data Engineer",
      "Backend Engineer",
      "Platform Engineer",
      "Kubernetes Engineer",
      "SRE",
      "Network Engineer",
      "Security Engineer",
      "Integration Architect",
    ],
    platforms: ["Kafka", "Kubernetes", "Spark", "Snowflake", "AWS", "Azure", "Grafana", "Prometheus"],
    useCases: [
      {
        title: "Usage mediation pipeline",
        description:
          "High-volume event normalisation feeding billing and analytics with replay support.",
      },
      {
        title: "Network assurance dashboard",
        description:
          "Service health correlated across network, platform and application telemetry.",
      },
      {
        title: "Cloud-native OSS migration",
        description:
          "Containerised service rollout with observability and progressive delivery.",
      },
    ],
  },
  {
    slug: "it-software",
    number: "06",
    title: "IT & Software",
    shortTitle: "IT & Software",
    icon: "layers",
    visual: "software",
    tagline: "Product teams for companies that ship products.",
    summary:
      "SaaS product engineering, platform work and elastic teams for software businesses and technology vendors.",
    overview: [
      "Software companies need engineering capacity that can join a sprint and contribute without a month of onboarding. We provide teams that already work in modern stacks and modern delivery rhythms.",
      "Clients engage us for dedicated teams, specialist augmentation — AI, platform, security — and full product builds where the roadmap is defined but the team is not.",
    ],
    challenges: [
      {
        title: "Hiring velocity",
        description:
          "Roadmaps are set quarterly, but senior hiring cycles do not move that fast.",
      },
      {
        title: "Specialist gaps",
        description:
          "AI, platform or security depth is needed for one quarter, not a permanent headcount.",
      },
      {
        title: "Onboarding overhead",
        description:
          "Every new contractor costs senior engineering time before they contribute.",
      },
    ],
    solutions: [
      {
        title: "Dedicated product teams",
        description:
          "Cross-functional squads that own a roadmap area end to end, with an embedded lead.",
      },
      {
        title: "Specialist augmentation",
        description:
          "AI, platform, data and security practitioners available without permanent headcount.",
      },
      {
        title: "Platform & developer experience",
        description:
          "Internal tooling, CI/CD and golden paths that make every other team faster.",
      },
      {
        title: "Product engineering",
        description:
          "Greenfield builds and major features delivered against a defined release plan.",
      },
    ],
    roles: [
      "AI Engineer",
      "Forward Deployed Engineer",
      "Full-Stack Developer",
      "Backend Engineer",
      "Frontend Engineer",
      "Platform Engineer",
      "SRE",
      "Product Designer",
      "QA Automation Engineer",
      "Engineering Manager",
    ],
    platforms: ["TypeScript", "React", "Next.js", "Node.js", "Python", "AWS", "Kubernetes", "PostgreSQL"],
    useCases: [
      {
        title: "AI feature squad",
        description:
          "A small team shipping an LLM feature with evaluation and monitoring in one quarter.",
      },
      {
        title: "Platform modernisation",
        description:
          "Migration from manual deploys to a pipeline with preview environments and rollback.",
      },
      {
        title: "Elastic scale-up",
        description:
          "Additional squads added for a launch window and scaled back afterwards.",
      },
    ],
  },
  {
    slug: "logistics-supply-chain",
    number: "07",
    title: "Logistics & Supply Chain",
    shortTitle: "Logistics & Supply Chain",
    icon: "truck",
    visual: "integration",
    tagline: "Visibility is the product.",
    summary:
      "EDI, tracking, warehouse integration and supply-chain analytics for operators and their trading partners.",
    overview: [
      "Logistics runs on the timely, correct exchange of documents. When an EDI transaction fails silently, a truck still arrives and a warehouse still waits.",
      "We build and monitor the integrations that carry orders, advance ship notices, invoices and tracking events — plus the analytics that show where the network is losing time.",
    ],
    challenges: [
      {
        title: "Partner onboarding friction",
        description:
          "Each new trading partner brings its own format, transport and test cycle.",
      },
      {
        title: "Silent EDI failures",
        description:
          "Rejected transactions are discovered downstream, after the operational damage.",
      },
      {
        title: "Fragmented tracking",
        description:
          "Shipment events arrive from carriers, 3PLs and internal systems in different shapes.",
      },
    ],
    solutions: [
      {
        title: "EDI & B2B integration",
        description:
          "X12 and EDIFACT mapping, AS2/SFTP transport, acknowledgements and exception queues.",
      },
      {
        title: "Carrier & 3PL integration",
        description:
          "Unified tracking events and rate services across multiple providers.",
      },
      {
        title: "WMS & ERP connectivity",
        description:
          "Order, inventory and fulfilment synchronisation with reconciliation controls.",
      },
      {
        title: "Supply-chain analytics",
        description:
          "Transit time, exception and cost analytics with drill-down by lane and partner.",
      },
    ],
    roles: [
      "EDI Developer",
      "Integration Engineer",
      "Backend Engineer",
      "Data Engineer",
      "Business Analyst",
      "Cloud Engineer",
      "BI Developer",
    ],
    platforms: ["SAP", "Oracle", "MuleSoft", "IBM App Connect", "Kafka", "Snowflake", "Power BI"],
    useCases: [
      {
        title: "EDI exception dashboard",
        description:
          "Failed and rejected transactions surfaced with owner, reason and retry action.",
      },
      {
        title: "Unified shipment tracking",
        description:
          "Carrier events normalised into a single status model with delay prediction.",
      },
      {
        title: "Partner onboarding toolkit",
        description:
          "Templates, mapping library and test harness that shorten new-partner go-live.",
      },
    ],
  },
  {
    slug: "energy-utilities",
    number: "08",
    title: "Energy & Utilities",
    shortTitle: "Energy & Utilities",
    icon: "zap",
    visual: "security",
    tagline: "Operational technology needs its own security model.",
    summary:
      "Smart grid data, asset monitoring, operational analytics and OT-aware security for energy providers.",
    overview: [
      "Energy systems combine long-lived physical assets with rapidly changing digital layers. The technology has to respect both — and the security model has to account for devices that cannot simply be patched.",
      "We support grid analytics, asset telemetry, customer platforms and the secure integration between operational and enterprise systems.",
    ],
    challenges: [
      {
        title: "Legacy OT estates",
        description:
          "Equipment with long replacement cycles runs alongside modern digital services.",
      },
      {
        title: "Telemetry at scale",
        description:
          "Meter and sensor data volumes grow faster than reporting platforms are designed for.",
      },
      {
        title: "Regulatory and resilience obligations",
        description:
          "Availability and security requirements are mandated, not optional.",
      },
    ],
    solutions: [
      {
        title: "Grid & asset analytics",
        description:
          "Time-series ingestion, asset health scoring and outage analytics.",
      },
      {
        title: "OT/IT integration",
        description:
          "Controlled data exchange between operational systems and enterprise platforms.",
      },
      {
        title: "Customer & billing platforms",
        description:
          "Usage, billing and self-service integration with clear reconciliation.",
      },
      {
        title: "OT-aware security",
        description:
          "Segmentation, monitoring and incident response designed around operational constraints.",
      },
    ],
    roles: [
      "Data Engineer",
      "IoT Engineer",
      "Cloud Engineer",
      "Security Engineer (OT)",
      "Integration Engineer",
      "BI Developer",
      "SRE",
    ],
    platforms: ["Azure IoT", "AWS IoT", "Kafka", "TimescaleDB", "Snowflake", "Grafana", "SAP"],
    useCases: [
      {
        title: "Asset health monitoring",
        description:
          "Telemetry scored for degradation with maintenance prioritisation by criticality.",
      },
      {
        title: "Outage analytics",
        description:
          "Outage events correlated with asset, weather and network data to reduce repeat failures.",
      },
      {
        title: "Meter data platform",
        description:
          "High-volume ingestion with validation, estimation and billing hand-off.",
      },
    ],
  },
];

export const industriesBySlug = Object.fromEntries(
  industries.map((industry) => [industry.slug, industry]),
) as Record<string, Industry>;

export const getIndustry = (slug: string) => industriesBySlug[slug];
