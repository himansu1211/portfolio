export const PROFILE = {
  name: "Himansu Kumar Sahu",
  shortName: "Himansu Sahu",
  headline: "Full Stack Developer",
  secondaryTitles: [
    "Software Developer",
    "Independent Project Builder",
    "Python Developer",
  ],
  location: "Bengaluru, India",
  email: "himansuk1211@gmail.com",
  mailto: "mailto:himansuk1211@gmail.com",
  github: "https://github.com/himansu1211",
  githubHandle: "himansu1211",
  linkedin: "https://www.linkedin.com/in/himansu-kumar-sahu-377916334/",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://himansu-portfolioweb.vercel.app",
  portrait: {
    src: "/images/profile/himansu-portfolio-portrait-4x5.jpg",
    alt: "Portrait of Himansu Kumar Sahu wearing a navy suit and tie",
    width: 593,
    height: 742,
  },
  heroSummary:
    "Full-stack developer and B.Tech CSE (AI-ML) student building practical digital products with thoughtful interfaces and reliable backend systems.",
  aboutParagraphs: [
    "I am a B.Tech Computer Science and Engineering (AI-ML) student at Quad AI School of Technology and Management, Bengaluru (Batch of '30), focused on building clean, dependable web applications and backend services.",
    "Across frontend interfaces and Python or Node.js backends, I enjoy taking ideas from architecture and data modelling through testing, deployment, and refinement. Alongside academic work, I have built independent client systems and contributed to production-style engineering sprints.",
    "I am open to software engineering internships and selective freelance builds where I can contribute practical full-stack execution and continue growing alongside experienced teams.",
  ],
  quickFacts: [
    {
      label: "Degree",
      value: "B.Tech CSE (AI-ML)",
      detail: "Quad AI School of Technology and Management · Batch of '30",
    },
    {
      label: "Internship",
      value: "SkillMe · SDE / SWE Intern",
      detail: "4-week remote engineering sprint · Dec 2026 – Jan 2027",
    },
    {
      label: "Freelance",
      value: "Paid Client Projects",
      detail: "Desktop billing & travel web builds · Nov – Dec 2025",
    },
    {
      label: "Location",
      value: "Bengaluru, India",
      detail: "Open to internships & remote collaboration",
    },
  ],
} as const;
