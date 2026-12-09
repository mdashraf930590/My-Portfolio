import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 · Education"
          title="Academic Foundation"
          description="Postgraduate and undergraduate engineering degrees specializing in Data Science, Artificial Intelligence, and Machine Learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => (
            <ScrollReveal key={edu.id} delay={idx * 0.1}>
              <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 text-blue-600">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-mono font-semibold text-emerald-700">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      CGPA: {edu.cgpa}
                    </span>
                  </div>

                  <div className="mt-5 space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-semibold text-blue-700">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>

                  <ul className="mt-5 pt-5 border-t border-slate-200/80 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
