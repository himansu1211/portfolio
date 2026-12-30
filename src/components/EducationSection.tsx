import { GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EDUCATION } from "@/data/experience";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[#E5E4DF] bg-[#F7F6F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            label="Education"
            title="Academic foundation in computer science and AI-ML."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <Reveal
              key={edu.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between rounded-xl border border-[#E5E4DF] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E4DF] bg-[#F7F6F2] text-[#647FEA]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  {edu.periodOrYear && (
                    <span className="font-mono text-xs font-medium text-[#737780]">
                      {edu.periodOrYear}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-[#17191E]">
                  {edu.institution}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#17191E]/85">
                  {edu.credential}
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[#737780]">
                  {edu.boardOrStream}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5E4DF] pt-3.5 text-xs">
                <span className="inline-flex items-center gap-1 text-[#737780]">
                  <MapPin className="h-3.5 w-3.5" />
                  {edu.location}
                </span>
                {edu.result && (
                  <span className="rounded bg-[#647FEA]/10 px-2 py-0.5 font-mono font-semibold text-[#445ed1]">
                    {edu.result}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
