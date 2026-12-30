import Link from "next/link";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-white/10 bg-[#111318] text-[#A1A6B3]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <span className="font-medium text-white">{PROFILE.name}</span>
          <span className="mx-2 text-white/25">·</span>
          <span>{PROFILE.location}</span>
          <span className="mx-2 text-white/25">·</span>
          <span>© {year}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/#projects" className="transition-colors hover:text-white">
            Projects
          </Link>
          <Link
            href="/#certificates"
            className="transition-colors hover:text-white"
          >
            Certificates
          </Link>
          <Link href="/resume" className="transition-colors hover:text-white">
            Resume
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
