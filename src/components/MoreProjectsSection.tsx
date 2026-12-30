"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, FolderGit2, Github } from "lucide-react";
import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { ProjectCardMedia } from "@/components/ProjectCardMedia";
import { ProjectLiveLink } from "@/components/ProjectLiveLink";
import { MORE_PROJECTS, type ProjectCategory } from "@/data/projects";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Web Apps",
  "Python",
  "Productivity",
  "Experiments",
];

export function MoreProjectsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<"All" | ProjectCategory>(
    "All"
  );

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#more-projects") {
        setIsOpen(true);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const visibleProjects =
    selectedFilter === "All"
      ? MORE_PROJECTS
      : MORE_PROJECTS.filter((project) => project.category === selectedFilter);

  return (
    <section
      id="more-projects"
      className="relative overflow-hidden border-b border-[#E5E4DF] bg-[#F7F6F2] py-14 sm:py-16"
    >
      <FloatingTechBackground variant="light" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Compact Click-and-See Toggle Bar */}
        <div className="rounded-2xl border border-[#E5E4DF] bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-sm font-medium">
                <span className="font-mono text-[#647FEA]">05</span>
                <span className="h-px w-6 bg-[#E5E4DF]" aria-hidden="true" />
                <span className="text-[#737780]">Additional Projects</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#17191E] sm:text-3xl">
                More builds, utilities &amp; browser experiments ({MORE_PROJECTS.length})
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#737780]">
                Kept tucked away so the featured work stays in focus—click below to
                explore smaller web apps, Python tools, and interactive games with live previews.
              </p>

              {!isOpen && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {MORE_PROJECTS.map((project) => (
                    <li
                      key={project.slug}
                      className="rounded-md border border-[#E5E4DF] bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-[#17191E]/80"
                    >
                      {project.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="more-projects-gallery"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 self-start rounded-xl bg-[#111318] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#647FEA] lg:self-center"
            >
              <FolderGit2 className="h-4 w-4 text-[#647FEA] transition-colors group-hover:text-white" />
              <span>
                {isOpen
                  ? "Hide Additional Projects"
                  : `Click to View ${MORE_PROJECTS.length} More Projects`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Collapsible Filterable Gallery */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="more-projects-gallery"
              key="more-projects-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-8">
                <div
                  role="tablist"
                  aria-label="Filter additional projects by category"
                  className="flex flex-wrap gap-2"
                >
                  {FILTERS.map((filter) => {
                    const active = selectedFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedFilter(filter)}
                        className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                          active
                            ? "border-[#17191E] bg-[#17191E] text-white"
                            : "border-[#E5E4DF] bg-white text-[#737780] hover:border-[#647FEA] hover:text-[#17191E]"
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {visibleProjects.map((project) => (
                    <article
                      key={project.slug}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E4DF] bg-white transition-colors hover:border-[#647FEA]/60"
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="block border-b border-[#E5E4DF]"
                        aria-label={`View ${project.title} details`}
                      >
                        <ProjectCardMedia
                          project={project}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                          tone="light"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono text-[#647FEA]">
                              {project.category}
                            </span>
                            <span className="text-[#737780]">
                              {project.yearOrContext}
                            </span>
                          </div>

                          <h3 className="mt-2 font-heading text-lg font-semibold text-[#17191E]">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="transition-colors hover:text-[#647FEA]"
                            >
                              {project.title}
                            </Link>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#737780]">
                            {project.shortDescription}
                          </p>

                          <ul className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <li
                                key={tech}
                                className="rounded border border-[#E5E4DF] bg-[#F7F6F2] px-2 py-0.5 font-mono text-[11px] text-[#17191E]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E4DF] pt-3.5 text-sm">
                          <div className="flex items-center gap-3.5">
                            <ProjectLiveLink
                              project={project}
                              label="Live Preview"
                              className="inline-flex items-center gap-1 font-medium text-[#17191E] transition-colors hover:text-[#647FEA]"
                            />
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#737780] transition-colors hover:text-[#17191E]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                            </a>
                          </div>

                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1 font-medium text-[#647FEA] transition-colors hover:text-[#8974C9]"
                          >
                            Details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
