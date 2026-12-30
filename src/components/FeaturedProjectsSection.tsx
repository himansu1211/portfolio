import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { ProjectCardMedia } from "@/components/ProjectCardMedia";
import { ProjectLiveLink } from "@/components/ProjectLiveLink";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { FEATURED_PROJECTS } from "@/data/projects";

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#111318] py-20 text-white sm:py-24"
    >
      <FloatingTechBackground variant="dark" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            label="Featured Projects"
            title="Selected builds across full-stack web, APIs, and data tools."
            description="Six core projects with verified repository code, genuine interface screenshots, interactive live previews, and dedicated case studies."
            tone="dark"
          />
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={idx * 0.05}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#191C23]/95 backdrop-blur-sm transition-colors hover:border-[#647FEA]/60"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block border-b border-white/10 focus-visible:outline-none"
                aria-label={`View ${project.title} case study`}
              >
                <ProjectCardMedia
                  project={project}
                  sizes="(max-width: 768px) 100vw, 560px"
                  tone="dark"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#647FEA]">
                      {project.yearOrContext}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[#A1A6B3]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-xl font-semibold text-white">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#647FEA]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#A1A6B3]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#C8CDD8]">
                    {project.shortDescription}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#111318] px-2.5 py-1 font-mono text-[11px] text-[#C8CDD8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
                  <div className="flex flex-wrap items-center gap-4">
                    <ProjectLiveLink
                      project={project}
                      label="Live Preview"
                      className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#647FEA]"
                    />
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A1A6B3] transition-colors hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-[#647FEA] transition-colors hover:text-[#8974C9]"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
