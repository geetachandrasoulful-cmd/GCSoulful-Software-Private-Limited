/**
 * Photographic imagery used across the site (Unsplash, free to use).
 * Files live in public/images. Alt text describes the scene for screen readers.
 */

export type Photo = { src: string; alt: string };

export const servicePhotos: Record<string, Photo> = {
  "it-staffing": {
    src: "/images/team-table.jpg",
    alt: "Technology team collaborating around a table with laptops",
  },
  "software-engineering": {
    src: "/images/developers.jpg",
    alt: "Two software engineers coding at their desks in a bright office",
  },
  "ai-generative-ai": {
    src: "/images/ai.jpg",
    alt: "Artificial intelligence visualisation with connected digital threads",
  },
  cybersecurity: {
    src: "/images/circuit.jpg",
    alt: "Close-up of an illuminated electronic circuit board",
  },
  "cloud-data-devops": {
    src: "/images/data-center.jpg",
    alt: "Engineer with a tablet checking servers in a modern data centre",
  },
  "enterprise-integration": {
    src: "/images/planning.jpg",
    alt: "Team planning architecture and delivery on a wall of sticky notes",
  },
};

export const industryPhotos: Record<string, Photo> = {
  bfsi: {
    src: "/images/dashboard.jpg",
    alt: "Live analytics dashboard with performance charts on a screen",
  },
  healthcare: {
    src: "/images/healthcare.jpg",
    alt: "Clinician using a mobile device for digital health records",
  },
  "retail-ecommerce": {
    src: "/images/retail.jpg",
    alt: "Modern retail store interior with clothing displays",
  },
  manufacturing: {
    src: "/images/manufacturing.jpg",
    alt: "Engineer working on production equipment with a laptop in a factory",
  },
  telecommunications: {
    src: "/images/servers.jpg",
    alt: "Server racks with network cabling and status lights",
  },
  "it-software": {
    src: "/images/workspace.jpg",
    alt: "Developers' workspace seen from above with laptops and devices",
  },
  "logistics-supply-chain": {
    src: "/images/warehouse.jpg",
    alt: "Warehouse aisle with tall shelving stocked with goods",
  },
  "energy-utilities": {
    src: "/images/solar.jpg",
    alt: "Solar panel farm under a bright sky",
  },
};

export const articlePhotos: Record<string, Photo> = {
  Workforce: {
    src: "/images/team-table.jpg",
    alt: "Technology team collaborating around a table with laptops",
  },
  "AI & Generative AI": {
    src: "/images/ai.jpg",
    alt: "Artificial intelligence visualisation with connected digital threads",
  },
  Cybersecurity: {
    src: "/images/circuit.jpg",
    alt: "Close-up of an illuminated electronic circuit board",
  },
  Cloud: {
    src: "/images/data-center.jpg",
    alt: "Engineer with a tablet checking servers in a modern data centre",
  },
  "Cloud & DevOps": {
    src: "/images/data-center.jpg",
    alt: "Engineer with a tablet checking servers in a modern data centre",
  },
  Data: {
    src: "/images/dashboard.jpg",
    alt: "Live analytics dashboard with performance charts on a screen",
  },
  "Data & Analytics": {
    src: "/images/dashboard.jpg",
    alt: "Live analytics dashboard with performance charts on a screen",
  },
  Engineering: {
    src: "/images/developers.jpg",
    alt: "Two software engineers coding at their desks in a bright office",
  },
};
