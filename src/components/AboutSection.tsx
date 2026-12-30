import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#E5E4DF] bg-[#F7F6F2] py-20 sm:py-24"
    >
      <FloatingTechBackground variant="light" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            label="About"
            title="Engineering practical software across frontend and backend."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="space-y-5 lg:col-span-7" delay={0.05}>
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#17191E]/90 sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-5" delay={0.1}>
            {PROFILE.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-[#E5E4DF] bg-white p-5 transition-colors hover:border-[#647FEA]/50"
              >
                <p className="font-mono text-xs font-medium text-[#737780]">
                  {fact.label}
                </p>
                <p className="mt-1.5 font-heading text-base font-semibold text-[#17191E]">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#737780]">
                  {fact.detail}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
