export type TimelineEntry = {
  year: string;
  label: string;
  summary: string;
  items?: readonly string[];
};

export type SkillCategory = {
  title: string;
  items: readonly string[];
};

export type Project = {
  slug: string;
  title: string;
  featured: boolean;
  description: string;
  technologies: readonly string[];
  focus?: readonly string[];
};

export type Achievement = {
  title: string;
  detail?: string;
  issuer?: string;
  date?: string;
};

export type ContactDetail = {
  label: string;
  value: string;
  href?: string;
  icon: "mail" | "linkedin" | "github" | "phone";
};

export const siteIdentity = {
  name: "Nawaf Alotaibi",
  title: "Systems Integration Development · Cybersecurity · Vibe coding",
  headline:
    "Fresh Information Technology graduate with a strong foundation in Systems Integration. Currently working as an Integration Developer at NCGR within the Integration Department. Passionate about continuous technical growth and contributing to impactful, real-world digital solutions.",
} as const;

export const siteMeta = {
  description:
    "Nawaf Alotaibi — SAP Integration Developer at NCGR. IT graduate specialising in enterprise integrations, cybersecurity foundations, and IoT systems. Based in Riyadh, Saudi Arabia.",
  locale: "en",
} as const;

export const hero = {
  ...siteIdentity,
} as const;

export const about = {
  paragraphs: [
    "I'm a SAP Integration Developer currently working at NCGR's Integration Department on the UGRP Project. My role involves translating business requirements into scalable integration designs using SAP Integration Suite, contributing to enterprise system interfaces, and delivering clear technical reports to senior stakeholders.",
    "I graduated from Imam Mohammad Ibn Saud Islamic University with a Bachelor's in Information Technology and a GPA of 4.38 out of 5.00. My academic and professional path has been shaped by two disciplines that I think belong together: enterprise systems integration and cybersecurity — both demand precision, clear thinking, and accountability for what runs in production.",
    "Outside of my main role, I've explored IoT security systems, earned an industry penetration testing certification, and keep sharpening my technical edge through AI-assisted development workflows and continuous learning.",
  ],
  interests: [
    "SAP Integration Suite",
    "Cybersecurity",
    "Technical Reporting",
    "Vibe coding",
  ] as const,
} as const;

export const timeline: readonly TimelineEntry[] = [
  {
    year: "2025-ncgr-fulltime",
    label: "Dec 2025 – Present",
    summary: "SAP Integration Developer — UGRP Project at NCGR (Full-time)",
    items: [
      "Prepare and deliver technical and progress reports for top management",
      "Translate business requirements into scalable integration designs using SAP Integration Suite",
      "Develop and enhance integration interfaces across enterprise systems",
      "Collaborate with cross-functional teams to ensure data consistency, reliability, and performance",
    ] as const,
  },
  {
    year: "2025-coop",
    label: "Jun 2025",
    summary: "SAP Integration Developer COOP Trainee — UGRP Project at NCGR",
  },
] as const;

export const skillCategories: readonly SkillCategory[] = [
  {
    title: "SAP & Integration",
    items: [
      "SAP Integration Suite",
      "SAP CPI",
      "Integration Development",
      "Enterprise Systems",
      "API Design",
      "Data Synchronisation",
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      "Penetration Testing",
      "eJPTv2",
      "Network Reconnaissance",
      "Vulnerability Assessment",
      "Security Reporting",
    ],
  },
  {
    title: "IoT & Systems",
    items: [
      "IoT Systems Design",
      "Smart Device Integration",
      "System Analysis",
      "Hardware-Software Interfaces",
    ],
  },
  {
    title: "Professional",
    items: [
      "Technical Reporting",
      "Stakeholder Communication",
      "Business Requirements Analysis",
      "Cross-functional Collaboration",
      "Continuous Learning",
    ],
  },
  {
    title: "Tools & Dev",
    items: [
      "Vibe coding",
      "AI-assisted Development",
      "Cursor",
    ],
  },
] as const;

export const projects: readonly Project[] = [
  {
    slug: "ncgr-sap-integration",
    title: "Enterprise SAP Integration — NCGR",
    featured: true,
    description:
      "Full-time integration development on a national-scale research project at NCGR. Responsible for translating business requirements into production-ready integration flows using SAP Integration Suite, with a direct reporting line to senior management.",
    technologies: ["SAP Integration Suite", "SAP CPI", "Enterprise APIs", "Data Mapping"],
    focus: [
      "Scalable integration design from business requirements",
      "Cross-system data consistency and reliability",
      "Technical reporting to top management",
      "Enhancement of integration interfaces across enterprise systems",
    ],
  },
  {
    slug: "secbox",
    title: "SecBox — IoT Smart Delivery System",
    featured: true,
    description:
      "Graduation project at Imam Mohammad Ibn Saud Islamic University. An IoT-based smart locking system for delivery boxes that generates unique one-time passwords per order — ensuring food safety, secure handoff, and single-order handling to reduce delays.",
    technologies: ["IoT", "Smart Locking", "Embedded Systems", "Security Design"],
    focus: [
      "One-time password generation per delivery order",
      "Food safety through secure box closure until delivery",
      "Single-order handling to improve operational efficiency",
      "End-to-end hardware and software security model",
    ],
  },
  {
    slug: "penetration-testing",
    title: "Penetration Testing — eJPTv2 Certification",
    featured: true,
    description:
      "Completed the INE Junior Penetration Tester programme, gaining practical skills in network-based penetration testing, reconnaissance, exploitation, and professional vulnerability reporting — applying real attacker methodology in controlled lab environments.",
    technologies: ["Network Penetration Testing", "Reconnaissance", "Exploitation", "Kali Linux"],
    focus: [
      "Network scanning and service enumeration",
      "Vulnerability identification and exploitation",
      "Structured penetration test reporting",
      "Bridging security knowledge into integration work",
    ],
  },
] as const;

export const achievements: readonly Achievement[] = [
  {
    title: "SAP Integration Developer — NCGR (Full-time)",
    detail:
      "Promoted from COOP trainee to full-time Integration Developer on a national research project within the same year.",
    date: "Dec 2025 – Present",
  },
  {
    title: "BSc in Information Technology — GPA 4.38 / 5.00",
    detail:
      "Graduated from Imam Mohammad Ibn Saud Islamic University with a strong academic record across cybersecurity and systems integration tracks.",
    date: "Aug 2025",
  },
  {
    title: "Delivered SecBox — IoT Smart Delivery Graduation Project",
    detail:
      "Designed and built a secure, IoT-based delivery lock system with one-time password generation, presented at university level.",
    date: "May 2025",
  },
  {
    title: "SAP COOP Trainee — UGRP Project at NCGR",
    detail:
      "Gained enterprise integration experience on a live government project during a six-month cooperative training placement.",
    date: "Jun – Dec 2025",
  },
];

export const certifications: readonly Achievement[] = [
  {
    title: "SAP Certified Associate – Integration Developer",
    detail:
      "Validates ability to design and operate SAP Integration Suite flows in enterprise environments.",
    issuer: "SAP",
    date: "Nov 2025",
  },
  {
    title: "INE Junior Penetration Tester (eJPTv2)",
    detail:
      "Hands-on certification covering network penetration testing, exploitation, and professional reporting.",
    issuer: "INE",
    date: "Dec 2024",
  },
];

export const contactLinks: readonly ContactDetail[] = [
  {
    label: "Email",
    value: "nawaf.ma.alotaibi@gmail.com",
    href: "mailto:nawaf.ma.alotaibi@gmail.com",
    icon: "mail",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nawaf-alotaibi-160a762b9",
    href: "https://www.linkedin.com/in/nawaf-alotaibi-160a762b9",
    icon: "linkedin",
  },
  {
    label: "Phone",
    value: "+966 56 789 2341",
    href: "tel:+966567892341",
    icon: "phone",
  },
] as const;

export function featuredProjects(): readonly Project[] {
  return projects.filter((p) => p.featured);
}
