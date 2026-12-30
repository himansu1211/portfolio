interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  tone = "light",
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 text-sm font-medium">
        <span className="font-mono text-[#647FEA]">{index}</span>
        <span
          className={`h-px w-6 ${isDark ? "bg-white/20" : "bg-[#E5E4DF]"}`}
          aria-hidden="true"
        />
        <span className={isDark ? "text-[#A1A6B3]" : "text-[#737780]"}>
          {label}
        </span>
      </div>
      <h2
        className={`mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-[#17191E]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? "text-[#A1A6B3]" : "text-[#737780]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
