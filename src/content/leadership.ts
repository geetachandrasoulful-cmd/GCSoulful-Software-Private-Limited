export type Leader = {
  name: string;
  role: string;
  short: string;
  bio: string;
  focus: string;
  responsibilities: string[];
  image: string;
  imageAlt: string;
  linkedin: string;
  featured?: boolean;
};

/**
 * Executive leadership, sourced from Company_temp_web (script.js).
 * Personal email addresses from the preview site are deliberately NOT
 * published here — contact goes through the company email / contact page.
 * Photos live in public/team/ (copied from Company_temp_web/assets).
 */
export const leadership: Leader[] = [
  {
    name: "Chandra Mouli Dronadula",
    role: "Founder & Chief Executive Officer (CEO)",
    short: "Guides the company vision, direction and long-term growth.",
    bio: "As Founder and Chief Executive Officer, Chandra Mouli Dronadula sets the overall direction for the company and leads the executive team as it builds its next chapter — bringing together company vision, strategic priorities and the long-term decisions that guide the organisation.",
    focus: "Company vision, strategy, executive leadership and long-term growth.",
    responsibilities: [
      "Company vision and strategic direction",
      "Executive leadership and decision-making",
      "Long-term growth and organisational priorities",
    ],
    image: "/team/founder-ceo.webp",
    imageAlt: "Chandra Mouli Dronadula, Founder and Chief Executive Officer",
    linkedin: "https://in.linkedin.com/in/chandra-mouli-drona",
    featured: true,
  },
  {
    name: "Sri Vishnu Dronadula",
    role: "Co-Founder, Managing Director & Chief Operating Officer (COO)",
    short: "Leads operational execution and day-to-day organisational coordination.",
    bio: "As Co-Founder, Managing Director and Chief Operating Officer, Sri Vishnu Dronadula focuses on translating company plans into dependable operational execution across teams and functions, connecting day-to-day delivery with the coordination needed to keep the organisation moving.",
    focus: "Operational execution, coordination and delivery discipline.",
    responsibilities: [
      "Day-to-day operations",
      "Cross-functional coordination",
      "Delivery planning and operational execution",
    ],
    image: "/team/cofounder-md-coo.webp",
    imageAlt: "Sri Vishnu Dronadula, Co-Founder, Managing Director and Chief Operating Officer",
    linkedin: "https://www.linkedin.com/in/sri-vishnu-dronadula-a429b2259/",
  },
  {
    name: "Sri Nikhil Dronadula",
    role: "Co-Founder & Chief Technology Officer (CTO)",
    short: "Leads technology direction and the architecture of the company's platforms.",
    bio: "As Co-Founder and Chief Technology Officer, Sri Nikhil Dronadula leads the technology function, shaping how the company designs, builds and evolves its platforms and systems — centred on technology direction, architecture and engineering leadership.",
    focus: "Technology direction, platform architecture and engineering leadership.",
    responsibilities: [
      "Technology strategy and direction",
      "Platform and systems architecture",
      "Engineering leadership",
    ],
    image: "/team/cofounder-cto.webp",
    imageAlt: "Sri Nikhil Dronadula, Co-Founder and Chief Technology Officer",
    linkedin: "https://www.linkedin.com/in/srinikhildronadula",
  },
  {
    name: "Geeta Dronadula",
    role: "Co-Founder & Director — Culture and People",
    short: "Leads culture, people priorities and a thoughtful workplace experience.",
    bio: "As Co-Founder and Director for Culture and People, Geeta Dronadula leads people and culture priorities, helping shape a collaborative workplace as the company grows — focused on organisational values, team experience and people practices that support the company over the long term.",
    focus: "People, culture and a collaborative workplace.",
    responsibilities: [
      "Culture and people priorities",
      "Workplace experience and collaboration",
      "Team well-being and organisational values",
    ],
    image: "/team/cofounder-director.webp",
    imageAlt: "Geeta Dronadula, Co-Founder and Director for Culture and People",
    linkedin: "",
  },
];
