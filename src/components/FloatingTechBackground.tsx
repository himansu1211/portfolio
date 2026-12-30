"use client";

import { motion, useReducedMotion } from "motion/react";

type TechKey =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "python"
  | "fastapi"
  | "tailwind"
  | "nodejs"
  | "firebase"
  | "postgres"
  | "git"
  | "terminal"
  | "html"
  | "docker";

interface FloatingBadge {
  tech: TechKey;
  label: string;
  top: string;
  left: string;
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  delay: number;
  hideOnSmall?: boolean;
}

function TechSvg({ tech }: { tech: TechKey }) {
  switch (tech) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9 16V8.5L16.5 18M15 8.5V13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <path
            d="M6.5 11.2H11.5M9 11.2V17.5M17.5 12.2C17 11.5 16 11.2 15.1 11.3C14 11.4 13.4 12.1 13.5 12.9C13.6 13.7 14.3 14.1 15.6 14.4C17 14.8 17.8 15.3 17.7 16.4C17.6 17.4 16.6 18 15.3 18C14.1 18 13.2 17.5 12.8 16.8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#FACC15" />
          <path
            d="M10.5 11V16.2C10.5 17.4 9.7 18 8.6 18C7.9 18 7.3 17.7 7 17.2M17.5 12.2C17 11.5 16.1 11.2 15.2 11.3C14.2 11.4 13.6 12 13.7 12.8C13.8 13.6 14.5 14 15.7 14.3C17 14.7 17.7 15.2 17.6 16.3C17.5 17.4 16.5 18 15.2 18C14.1 18 13.3 17.5 12.8 16.8"
            stroke="#111318"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 3C8.8 3 9 4.4 9 5.8V8H14.5V8.8H7.2C5.4 8.8 4 10 4 12.3C4 14.6 5.2 15.8 7 15.8H8.6V13.8C8.6 12 10 10.6 11.9 10.6H15.2C16.7 10.6 17.6 9.6 17.6 8.1V5.6C17.6 4.1 16.3 3 12 3Z"
            fill="#3B82F6"
          />
          <path
            d="M12 21C15.2 21 15 19.6 15 18.2V16H9.5V15.2H16.8C18.6 15.2 20 14 20 11.7C20 9.4 18.8 8.2 17 8.2H15.4V10.2C15.4 12 14 13.4 12.1 13.4H8.8C7.3 13.4 6.4 14.4 6.4 15.9V18.4C6.4 19.9 7.7 21 12 21Z"
            fill="#FACC15"
          />
          <circle cx="10.2" cy="5.5" r="0.8" fill="#FFFFFF" />
          <circle cx="13.8" cy="18.5" r="0.8" fill="#111318" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="12" cy="12" r="9.5" fill="#10B981" />
          <path
            d="M13 5.8L8.2 13H12L11 18.2L15.8 11H12L13 5.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M6.8 10.5C7.6 7.5 9.6 6.2 12.5 6.8C14.2 7.1 15.2 8.2 16.4 9C17.6 9.8 18.9 9.7 20 8.5C19.2 11.5 17.2 12.8 14.3 12.2C12.6 11.9 11.6 10.8 10.4 10C9.2 9.2 7.9 9.3 6.8 10.5ZM4 16C4.8 13 6.8 11.7 9.7 12.3C11.4 12.6 12.4 13.7 13.6 14.5C14.8 15.3 16.1 15.2 17.2 14C16.4 17 14.4 18.3 11.5 17.7C9.8 17.4 8.8 16.3 7.6 15.5C6.4 14.7 5.1 14.8 4 16Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="#4ADE80"
            strokeWidth="1.6"
            fill="#4ADE80"
            fillOpacity="0.16"
          />
          <path
            d="M9.2 14.5V9.5L14.8 14.5V9.5"
            stroke="#4ADE80"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M5.5 17.5L8.2 4.5L12.5 12.2L5.5 17.5Z" fill="#F59E0B" />
          <path d="M5.5 17.5L15.8 7.5L18.5 17.5L12 20.8L5.5 17.5Z" fill="#FBBF24" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#647FEA" strokeWidth="1.6" />
          <path
            d="M5 6.5V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V6.5"
            stroke="#647FEA"
            strokeWidth="1.6"
          />
          <path
            d="M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12"
            stroke="#647FEA"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="7" cy="6.5" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
          <circle cx="7" cy="17.5" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
          <circle cx="17" cy="10" r="2.2" stroke="#FB7185" strokeWidth="1.6" />
          <path
            d="M7 8.8V15.2M9.2 7.2C12.5 7.6 14 8.5 14.9 9.5"
            stroke="#FB7185"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "terminal":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="2.5"
            stroke="#A78BFA"
            strokeWidth="1.6"
          />
          <path
            d="M7 9.5L10.5 12L7 14.5M12.5 14.5H16.5"
            stroke="#A78BFA"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M9 8L4.5 12L9 16M15 8L19.5 12L15 16M13.2 6.5L10.8 17.5"
            stroke="#F97316"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M4 13.5H19.5C19.2 16.8 16.5 19 12.2 19C7.8 19 4.5 16.8 4 13.5Z"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <rect x="6" y="10" width="2.6" height="2.4" fill="#38BDF8" rx="0.4" />
          <rect x="9.5" y="10" width="2.6" height="2.4" fill="#38BDF8" rx="0.4" />
          <rect x="13" y="10" width="2.6" height="2.4" fill="#38BDF8" rx="0.4" />
          <rect x="9.5" y="6.8" width="2.6" height="2.4" fill="#38BDF8" rx="0.4" />
        </svg>
      );
  }
}

const HERO_BADGES: FloatingBadge[] = [
  { tech: "react", label: "React", top: "9%", left: "58%", dx: 10, dy: -14, rot: 4, duration: 7.5, delay: 0 },
  { tech: "nextjs", label: "Next.js", top: "14%", left: "86%", dx: -12, dy: 12, rot: -5, duration: 8.2, delay: 0.4, hideOnSmall: true },
  { tech: "typescript", label: "TypeScript", top: "7%", left: "38%", dx: 8, dy: 10, rot: -3, duration: 9, delay: 0.2, hideOnSmall: true },
  { tech: "python", label: "Python", top: "30%", left: "54%", dx: -10, dy: -12, rot: 5, duration: 7.8, delay: 0.8, hideOnSmall: true },
  { tech: "fastapi", label: "FastAPI", top: "48%", left: "91%", dx: -8, dy: 14, rot: -4, duration: 8.5, delay: 0.3 },
  { tech: "tailwind", label: "Tailwind", top: "68%", left: "55%", dx: 12, dy: -10, rot: 3, duration: 9.2, delay: 1.1, hideOnSmall: true },
  { tech: "nodejs", label: "Node.js", top: "82%", left: "88%", dx: -10, dy: -12, rot: -4, duration: 8.0, delay: 0.6 },
  { tech: "postgres", label: "SQLite / SQL", top: "84%", left: "44%", dx: 9, dy: 10, rot: 4, duration: 8.7, delay: 0.5, hideOnSmall: true },
  { tech: "firebase", label: "Firebase", top: "12%", left: "4%", dx: 8, dy: -10, rot: -4, duration: 9.5, delay: 0.9, hideOnSmall: true },
  { tech: "git", label: "Git", top: "86%", left: "6%", dx: -8, dy: 10, rot: 5, duration: 8.8, delay: 0.7, hideOnSmall: true },
  { tech: "javascript", label: "JS", top: "54%", left: "3%", dx: 6, dy: -12, rot: -3, duration: 9.1, delay: 1.3, hideOnSmall: true },
  { tech: "terminal", label: "CLI", top: "32%", left: "92%", dx: -7, dy: -10, rot: 4, duration: 8.4, delay: 0.2, hideOnSmall: true },
];

const DARK_BAND_BADGES: FloatingBadge[] = [
  { tech: "nextjs", label: "Next.js", top: "7%", left: "3%", dx: 8, dy: -10, rot: 3, duration: 8.5, delay: 0, hideOnSmall: true },
  { tech: "python", label: "Python", top: "12%", left: "91%", dx: -10, dy: 12, rot: -4, duration: 9.0, delay: 0.4 },
  { tech: "fastapi", label: "FastAPI", top: "48%", left: "2%", dx: 10, dy: 10, rot: 4, duration: 8.2, delay: 0.7, hideOnSmall: true },
  { tech: "react", label: "React", top: "52%", left: "93%", dx: -8, dy: -12, rot: -3, duration: 7.9, delay: 0.2, hideOnSmall: true },
  { tech: "typescript", label: "TypeScript", top: "85%", left: "4%", dx: 8, dy: -8, rot: -4, duration: 9.3, delay: 0.5, hideOnSmall: true },
  { tech: "docker", label: "Deploy", top: "86%", left: "90%", dx: -9, dy: 9, rot: 4, duration: 8.8, delay: 0.9 },
];

const LIGHT_BAND_BADGES: FloatingBadge[] = [
  { tech: "html", label: "HTML / CSS", top: "10%", left: "90%", dx: -10, dy: 12, rot: 4, duration: 9.0, delay: 0.1, hideOnSmall: true },
  { tech: "tailwind", label: "Tailwind", top: "14%", left: "3%", dx: 9, dy: -10, rot: -4, duration: 8.4, delay: 0.5, hideOnSmall: true },
  { tech: "python", label: "Python", top: "55%", left: "92%", dx: -8, dy: -11, rot: -3, duration: 8.7, delay: 0.3, hideOnSmall: true },
  { tech: "postgres", label: "PostgreSQL", top: "78%", left: "3%", dx: 10, dy: 8, rot: 3, duration: 9.2, delay: 0.8, hideOnSmall: true },
  { tech: "git", label: "GitHub", top: "82%", left: "89%", dx: -9, dy: -9, rot: 4, duration: 8.5, delay: 0.6, hideOnSmall: true },
];

interface FloatingTechBackgroundProps {
  variant?: "hero" | "dark" | "light";
  badges?: "hero" | "dark" | "light";
}

export function FloatingTechBackground({
  variant = "hero",
  badges,
}: FloatingTechBackgroundProps) {
  const reducedMotion = useReducedMotion();
  const isLight = variant === "light";
  const badgeSet =
    badges === "light" || (badges === undefined && isLight)
      ? LIGHT_BAND_BADGES
      : badges === "dark" || variant === "dark"
        ? DARK_BAND_BADGES
        : HERO_BADGES;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Grid / Dot texture */}
      <div
        className={`absolute inset-0 ${
          isLight ? "editorial-dots opacity-85" : "hero-grid"
        }`}
      />

      {/* Ambient gradient glow orbs */}
      {isLight ? (
        <>
          <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#647FEA]/[0.08] blur-3xl" />
          <div className="absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-[#8974C9]/[0.08] blur-3xl" />
        </>
      ) : (
        <>
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { x: [0, 24, -12, 0], y: [0, -18, 12, 0] }
            }
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#647FEA]/20 blur-3xl"
          />
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { x: [0, -22, 16, 0], y: [0, 16, -14, 0] }
            }
            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-28 right-1/6 h-[24rem] w-[24rem] rounded-full bg-[#8974C9]/20 blur-3xl"
          />
          {variant === "hero" && (
            <div className="absolute top-1/3 right-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          )}
        </>
      )}

      {/* Floating Tech Logo Badges */}
      {badgeSet.map((item) => (
        <motion.div
          key={`${variant}-${item.tech}-${item.top}-${item.left}`}
          style={{ top: item.top, left: item.left }}
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, item.dx, -item.dx * 0.5, 0],
                  y: [0, item.dy, -item.dy * 0.4, 0],
                  rotate: [0, item.rot, -item.rot * 0.6, 0],
                }
          }
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${
            item.hideOnSmall ? "hidden md:flex" : "flex"
          } items-center gap-2 rounded-xl border px-2.5 py-2 backdrop-blur-sm ${
            isLight
              ? "border-[#E5E4DF]/90 bg-white/75 text-[#17191E] opacity-70 shadow-sm"
              : "border-white/10 bg-[#191C23]/75 text-white opacity-60 shadow-lg"
          }`}
        >
          <TechSvg tech={item.tech} />
          <span className="font-mono text-[11px] font-medium tracking-tight opacity-85">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
