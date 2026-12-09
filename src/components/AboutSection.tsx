import { Cpu, Layers, Stethoscope } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

const PILLAR_ICONS = [Stethoscope, Cpu, Layers];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 · About"
          title="Engineering Applied AI with Research Rigor"
          description="Focused on turning complex clinical, genomic, and spatio-temporal data into reliable, explainable software systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <ScrollReveal className="lg:col-span-7 space-y-5">
            <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="space-y-4 text-slate-600 leading-relaxed text-[15px] sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>

          {/* 3 Strategic Focus Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <ScrollReveal key={pillar.title} delay={idx * 0.08}>
                  <div className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
