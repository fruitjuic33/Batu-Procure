export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  detail: string;
  points: string[];
}

export const services: Service[] = [
  {
    slug: "supplier-sourcing",
    title: "Supplier Sourcing",
    tagline: "Find the right suppliers",
    description:
      "Identify and shortlist suppliers that fit your requirements, budget and timeline.",
    detail:
      "We map the market, check credentials and shortlist suppliers who can actually deliver — so you spend less time chasing quotes and more time making decisions.",
    points: [
      "Requirement and budget scoping",
      "Supplier shortlisting and vetting",
      "Credentials and reference checks",
    ],
  },
  {
    slug: "contract-management",
    title: "Contract Management",
    tagline: "Agree terms that protect you",
    description:
      "Negotiate favourable terms and formalise agreements with transparent documentation protecting your interests at every stage.",
    detail:
      "We negotiate on your behalf and put every agreement in writing — clear pricing, delivery terms and obligations, with documentation you can rely on.",
    points: [
      "Terms negotiation",
      "Written agreements and documentation",
      "Obligation and renewal tracking",
    ],
  },
  {
    slug: "logistics-delivery",
    title: "Logistics & Delivery",
    tagline: "Keep deliveries on track",
    description:
      "Follow up with suppliers, confirm receipt, and review supplier performance after delivery.",
    detail:
      "We stay on top of fulfilment from confirmation to receipt, flagging delays early and reviewing supplier performance so the next order runs smoother.",
    points: [
      "Order and shipment follow-up",
      "Receipt confirmation",
      "Supplier performance review",
    ],
  },
  {
    slug: "inventory-management",
    title: "Inventory Management",
    tagline: "Buy what you need, when you need it",
    description:
      "Help planning stock levels and reorder points so you buy what you need, when you need it.",
    detail:
      "We help you set stock levels and reorder points that match real demand — reducing tied-up cash and the risk of running short.",
    points: [
      "Stock level planning",
      "Reorder point setting",
      "Consumables and spares planning",
    ],
  },
  {
    slug: "vendor-relations",
    title: "Vendor Relations",
    tagline: "Suppliers you can depend on",
    description:
      "Build and maintain working relationships with suppliers for dependable quality and pricing.",
    detail:
      "We build long-term supplier relationships that reward reliability — better pricing, consistent quality and a partner who picks up the phone.",
    points: [
      "Relationship building",
      "Quality and pricing consistency",
      "Dependable supply base",
    ],
  },
  {
    slug: "spend-analytics",
    title: "Spend Analytics",
    tagline: "See where costs come down",
    description:
      "Review your procurement spend to spot where costs can come down.",
    detail:
      "We turn your purchasing data into a clear picture of where money goes — surfacing savings, consolidation opportunities and better buying decisions.",
    points: [
      "Spend review and reporting",
      "Cost reduction opportunities",
      "Category and supplier insights",
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Identify Need",
    description:
      "Define procurement requirements, set budgets, and align stakeholders on objectives.",
  },
  {
    number: "02",
    title: "Supplier Search",
    description:
      "Find and shortlist suppliers that meet your requirements, and check their credentials.",
  },
  {
    number: "03",
    title: "Evaluation",
    description:
      "Assess bids using cost, quality, compliance, and sustainability criteria.",
  },
  {
    number: "04",
    title: "Contract",
    description: "Negotiate terms and put the agreement in writing.",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "Monitor fulfilment, confirm receipt, and evaluate supplier performance for continuous improvement.",
  },
];

export interface WhyItem {
  title: string;
  description: string;
}

export const whyItems: WhyItem[] = [
  {
    title: "Lusaka Roots, Worldwide Reach",
    description:
      "Zambian-owned and based in Lusaka, with a global view on sourcing, logistics and paperwork.",
  },
  {
    title: "Clear Comparisons",
    description:
      "We set suppliers' quotes side by side on price, quality and delivery so you can decide with confidence.",
  },
  {
    title: "Responsible Sourcing",
    description:
      "Tell us what matters to you, such as quality, local suppliers or environmental criteria, and we include it when evaluating bids.",
  },
  {
    title: "Direct Contact",
    description:
      "Reach us by phone, WhatsApp or email and talk to the team handling your request.",
  },
];

export interface Sector {
  title: string;
  description: string;
}

export const sectors: Sector[] = [
  {
    title: "Warehousing & Stock",
    description:
      "Storage, shelving and consumables for warehouses and distribution.",
  },
  {
    title: "Imports & Freight",
    description:
      "Sourcing and follow-up for goods moving through ports and borders.",
  },
  {
    title: "Construction & Mining",
    description: "Equipment, materials and supplies for sites and projects.",
  },
];

export interface MotionImage {
  src: string;
  alt: string;
  label: string;
}

export const motionGallery: MotionImage[] = [
  {
    src: "/images/sectors/moving-truck.webp",
    alt: "A freight truck travelling on the road at dusk",
    label: "Road freight",
  },
  {
    src: "/images/sectors/containers.webp",
    alt: "Stacked shipping containers at a freight terminal",
    label: "Port & border",
  },
  {
    src: "/images/sectors/logistics.webp",
    alt: "A commercial logistics truck on the road",
    label: "Delivery follow-up",
  },
  {
    src: "/images/sectors/fleet.webp",
    alt: "Rows of trucks and trailers parked in a fleet yard",
    label: "Fleet movement",
  },
];

/** Colours sampled directly from the BatuProcure mark. */
export const brand = {
  paper: "#fbfaf7",
  ink: "#242e2e",
  inkSoft: "#2b3433",
  ember: "#dd7830",
  emberBright: "#e48430",
  emberSoft: "#f6e4ce",
  /** Transparent UI mark derived from the clean white 2.jpg artwork. */
  mark: "/images/logo/batu-mark.webp",
  /** Background-free wordmark, blends straight into the page. */
  hero: "/images/logo/batu-hero.webp",
  /** Background-free wordmark, used where a self-contained brand card is needed. */
  clean: "/images/logo/batu-hero.webp",
};

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "What does BatuProcure actually do?",
    answer:
      "We handle procurement and supply chain support for businesses worldwide — finding and vetting suppliers, negotiating and documenting contracts, following up on deliveries, and reviewing your spend. Think of us as an extension of your purchasing team.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with organisations across warehousing, freight, construction, mining and general industry — from small businesses making their first bulk purchase to established teams that need procurement support at scale.",
  },
  {
    question: "How does the five-step process work?",
    answer:
      "Every purchase moves through five clear stages: Identify Need, Supplier Search, Evaluation, Contract and Delivery. You always know which stage your order is at and what happens next.",
  },
  {
    question: "Do you charge a fee?",
    answer:
      "We tailor our support to the size and scope of your purchase. Tell us what you need to buy and we'll set out clear terms before any work begins — no surprises.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill in the enquiry form or reach us on WhatsApp, phone or email. Tell us what you need to buy and we'll get back to you, usually within one business day.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We are Zambian-owned and based in Lusaka, and we work with businesses worldwide. Our experience spans warehousing, imports and freight, and construction and mining supplies.",
  },
];

export const contactInfo = {
  address: "Lusaka, Zambia",
  email: "info@batuprocure.com",
  phone: "+260 977 443382",
  phoneHref: "tel:+260977443382",
  whatsapp: "https://wa.me/260977443382",
  whatsappPrefilled:
    "https://wa.me/260977443382?text=Hi%2C%20I%27m%20interested%20in%20BatuProcure%20services",
  hours: "Mon – Fri, 08:00 – 17:00 CAT",
  group: "https://group.codxsystemstech.site",
};

export const serviceOptions = [
  "Supplier Sourcing",
  "Contract Management",
  "Logistics & Delivery",
  "Inventory Management",
  "Vendor Relations",
  "Spend Analytics",
  "Other / General Enquiry",
];