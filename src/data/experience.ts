export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  status: string;
  location: string;
  summary: string;
  highlights: string[];
  projectSlug?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  credential: string;
  boardOrStream: string;
  periodOrYear?: string;
  result?: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  focusArea: string;
  description: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "skillme",
    role: "SDE / SWE Intern",
    organization: "SkillMe (Technical Engineering Internship)",
    period: "December 2026 – January 2027",
    status: "In Progress · Joined Dec 7, 2026",
    location: "Remote / Async (4-Week Engineering Sprint)",
    summary:
      "Building ShelfSpace, a layered Python and FastAPI library lending service focused on backend reliability, data persistence, concurrency safety, and automated CI.",
    highlights: [
      "Designed swappable in-memory and SQLite repositories with BEGIN IMMEDIATE transaction isolation to prevent concurrent double-checkout races.",
      "Implemented an OrderedDict-backed LRU search cache with invalidation metrics, O(1) set-deduplicated bulk catalog imports, and a per-IP token-bucket rate limiter.",
      "Added structured JSON request logging, /health and /stats diagnostics, and automated GitHub Actions CI running pytest, ruff, and strict mypy checks.",
    ],
    projectSlug: "shelfspace",
  },
  {
    id: "freelance",
    role: "Freelance Developer — Paid Client Projects",
    organization: "Independent Freelance Practice",
    period: "November – December 2025",
    status: "Delivered",
    location: "Remote",
    summary:
      "Delivered commissioned software for paying clients across desktop operations and web presence, handling requirements, implementation, and handoff.",
    highlights: [
      "Built a Python and Tkinter desktop restaurant management and billing system supporting menu item selection, quantity-based totals, tax/service-charge computation, and receipt generation.",
      "Designed, built, and delivered a web application for a travel-agency client.",
    ],
    projectSlug: "restaurant-management-system",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "quad-ai",
    institution: "Quad AI School of Technology and Management",
    location: "Bengaluru, India",
    credential: "B.Tech — Computer Science and Engineering (AI-ML)",
    boardOrStream: "Artificial Intelligence & Machine Learning",
    periodOrYear: "Batch of '30",
  },
  {
    id: "swarajya",
    institution: "Swarajya Senior Secondary School",
    location: "Alwar, Rajasthan",
    credential: "Class XII (Senior Secondary)",
    boardOrStream: "NWAC — North West Accreditation Commission",
    result: "78.6%",
  },
  {
    id: "dav",
    institution: "DAV Public School",
    location: "Berhampur, Odisha",
    credential: "Class X (Secondary)",
    boardOrStream: "CBSE",
    result: "82%",
  },
];

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Fundamentals",
    focusArea: "Infrastructure & Delivery",
    description:
      "Strengthening deployment workflows, CI/CD automation, container concepts, and cloud service architecture building on AWS and Azure foundational coursework.",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Concepts",
    focusArea: "Application Security",
    description:
      "Studying threat modeling, input validation, rate limiting, authentication boundaries, and secure API design.",
  },
  {
    id: "advanced-python",
    title: "Advanced Python & Backend Systems",
    focusArea: "Systems & Concurrency",
    description:
      "Deepening mastery of static typing (mypy), protocol-based architecture, SQLite/PostgreSQL concurrency, caching, and testable service boundaries.",
  },
  {
    id: "web3-icp",
    title: "Web3, Internet Computer & Blockchain",
    focusArea: "Exploring",
    description:
      "Investigating decentralised application patterns on the Internet Computer, token contract primitives, and NFT marketplace logic.",
  },
];
