import { BookOpen, Compass, ShieldCheck, Server } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { LEARNING_TOPICS } from "@/data/experience";

const TOPIC_ICONS = [Server, ShieldCheck, BookOpen, Compass];

export function LearningSection() {
  return (
    <section
      id="learning"
      className="border-b border-[#E5E4DF] bg-[#F7F6F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="09"
            label="Currently Learning"
            title="Current focus areas beyond coursework."
            description="Continuous study across infrastructure, application security, deeper Python backend patterns, and Web3 concepts."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_TOPICS.map((topic, idx) => {
            const Icon = TOPIC_ICONS[idx % TOPIC_ICONS.length];
            return (
              <Reveal
                key={topic.id}
                delay={idx * 0.05}
                className="rounded-xl border border-[#E5E4DF] bg-white p-6 transition-colors hover:border-[#8974C9]/60"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E4DF] bg-[#F7F6F2] text-[#8974C9]">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-mono text-xs text-[#737780]">
                  {topic.focusArea}
                </p>
                <h3 className="mt-1 font-heading text-base font-semibold text-[#17191E]">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#737780]">
                  {topic.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
