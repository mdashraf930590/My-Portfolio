"use client";

import { useState } from "react";
import { Award, BadgeCheck, BookMarked, ChevronRight } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { LightboxModal } from "./LightboxModal";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 · Certifications & Training"
          title="Verified Credentials & Workshops"
          description="Technical certifications, industry internship credentials, and intensive workshops documented in my academic and professional record."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon =
              cert.type === "Workshop"
                ? BookMarked
                : cert.type === "Internship"
                ? BadgeCheck
                : Award;

            return (
              <ScrollReveal key={cert.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="w-full text-left glass-panel glass-panel-hover rounded-2xl p-6 h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-mono font-medium text-blue-700">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cert.type}</span>
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-slate-500">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {cert.details}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                    {cert.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-mono text-slate-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <LightboxModal
        open={activeCert !== null}
        onClose={() => setActiveCert(null)}
        title={activeCert?.title ?? ""}
        subtitle={activeCert ? `${activeCert.type} · ${activeCert.issuer}` : ""}
      >
        {activeCert && (
          <div className="space-y-5 text-sm text-slate-700">
            <p className="leading-relaxed">{activeCert.details}</p>
            <div>
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                Core Competencies Covered
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeCert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-800"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs font-mono text-slate-500 pt-3 border-t border-slate-200">
              Source: Verified in Md Ashraf&apos;s official curriculum vitae.
            </p>
          </div>
        )}
      </LightboxModal>
    </section>
  );
}
