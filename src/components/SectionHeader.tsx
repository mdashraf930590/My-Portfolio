import { ScrollReveal } from "./ScrollReveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <ScrollReveal
      className={
        align === "center" ? "mx-auto max-w-2xl text-center mb-14" : "max-w-2xl mb-14"
      }
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-blue-600 mb-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-6 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
          {description}
        </p>
      ) : null}
    </ScrollReveal>
  );
}
