"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { HERO_HIGHLIGHTS, PROFILE } from "@/data/portfolio";

const NeuralCanvas3D = dynamic(
  () => import("./NeuralCanvas3D").then((m) => m.NeuralCanvas3D),
  { ssr: false }
);

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Subtle 3D Neural Lattice Background */}
      <NeuralCanvas3D />

      {/* Soft ambient light-theme studio washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[34rem] w-[34rem] rounded-full bg-sky-200/45 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[28rem] w-[28rem] rounded-full bg-indigo-200/40 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-[#F8FAFC]"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Intro & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div {...fadeProps(0.05)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-mono text-blue-700 backdrop-blur-md shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </span>
            </motion.div>

            <motion.div {...fadeProps(0.12)} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
                <span className="block">Md Ashraf</span>
                <span className="mt-2 block text-xl sm:text-2xl lg:text-[1.65rem] font-semibold tracking-normal text-gradient-accent">
                  {PROFILE.headline}
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                {PROFILE.tagline}
              </p>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              {...fadeProps(0.2)}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href={PROFILE.resumePath}
                download="Md_Ashraf_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 hover:bg-white hover:border-blue-400 px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 text-blue-600" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 hover:bg-white hover:border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 transition-all"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links & Verified Quick Credentials */}
            <motion.div
              {...fadeProps(0.28)}
              className="pt-2 flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile (opens in new tab)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 shadow-xs transition-all"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile (opens in new tab)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 shadow-xs transition-all"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 shadow-xs transition-all"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="h-6 w-px bg-slate-300 hidden sm:block" />

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-600">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Framed Authentic Portrait */}
          <motion.div
            {...fadeProps(0.18)}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-200/70 via-indigo-200/50 to-transparent blur-2xl"
              />

              <div className="relative rounded-[1.75rem] glass-panel p-3 shadow-xl shadow-slate-900/10">
                <div className="relative aspect-[1172/1324] w-full overflow-hidden rounded-[1.3rem] border border-slate-200 bg-sky-100">
                  <Image
                    src={PROFILE.portraitPath}
                    alt="Md Ashraf — AI/ML Engineer and M.E. Data Science Postgraduate"
                    fill
                    priority
                    sizes="(max-width: 768px) 360px, 390px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between gap-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/90 px-3.5 py-2 shadow-sm">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        Md Ashraf
                      </p>
                      <p className="text-[11px] font-mono text-blue-700">
                        AIT Pune · ILBS &amp; MeitY
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      AI / ML
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
