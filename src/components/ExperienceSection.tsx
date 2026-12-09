import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 · Experience"
          title="Clinical AI Research & Industry Internships"
          description="Hands-on experience building predictive healthcare ML pipelines, thermal imaging diagnostics, and behavioral analytics systems."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-indigo-400/60 before:to-slate-200">
          {EXPERIENCES.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={idx * 0.1}>
              <article
                className={`relative glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 ${
                  exp.featured ? "border-blue-200 shadow-lg shadow-blue-900/5" : ""
                }`}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[33px] top-8 flex h-5 w-5 items-center justify-center rounded-full border ${
                    exp.featured
                      ? "bg-blue-50 border-blue-500 shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                      : "bg-white border-indigo-400"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.featured ? "bg-blue-600" : "bg-indigo-500"
                    }`}
                  />
                </span>

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {exp.featured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wider text-blue-700">
                          Healthcare AI · Clinical Collaboration
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                      {exp.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-700">
                      <span className="inline-flex items-center gap-2 font-semibold text-blue-700">
                        <Building2 className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                        {exp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-blue-600">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-blue-600 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-mono text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
