"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Github, Linkedin, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "certificates", label: "Certificates", href: "/#certificates" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const updateActiveSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      let current: string = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#111318]/90 text-white backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition-colors hover:text-[#647FEA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#647FEA]/40 bg-[#191C23] font-heading text-xs font-bold text-[#647FEA]">
            HS
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
          <span className="sm:hidden">{PROFILE.shortName}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeId === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={isHome ? `#${item.id}` : item.href}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-white/10 font-medium text-white"
                      : "text-[#A1A6B3] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-[#A1A6B3] transition-colors hover:bg-white/10 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-md p-2 text-[#A1A6B3] transition-colors hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <Link
            href="/resume"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/resume"
                ? "border-[#647FEA] bg-[#647FEA] text-white"
                : "border-white/15 bg-[#191C23] text-white hover:border-[#647FEA]/60 hover:bg-[#647FEA]/15"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-md border border-white/15 bg-[#191C23] p-2 text-white transition-colors hover:border-white/30 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-white/10 bg-[#111318] px-5 py-4 lg:hidden"
        >
          <ul className="grid gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isHome && activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={isHome ? `#${item.id}` : item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-white/10 font-medium text-white"
                        : "text-[#C8CDD8] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#647FEA] px-3.5 py-2 text-sm font-medium text-white"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#191C23] px-3 py-2 text-sm text-[#C8CDD8]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#191C23] px-3 py-2 text-sm text-[#C8CDD8]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
