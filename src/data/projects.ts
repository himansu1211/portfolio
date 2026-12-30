export type ProjectCategory =
  | "Web Apps"
  | "Python"
  | "Productivity"
  | "Experiments";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  featured: boolean;
  category: ProjectCategory;
  shortDescription: string;
  overview: string;
  architectureHighlights: string[];
  stack: string[];
  liveUrl: string;
  isInternalDemo?: boolean;
  liveNote?: string;
  githubUrl: string;
  screenshot?: {
    src: string;
    alt: string;
  };
  secondaryScreenshot?: {
    src: string;
    alt: string;
  };
  yearOrContext: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "bhraman-sarthi",
    title: "Bhraman Sarthi",
    subtitle: "Deadline-Aware Multimodal India Travel Planner",
    featured: true,
    category: "Web Apps",
    shortDescription:
      "Multimodal travel planner for Indian journeys across flights, trains, and intercity buses with arrival buffers, disruption simulations, and direct booking links.",
    overview:
      "Bhraman Sarthi brings Indian flights, trains, intercity buses, and mixed-mode itineraries together in one comparison flow. Built with Next.js 16 and TypeScript, it pairs India-wide corridor data with deadline confidence evaluation and an MCP server interface.",
    architectureHighlights: [
      "Covers 8,966+ railway stations, 121+ commercial airports, and major intercity bus corridors across India.",
      "Supports Direct Only filtering, speed/cost sorting, and arrival cutoff buffer evaluation with confidence ratings.",
      "Includes a disruption simulator (+30m, +60m, +120m, +180m) to stress-test connection survival and alternate routes.",
      "Exposes deep booking search links across operators and includes an MCP server entrypoint built with @modelcontextprotocol/sdk and Zod.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "MCP SDK",
      "Zod",
    ],
    liveUrl: "https://bhramansarthii.netlify.app/",
    githubUrl: "https://github.com/himansu1211/BHRAMAN-SARTHI.git",
    screenshot: {
      src: "/images/projects/bhraman-sarthi.webp",
      alt: "Bhraman Sarthi home interface showing India multimodal travel search across flight, train, and bus",
    },
    secondaryScreenshot: {
      src: "/images/projects/bhraman-sarthi-results.webp",
      alt: "Bhraman Sarthi live route comparison results for Bengaluru to New Delhi",
    },
    yearOrContext: "Featured Web Platform",
  },
  {
    slug: "shelfspace",
    title: "ShelfSpace",
    subtitle: "Layered Python Library Lending Service & FastAPI Backend",
    featured: true,
    category: "Python",
    shortDescription:
      "Production-style Python library lending service with swappable SQLite persistence, concurrency-safe checkout, LRU search cache, rate limiting, and GitHub Actions CI.",
    overview:
      "Developed during the SkillMe SDE/SWE engineering internship sprint, ShelfSpace emphasizes clean layered domain architecture, strict static typing, database transaction safety, and automated test coverage.",
    architectureHighlights: [
      "Separates domain dataclasses (Book, Copy, Loan) and repository Protocols from in-memory and SQLite storage backends.",
      "Enforces concurrency-safe checkouts using SQLite WAL mode, partial unique active-loan indexes, and BEGIN IMMEDIATE transactions.",
      "Implements a thread-safe OrderedDict LRU search cache, O(1) set-deduplicated bulk catalog imports, and per-IP token-bucket rate limiting on POST /checkout.",
      "Verified with 49 automated pytest cases, Ruff lint checks, strict mypy across 14 source files, and GitHub Actions CI on Python 3.11 and 3.12.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "pytest",
      "Ruff",
      "mypy",
      "GitHub Actions",
    ],
    liveUrl: "/demos/shelfspace",
    isInternalDemo: true,
    liveNote: "Interactive browser simulation of repository FastAPI endpoints & verified outputs.",
    githubUrl: "https://github.com/himansu1211/shelfspace-library-service.git",
    screenshot: {
      src: "/images/projects/shelfspace.webp",
      alt: "ShelfSpace Week 4 output demonstrating O(1) bulk import, health check, and token-bucket rate limiting",
    },
    secondaryScreenshot: {
      src: "/images/projects/shelfspace-ci.webp",
      alt: "ShelfSpace pytest, Ruff, and strict mypy passing output across 49 test items",
    },
    yearOrContext: "SkillMe Internship · Dec 2026 – Jan 2027",
  },
  {
    slug: "vesta-messenger",
    title: "Vesta Messenger",
    subtitle: "Real-Time Messaging Platform",
    featured: true,
    category: "Web Apps",
    shortDescription:
      "Real-time messaging web app with one-to-one chat, group conversations, email user lookup, and one-tap Google authentication backed by Cloud Firestore.",
    overview:
      "Vesta Messenger delivers real-time one-on-one messaging and custom group rooms in a responsive single-pane mobile and desktop chat layout powered by React, Firebase Authentication, and Cloud Firestore.",
    architectureHighlights: [
      "Real-time message sync and room state powered by Cloud Firestore.",
      "Google Authentication via Firebase Auth plus email-based user discovery in the search bar.",
      "Fluid transitions and responsive single-pane chat navigation built with Framer Motion and Tailwind CSS.",
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Firebase Auth",
      "Cloud Firestore",
    ],
    liveUrl: "https://vesta-chat.netlify.app/",
    githubUrl: "https://github.com/himansu1211/Vesta-Messager.git",
    screenshot: {
      src: "/images/projects/vesta-messenger.webp",
      alt: "Vesta Messenger sign-in interface with Google authentication",
    },
    yearOrContext: "Real-Time Communication",
  },
  {
    slug: "enerlytics",
    title: "ENERLYTICS",
    subtitle: "Solar & Wind Energy Advisory Platform for India",
    featured: true,
    category: "Python",
    shortDescription:
      "Indian renewable energy advisory dashboard converting climate datasets into solar/wind capacity sizing, ROI payback estimates, and downloadable PDF & EPW reports.",
    overview:
      "ENERLYTICS transforms multi-decade climate datasets into practical solar and wind yield assessments, state-level net-metering financial projections, and site installation advice tailored to Indian PIN codes.",
    architectureHighlights: [
      "Interactive Streamlit dashboard featuring Explorer, Comparison, System Sizer, ROI Analysis, and About views.",
      "Instant Indian PIN code mapping, solar (0–50 kW) and wind (0–20 kW) sliders, and Perez irradiance model toggle.",
      "Generates downloadable PDF site reports with ReportLab and 8,760-hour EPW weather files alongside Plotly visualizations.",
      "Includes unit test modules with pytest, Ruff, and mypy checks in the repository.",
    ],
    stack: [
      "Python",
      "Streamlit",
      "NumPy",
      "Pandas",
      "SciPy",
      "Plotly",
      "pvlib",
      "ReportLab",
    ],
    liveUrl: "https://enerlyticsenergy.streamlit.app/",
    githubUrl: "https://github.com/himansu1211/ENERLYTICS.git",
    screenshot: {
      src: "/images/projects/enerlytics.webp",
      alt: "ENERLYTICS Streamlit dashboard displaying New Delhi solar energy potential KPIs and irradiance heatmap",
    },
    yearOrContext: "Data & Climate Engineering",
  },
  {
    slug: "draft-forge",
    title: "DraftForge",
    subtitle: "Offline-First Notes & Productivity Suite",
    featured: true,
    category: "Productivity",
    shortDescription:
      "Offline-first workspace for rich notes, drag-and-drop task management, and PDF/image export persisted locally with IndexedDB.",
    overview:
      "DraftForge combines note-taking, todo tracking, and client-side document export in a responsive workspace that persists data completely offline in browser IndexedDB storage.",
    architectureHighlights: [
      "Offline local persistence powered by IndexedDB (idb) with no backend dependency required.",
      "Rich note creation with image attachments, full-text filtering, clipboard copy, and PDF/image exports via jsPDF and html-to-image.",
      "Task workspace supporting completion tracking and reordering alongside accessible Radix/ShadCN UI primitives.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "IndexedDB",
      "Vite",
    ],
    liveUrl: "https://draft-forge.netlify.app/",
    githubUrl: "https://github.com/himansu1211/DraftForge.git",
    screenshot: {
      src: "/images/projects/draft-forge.webp",
      alt: "DraftForge workspace showing sidebar navigation for Tasks, Notes, and PDF Export",
    },
    yearOrContext: "Offline Productivity App",
  },
  {
    slug: "luxe-travels",
    title: "LUXE — Bespoke Travels",
    subtitle: "Luxury Travel Portal & FastAPI Booking Backend",
    featured: true,
    category: "Web Apps",
    shortDescription:
      "Editorial travel portal combining Framer Motion, Three.js interactive visuals, multi-currency pricing, and a FastAPI + SQLite booking service.",
    overview:
      "LUXE pairs an editorial onyx-and-gold frontend experience built with React, Framer Motion, and React Three Fiber with a Python FastAPI and SQLite backend for validating and storing booking inquiries.",
    architectureHighlights: [
      "Interactive hero canvas built with Three.js and React Three Fiber alongside Framer Motion transitions.",
      "VIP service tiers and global destination views with dynamic USD, EUR, and INR currency switching.",
      "FastAPI + SQLAlchemy backend validating traveler details, phone numbers, and booking records in SQLite.",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Python",
      "FastAPI",
      "SQLite",
    ],
    liveUrl: "https://luxurytravel-luxe.netlify.app/",
    githubUrl: "https://github.com/himansu1211/LUXE-Bespoke-Travels.git",
    screenshot: {
      src: "/images/projects/luxe-travels.webp",
      alt: "LUXE Bespoke Travel Portal landing hero with editorial serif typography on dark canvas",
    },
    yearOrContext: "Full-Stack Web Experience",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Daily Income & Expense Dashboard",
    featured: false,
    category: "Productivity",
    shortDescription:
      "Web finance tracker for logging daily income and expenses, breaking down spending with Chart.js, authenticating via Firebase, and exporting PNG summaries.",
    overview:
      "Built with vanilla HTML5, CSS3, and ES6+ JavaScript, Daily Expense Tracker helps users record income and expenses, compute real-time savings, visualize category breakdowns, and export snapshots as PNG images.",
    architectureHighlights: [
      "Real-time income, expense, savings, and highest-spend category calculations.",
      "Interactive Chart.js breakdown and PNG export powered by html2canvas.",
      "Optional Google sign-in through Firebase Auth paired with browser LocalStorage persistence.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Firebase Auth", "Chart.js"],
    liveUrl: "https://himansu-expensetracker.vercel.app/",
    githubUrl: "https://github.com/himansu1211/expensetracker.git",
    screenshot: {
      src: "/images/projects/expense-tracker.webp",
      alt: "Daily Expense Tracker UI showing income, expense cards, and summary breakdown",
    },
    yearOrContext: "Personal Finance Tool",
  },
  {
    slug: "inked-blogs",
    title: "Inked-Blogs",
    subtitle: "Community Writing & Publishing Platform",
    featured: false,
    category: "Web Apps",
    shortDescription:
      "React and Firebase blogging application supporting authentication, rich post publishing, likes, comments, infinite scroll, and shareable post image export.",
    overview:
      "Inked is a clean publishing platform built with React, Vite, Tailwind CSS v4, and Firebase (Auth, Firestore, and Storage) that lets authors sign in, publish stories, engage via likes and comments, and download posts as images.",
    architectureHighlights: [
      "Firebase Authentication, Firestore post feeds, and Storage profile media uploads.",
      "Infinite scroll feed, likes/comments engagement, and blog-to-image download via html-to-image.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Firebase", "React Router"],
    liveUrl: "https://blogs-inked.netlify.app/",
    githubUrl: "https://github.com/himansu1211/Inked-Blogs.git",
    screenshot: {
      src: "/images/projects/inked-blogs.webp",
      alt: "INKED blog platform showing published posts and navigation bar",
    },
    yearOrContext: "Content & Social Web App",
  },
  {
    slug: "billkaro",
    title: "BillKaro — Restaurant Billing System",
    subtitle: "Responsive Web POS & Receipt App",
    featured: false,
    category: "Web Apps",
    shortDescription:
      "Browser-based restaurant billing and menu management application with worker login, interactive order cart, printable receipts, and sales tracking.",
    overview:
      "BillKaro translates restaurant counter billing workflows to a responsive React and Vite web application featuring menu administration, order cart management, printable itemized receipts, and local sales summaries.",
    architectureHighlights: [
      "Dedicated views for Worker Login, Counter, Billing, Menu Management, and Sales Summary.",
      "Persistent local storage state and printable receipt layout components.",
    ],
    stack: ["React", "Vite", "React Router", "JavaScript", "CSS3"],
    liveUrl: "https://biilkaro-restrobills.netlify.app/",
    githubUrl: "https://github.com/himansu1211/Restaurant-Billing-System.git",
    screenshot: {
      src: "/images/projects/billkaro.webp",
      alt: "BillKaro Restaurant Billing System splash interface",
    },
    yearOrContext: "Operations Web App",
  },
  {
    slug: "pdf-maker",
    title: "Simple PDF Maker",
    subtitle: "Image-to-PDF Converter",
    featured: false,
    category: "Python",
    shortDescription:
      "Privacy-focused Streamlit utility that merges multiple uploaded JPG or PNG images into a single downloadable PDF document entirely in memory.",
    overview:
      "Simple PDF Maker streamlines merging multi-page photo scans into a single PDF using Python, Streamlit, and img2pdf without writing uploaded images permanently to disk.",
    architectureHighlights: [
      "In-memory conversion of multi-image uploads (JPG/JPEG/PNG) via img2pdf.",
      "Image preview thumbnails, custom output filename input, and Vercel serverless entry handler.",
    ],
    stack: ["Python", "Streamlit", "img2pdf"],
    liveUrl: "https://pdf-makergit-5qz4du7ihg5eqckfzfpxep.streamlit.app/",
    liveNote: "Hosted on Streamlit Community Cloud (may require cold-start wake-up).",
    githubUrl: "https://github.com/himansu1211/Pdf-Maker.git",
    screenshot: {
      src: "/images/projects/pdf-maker.webp",
      alt: "Simple PDF Maker interface showing drag-and-drop image upload dropzone",
    },
    yearOrContext: "Python Utility",
  },
  {
    slug: "restaurant-management-system",
    title: "Restaurant Management System",
    subtitle: "Desktop Billing & Receipt GUI (Freelance Client Project)",
    featured: false,
    category: "Python",
    shortDescription:
      "Python and Tkinter desktop application built for a paying client, handling menu selection, quantities, subtotals, tax/service charges, receipts, and an integrated calculator.",
    overview:
      "Built as a standalone local desktop GUI in Python and Tkinter during November–December 2025 freelance work, providing counter staff with fast menu selection, automatic tax and service-charge calculations, itemized receipt generation, and reset controls.",
    architectureHighlights: [
      "16-item categorized Drinks and Food menu grid with checkbox activation and quantity entry validation.",
      "Computes drink/food subtotals, paid tax, service charge, and total cost with unique order reference receipts.",
      "Includes a built-in arithmetic calculator panel and one-click full form reset.",
    ],
    stack: ["Python", "Tkinter"],
    liveUrl: "/demos/restaurant-billing",
    isInternalDemo: true,
    liveNote: "Interactive browser simulation of the local Python/Tkinter desktop GUI.",
    githubUrl: "https://github.com/himansu1211/Restaurant-Management-System.git",
    yearOrContext: "Freelance Client Build · Nov – Dec 2025",
  },
  {
    slug: "chess-master",
    title: "Chess Master",
    subtitle: "Offline Chess Engine & Five-Level AI",
    featured: false,
    category: "Experiments",
    shortDescription:
      "Zero-dependency browser chess application implementing full chess rules, move hints, undo/redo history, sound effects, and a five-tier minimax AI opponent.",
    overview:
      "Chess Master implements custom legal move generation, game-state validation, move history navigation, and a five-level AI search engine using minimax with alpha-beta pruning in vanilla JavaScript.",
    architectureHighlights: [
      "Modular separation across chess-engine.js, ai-engine.js, sound.js, and app.js.",
      "Five AI difficulty tiers from Novice to Master using minimax search with alpha-beta pruning.",
      "Supports move hints, undo/redo/back navigation, captured piece tracking, and light/dark theme switching.",
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Minimax Alpha-Beta"],
    liveUrl: "/demos/chess/index.html",
    isInternalDemo: true,
    githubUrl: "https://github.com/himansu1211/Chess",
    screenshot: {
      src: "/images/projects/chess-master.webp",
      alt: "Chess Master board interface with AI difficulty selector, hint button, and move history",
    },
    yearOrContext: "Algorithms & Game Logic",
  },
  {
    slug: "flappy-bird",
    title: "Flappy Bird (SVG Edition)",
    subtitle: "Canvas Arcade Recreation",
    featured: false,
    category: "Experiments",
    shortDescription:
      "Browser arcade recreation built with HTML5 Canvas, parallax scrolling clouds, selectable bird skins, progressive difficulty scaling, and LocalStorage high scores.",
    overview:
      "A crisp browser game recreation featuring custom vector-style bird skins (Phoenix, Blue Jay, Goldie), parallax clouds, 3-second start countdown, progressive pipe speed/gap tuning, and LocalStorage high-score persistence.",
    architectureHighlights: [
      "HTML5 Canvas physics loop with gravity, flap velocity, collision detection, and particle effects.",
      "Selectable bird skins, keyboard/mouse controls, and persistent high score via LocalStorage.",
    ],
    stack: ["HTML5 Canvas", "CSS3", "JavaScript", "LocalStorage"],
    liveUrl: "https://himansu-flappybird.vercel.app/",
    githubUrl: "https://github.com/himansu1211/Flappy-Bird.git",
    screenshot: {
      src: "/images/projects/flappy-bird.webp",
      alt: "Flappy Bird browser game screen showing selectable Phoenix bird skin",
    },
    yearOrContext: "Interactive Canvas Experiment",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const MORE_PROJECTS = PROJECTS.filter((p) => !p.featured);
