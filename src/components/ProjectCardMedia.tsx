import Image from "next/image";
import { Terminal } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardMediaProps {
  project: ProjectItem;
  sizes: string;
  tone?: "dark" | "light";
}

export function ProjectCardMedia({
  project,
  sizes,
  tone = "dark",
}: ProjectCardMediaProps) {
  if (project.screenshot) {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden ${
          tone === "dark" ? "bg-[#111318]" : "bg-[#F7F6F2]"
        }`}
      >
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] w-full flex-col justify-between bg-[#111318] p-5 text-white">
      <div className="flex items-center justify-between text-xs text-[#A1A6B3]">
        <span className="inline-flex items-center gap-1.5 font-mono text-[#647FEA]">
          <Terminal className="h-3.5 w-3.5" />
          Desktop GUI Application
        </span>
        <span className="font-mono">Python · Tkinter</span>
      </div>

      <div className="space-y-1.5">
        <p className="font-heading text-lg font-semibold text-white">
          Restaurant_Billing_System.py
        </p>
        <p className="text-xs leading-relaxed text-[#A1A6B3]">
          Local desktop interface with Drinks &amp; Food menu selection, quantity
          totals, tax &amp; service charge, receipt printout, and calculator.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {["Menu Grid", "Tax & Service", "Receipt", "Calculator"].map((part) => (
          <span
            key={part}
            className="rounded border border-white/15 bg-[#191C23] px-2 py-0.5 font-mono text-[11px] text-[#C8CDD8]"
          >
            {part}
          </span>
        ))}
      </div>
    </div>
  );
}
