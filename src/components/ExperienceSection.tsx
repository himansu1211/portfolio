import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCE } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#E5E4DF] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            label="Experience"
            title="Internship and freelance software delivery."
            description="Practical experience combining backend engineering sprints and commissioned client builds."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {EXPERIENCE.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E4DF] bg-[#F7F6F2]/60 p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#647FEA]/30 bg-[#647FEA]/10 px-3 py-1 font-mono text-xs font-medium text-[#445ed1]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {entry.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737780]">
                    <Calendar className="h-3.5 w-3.5" />
                    {entry.period}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-semibold text-[#17191E]">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#17191E]/80">
                  {entry.organization}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#737780]">
                  <MapPin className="h-3.5 w-3.5" />
                  {entry.location}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#737780]">
                  {entry.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E5E4DF] pt-4 text-sm text-[#17191E]/90">
                  {entry.highlights.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#647FEA]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {entry.projectSlug && (
                <div className="mt-6 border-t border-[#E5E4DF] pt-4">
                  <Link
                    href={`/projects/${entry.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#647FEA] transition-colors hover:text-[#8974C9]"
                  >
                    Inspect associated project case study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
