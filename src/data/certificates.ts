export type CertificateCategory =
  | "All"
  | "Simulations & Hackathons"
  | "Web & Full Stack"
  | "Cloud, AI & Python";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, "All">;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  image?: string;
  details?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "deloitte-data-analytics",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia · Forage",
    category: "Simulations & Hackathons",
    issueDate: "October 13, 2026",
    credentialId: "6ace98ad47213a7a7545cec7",
    image: "/images/certificates/deloitte-data-analytics.webp",
    details:
      "Completed practical tasks in data analysis and forensic technology (Tableau dashboard and Excel data classification).",
  },
  {
    id: "tata-genai-data-analytics",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group · Forage",
    category: "Simulations & Hackathons",
    issueDate: "October 13, 2026",
    credentialId: "6ace8de447213a7a7543efaa",
    image: "/images/certificates/tata-genai-data-analytics.webp",
    details:
      "Exploratory data analysis, risk profiling, AI delinquency prediction proposal for Tata iQ Financial Services, and collections strategy storytelling.",
  },
  {
    id: "neo4j-graph-builder",
    title: "Neo4j Graph Builder: Build Sprint, Bengaluru",
    issuer: "hackFront India × Neo4j",
    category: "Simulations & Hackathons",
    issueDate: "November 2, 2026",
    credentialId: "oznxj0md4h85",
    image: "/images/certificates/neo4j-graph-builder-bengaluru.webp",
    details:
      "Participated on October 17, 2026 at Quad AI School of Technology and Management, exploring Graph + AI and Agent Memory.",
  },
  {
    id: "promptwars-quad-ai",
    title: "PromptWars × Quad AI Bangalore Hackathon",
    issuer: "Google for Developers · H2S · Quad AI",
    category: "Simulations & Hackathons",
    issueDate: "December 5, 2026",
    credentialId: "PW-BLR-0080",
    image: "/images/certificates/promptwars-quad-ai-bengaluru.webp",
    details:
      "One-day vibe-coding hackathon deploying a working AI prototype using Google Antigravity.",
  },
  {
    id: "hackerrank-nodejs",
    title: "Node.js (Intermediate)",
    issuer: "HackerRank",
    category: "Web & Full Stack",
    issueDate: "January 6, 2026",
    credentialId: "AD9F8675E63A",
    image: "/images/certificates/hackerrank-nodejs-intermediate.webp",
  },
  {
    id: "fcc-frontend-libraries",
    title: "Front End Development Libraries (~300 hours)",
    issuer: "freeCodeCamp",
    category: "Web & Full Stack",
    issueDate: "September 26, 2025",
    verifyUrl:
      "https://freecodecamp.org/certification/himansukumarsahu/front-end-development-libraries",
    image: "/images/certificates/freecodecamp-frontend-libraries.webp",
  },
  {
    id: "fcc-responsive-web-design",
    title: "Responsive Web Design (~300 hours)",
    issuer: "freeCodeCamp",
    category: "Web & Full Stack",
    issueDate: "September 26, 2025",
    verifyUrl:
      "https://freecodecamp.org/certification/fcc-5a5ba49f-521c-4b0e-a8bb-df78c363a92a/responsive-web-design",
    image: "/images/certificates/freecodecamp-responsive-web-design.webp",
  },
  {
    id: "microsoft-copilot-python",
    title: "Challenge Project — Build a Minigame with GitHub Copilot & Python",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 25, 2025",
    image: "/images/certificates/microsoft-copilot-python-minigame.webp",
  },
  {
    id: "simplilearn-genai-studio",
    title: "Introduction to Generative AI Studio (Powered by Google Cloud)",
    issuer: "Simplilearn SkillUP",
    category: "Cloud, AI & Python",
    issueDate: "December 22, 2025",
    credentialId: "9622137",
    image: "/images/certificates/simplilearn-google-cloud-genai-studio.webp",
  },
  {
    id: "intellipaat-aws",
    title: "AWS Certification Course",
    issuer: "Intellipaat Academy",
    category: "Cloud, AI & Python",
    issueDate: "December 16, 2025",
    credentialId: "31679-1654-306471",
    image: "/images/certificates/intellipaat-aws.webp",
  },
  {
    id: "intellipaat-python",
    title: "Python Certification Course",
    issuer: "Intellipaat Academy",
    category: "Cloud, AI & Python",
    issueDate: "December 16, 2025",
    credentialId: "31679-1543-306471",
    image: "/images/certificates/intellipaat-python.webp",
  },
  {
    id: "letsupgrade-react",
    title: "React Bootcamp",
    issuer: "LetsUpgrade · NSDC · GDG MAD",
    category: "Web & Full Stack",
    issueDate: "October 25, 2025",
    credentialId: "LUERJSSEPT125725",
    verifyUrl: "https://www.letsupgrade.in/verify",
    image: "/images/certificates/letsupgrade-react-bootcamp.webp",
  },
  {
    id: "letsupgrade-weather-app",
    title: "Build Weather App using APIs and JavaScript",
    issuer: "LetsUpgrade · NSDC · GDG MAD",
    category: "Web & Full Stack",
    issueDate: "September 27, 2025",
    credentialId: "LUEWAJUN125670",
    verifyUrl: "https://www.letsupgrade.in/verify",
    image: "/images/certificates/letsupgrade-weather-app-js.webp",
  },
  {
    id: "letsupgrade-prompt-engineering",
    title: "Prompt Engineering Bootcamp",
    issuer: "LetsUpgrade · NSDC · GDG MAD",
    category: "Cloud, AI & Python",
    issueDate: "September 27, 2025",
    credentialId: "LUEPESEPT125602",
    verifyUrl: "https://www.letsupgrade.in/verify",
    image: "/images/certificates/letsupgrade-prompt-engineering.webp",
  },
  {
    id: "letsupgrade-python",
    title: "Zero to Python Hero: Code Smart with AI",
    issuer: "LetsUpgrade · NSDC · GDG MAD",
    category: "Cloud, AI & Python",
    issueDate: "September 27, 2025",
    credentialId: "LUEPYTJUN1252369",
    verifyUrl: "https://www.letsupgrade.in/verify",
    image: "/images/certificates/letsupgrade-python-zero-to-hero.webp",
  },
  {
    id: "microsoft-intro-genai-agents",
    title: "Introduction to Generative AI and Agents",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 21, 2025",
    image: "/images/certificates/microsoft-intro-genai-agents.webp",
  },
  {
    id: "microsoft-explore-genai",
    title: "Explore Generative AI",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 21, 2025",
    image: "/images/certificates/microsoft-explore-genai.webp",
  },
  {
    id: "microsoft-explore-ai-basics",
    title: "Explore AI Basics",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 21, 2025",
    image: "/images/certificates/microsoft-explore-ai-basics.webp",
  },
  {
    id: "microsoft-benefits-cloud",
    title: "Describe the Benefits of Using Cloud Services",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 21, 2025",
    image: "/images/certificates/microsoft-benefits-cloud-services.webp",
  },
  {
    id: "microsoft-describe-cloud",
    title: "Describe Cloud Computing",
    issuer: "Microsoft",
    category: "Cloud, AI & Python",
    issueDate: "October 17, 2025",
    image: "/images/certificates/microsoft-describe-cloud-computing.webp",
  },
  {
    id: "hackerrank-javascript",
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    category: "Web & Full Stack",
    issueDate: "January 2026",
    details: "Listed on CV; certificate image pending upload.",
  },
  {
    id: "hackerrank-csharp",
    title: "C# (Basic)",
    issuer: "HackerRank",
    category: "Web & Full Stack",
    issueDate: "September 2026",
    details: "Listed on CV; certificate image pending upload.",
  },
  {
    id: "open-university-software-dev",
    title: "An Introduction to Software Development",
    issuer: "The Open University",
    category: "Cloud, AI & Python",
    issueDate: "February 2026",
    details: "Listed on CV; certificate image pending upload.",
  },
];
