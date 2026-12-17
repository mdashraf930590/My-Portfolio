"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  Maximize2,
  Mic,
  Users,
} from "lucide-react";
import { ACCEPTED_PUBLICATION, PUBLICATION } from "@/data/portfolio";
import { LightboxModal } from "./LightboxModal";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

type PreviewItem = {
  title: string;
  subtitle: string;
  src: string;
  aspect: string;
} | null;

export function PublicationsSection() {
  const [preview, setPreview] = useState<PreviewItem>(null);

  return (
    <section id="publications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 · Publications & Research"
          title="Peer-Reviewed Conference Research"
          description="Accepted and presented research spanning age-controlled speech representation evaluation for Parkinson's disease and GNN-based spatio-temporal forecasting."
        />

        <div className="space-y-10">
          {/* Featured Accepted Publication: BRAINCON 2027, Springer */}
          <ScrollReveal>
            <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-mono font-medium text-blue-700">
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ACCEPTED_PUBLICATION.shortVenue}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-mono font-medium text-emerald-700">
                      {ACCEPTED_PUBLICATION.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    &ldquo;{ACCEPTED_PUBLICATION.title}&rdquo;
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {ACCEPTED_PUBLICATION.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {ACCEPTED_PUBLICATION.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-mono text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Award className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Conference &amp; Publisher
                      </p>
                      <p className="font-semibold text-slate-900">
                        {ACCEPTED_PUBLICATION.venue}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 pt-2 border-t border-slate-200">
                    <MapPin className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Host Institution
                      </p>
                      <p className="text-slate-700">{ACCEPTED_PUBLICATION.host}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Presented Publication & Editorial Gallery: IC2E3-2026 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Paper Citation & Research Summary */}
            <ScrollReveal className="lg:col-span-5">
              <article className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-[11px] font-mono font-medium text-indigo-700">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PUBLICATION.shortVenue}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-mono font-medium text-emerald-700">
                    Presented Paper
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    &ldquo;{PUBLICATION.title}&rdquo;
                  </h3>
                  <p className="mt-3 text-sm text-slate-700 font-medium flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                    <span>Authors: {PUBLICATION.authors}</span>
                  </p>
                </div>

                <div className="space-y-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <Award className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{PUBLICATION.conference}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <MapPin className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                    <span>{PUBLICATION.host}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Calendar className="h-4 w-4 text-blue-600 shrink-0" aria-hidden="true" />
                    <span>{PUBLICATION.date}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 font-mono text-[11px] text-slate-500">
                    Certificate ID: {PUBLICATION.certificateId}
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {PUBLICATION.summary}
                </p>

                <ul className="space-y-2">
                  {PUBLICATION.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href={PUBLICATION.certificatePdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-blue-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs transition-all"
                  >
                    <FileText className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    <span>Open Official Certificate (PDF)</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ScrollReveal>

            {/* Right Column: Editorial Gallery (Award Photo + Readable Certificate) */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              {/* Prominent Award / Presentation Photograph */}
              <ScrollReveal delay={0.08}>
                <figure className="glass-panel glass-panel-hover rounded-3xl p-4 sm:p-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 group">
                    <Image
                      src={PUBLICATION.awardPhotoPath}
                      alt="Md Ashraf receiving the IC2E3-2026 research presentation certificate at NIT Uttarakhand"
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          title: "IC2E3-2026 Certificate Presentation — NIT Uttarakhand",
                          subtitle:
                            "Md Ashraf receiving the Certificate of Participation for presenting GNN traffic congestion forecasting research.",
                          src: PUBLICATION.awardPhotoPath,
                          aspect: "aspect-[4/3]",
                        })
                      }
                      aria-label="Expand conference presentation photograph"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 backdrop-blur-md shadow-sm transition-colors"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>Expand Photo</span>
                    </button>
                  </div>
                  <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Conference Recognition &amp; Certificate Award
                      </p>
                      <p className="text-xs text-slate-600">
                        4th IC2E3-2026 · NIT Uttarakhand, India (May 2026)
                      </p>
                    </div>
                    <span className="rounded-md bg-blue-50 border border-blue-200 px-2.5 py-1 text-[11px] font-mono font-medium text-blue-700">
                      In-Person Presentation
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>

              {/* Readable Official Certificate Image */}
              <ScrollReveal delay={0.14}>
                <figure className="glass-panel glass-panel-hover rounded-3xl p-4 sm:p-5">
                  <div className="relative aspect-[1688/1240] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white group">
                    <Image
                      src={PUBLICATION.certificateImagePath}
                      alt="Official IC2E3-2026 Certificate of Participation issued to Md Ashraf by NIT Uttarakhand"
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          title: "Official IC2E3-2026 Certificate of Participation",
                          subtitle: `Certificate ID: ${PUBLICATION.certificateId} · NIT Uttarakhand`,
                          src: PUBLICATION.certificateImagePath,
                          aspect: "aspect-[1688/1240]",
                        })
                      }
                      aria-label="Inspect readable conference certificate"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 backdrop-blur-md shadow-sm transition-colors"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>Inspect Certificate</span>
                    </button>
                  </div>
                  <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Certificate of Participation — IC2E3-2026
                      </p>
                      <p className="text-xs text-slate-600">
                        Signed by Dr. Pankaj Kumar Pal &amp; Dr. Sourav Bose (Organizing Secretaries)
                      </p>
                    </div>
                    <span className="rounded-md bg-slate-100 border border-slate-200 px-2.5 py-1 text-[11px] font-mono text-slate-700">
                      {PUBLICATION.certificateId}
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {/* High-Res Lightbox */}
      <LightboxModal
        open={preview !== null}
        onClose={() => setPreview(null)}
        title={preview?.title ?? ""}
        subtitle={preview?.subtitle}
      >
        {preview && (
          <div className="space-y-4">
            <div
              className={`relative ${preview.aspect} w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50`}
            >
              <Image
                src={preview.src}
                alt={preview.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <div className="flex justify-end">
              <a
                href={PUBLICATION.certificatePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-400"
              >
                <FileText className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Download Certificate PDF</span>
              </a>
            </div>
          </div>
        )}
      </LightboxModal>
    </section>
  );
}
