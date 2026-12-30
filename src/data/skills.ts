export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Component-driven interfaces, responsive layouts, type-safe UI state, and accessible styling.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap 5",
      "jQuery",
      "DOM Manipulation",
      "Flexbox",
      "CSS Grid",
      "React Hooks",
      "Responsive Design",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "RESTful APIs, server-side rendering, authentication flows, and typed Python/Node services.",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Flask",
      "EJS",
      "REST APIs",
      "Authentication",
      "NPM",
    ],
  },
  {
    id: "data",
    title: "Data Science & Visualisation",
    description:
      "Numerical computation, exploratory analysis, interactive charts, and forecasting models.",
    items: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Plotly",
      "Matplotlib",
      "Streamlit",
    ],
  },
  {
    id: "automation",
    title: "Automation & Scraping",
    description:
      "Automated browser workflows, structured HTML parsing, and scripted HTTP integrations.",
    items: ["Selenium", "Beautiful Soup", "Requests"],
  },
  {
    id: "databases",
    title: "Databases & Tools",
    description:
      "Relational persistence, BaaS tooling, modern build pipelines, and collaborative shipping.",
    items: [
      "SQL",
      "PostgreSQL",
      "SQLite",
      "Firebase",
      "Git",
      "GitHub",
      "Bash / Command Line",
      "Version Control",
      "Deployment",
      "Vite",
    ],
  },
  {
    id: "exploring",
    title: "Exploring",
    description:
      "Decentralised systems and protocol mechanics currently under active study.",
    items: [
      "Internet Computer Web3",
      "Blockchain Technology",
      "Token Contracts",
      "NFT Marketplace Logic",
    ],
  },
];
