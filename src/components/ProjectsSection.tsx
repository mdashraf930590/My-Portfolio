"use client";

import Image from "next/image";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Dna,
  ExternalLink,
  Github,
  Layers,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { LightboxModal } from "./LightboxModal";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

const ACCENT_STYLES: Record<
  ProjectItem["accent"],
  {
    badge: string;
    borderHover: string;
    glow: string;
    nodeBorder: string;
    dot: string;
  }
> = {
  cyan: {
    badge: "bg-sky-50 border-sky-200 text-sky-800",
    borderHover: "hover:border-sky-300",
    glow: "from-sky-50/90 via-white to-slate-50/80",
    nodeBorder: "border-sky-200/80 bg-white",
    dot: "bg-sky-600",
  },
  emerald: {
    badge: "bg-emerald-50 border-emerald-200 text-emerald-800",
    borderHover: "hover:border-emerald-300",
    glow: "from-emerald-50/90 via-white to-slate-50/80",
    nodeBorder: "border-emerald-200/80 bg-white",
    dot: "bg-emerald-600",
  },
  violet: {
    badge: "bg-indigo-50 border-indigo-200 text-indigo-800",
    borderHover: "hover:border-indigo-300",
    glow: "from-indigo-50/90 via-white to-slate-50/80",
    nodeBorder: "border-indigo-200/80 bg-white",
    dot: "bg-indigo-600",
  },
};

function ProjectPreviewHeader({ project }: { project: ProjectItem }) {
  const styles = ACCENT_STYLES[project.accent];

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 p-4 sm:p-5 bg-gradient-to-br ${styles.glow}`}
    >
      {/* Top application identity bar */}
      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center gap-3 min-w-0">
          {project.logoPath ? (
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-0.5 shadow-xs">
              <Image
                src={project.logoPath}
                alt={`${project.title} emblem`}
                fill
                sizes="44px"
                className="object-contain rounded-lg"
              />
            </div>
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
          )}

          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 truncate">
              {project.category}
            </p>
            <p className="text-sm font-semibold text-slate-900 truncate">
              {project.title} · Architecture Flow
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-mono text-slate-600 shrink-0 shadow-xs">
          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
          Verified Repo
        </span>
      </div>

      {/* 4-stage source-verified architecture pipeline */}
      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {project.architectureNodes.map((node, index) => (
          <div
            key={node.label}
            className={`rounded-lg border px-3 py-2.5 shadow-xs ${styles.nodeBorder}`}
          >
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">
                0{index + 1}
              </span>
              <span className="text-xs font-semibold text-slate-900 truncate">
                {node.label}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-600 leading-snug line-clamp-2">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard3D({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const styles = ACCENT_STYLES[project.accent];

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 5;
    setTilt({ rotateX, rotateY });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const ProjectIcon =
    project.id === "precision-rx"
      ? Dna
      : project.id === "livercare-ai"
      ? Activity
      : Cpu;

  return (
    <ScrollReveal delay={index * 0.08} className="h-full">
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }
        }
        className={`glass-panel ${styles.borderHover} rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between transition-colors`}
      >
        <div className="space-y-5">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono font-medium ${styles.badge}`}
              >
                <ProjectIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Featured Project 0{index + 1}</span>
              </span>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-blue-700">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:text-blue-700 px-3 py-2 text-xs font-medium text-slate-700 shadow-xs transition-colors"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Deep Dive</span>
            </button>
          </div>

          {/* Authentic Project Visual & Verified Architecture Preview */}
          <ProjectPreviewHeader project={project} />

          {/* Overview */}
          <p className="text-sm text-slate-600 leading-relaxed">
            {project.overview}
          </p>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-3 rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-xs leading-relaxed">
            <div>
              <span className="font-mono font-semibold uppercase tracking-wider text-slate-500">
                Problem:{" "}
              </span>
              <span className="text-slate-700">{project.problem}</span>
            </div>
            <div className="pt-2 border-t border-slate-200/80">
              <span className="font-mono font-semibold uppercase tracking-wider text-blue-700">
                Solution:{" "}
              </span>
              <span className="text-slate-700">{project.solution}</span>
            </div>
          </div>

          {/* Key Features (Top 3) */}
          <ul className="space-y-2">
            {project.keyFeatures.slice(0, 3).map((feature, fIdx) => (
              <li
                key={fIdx}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
              >
                <CheckCircle2
                  className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {project.accessNote ? (
            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-700">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{project.accessNote}</span>
            </p>
          ) : null}
        </div>

        {/* Footer: Tech Stack + Verified Links */}
        <div className="mt-6 pt-5 border-t border-slate-200/80 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 9).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-mono text-slate-700"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 9 && (
              <span className="rounded-md bg-slate-50 border border-slate-200 px-2 py-0.5 text-[11px] font-mono text-slate-500">
                +{project.techStack.length - 9} more
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-blue-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs transition-all"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 · Featured Projects"
          title="End-to-End Intelligent Systems"
          description="Three flagship production applications spanning pharmacogenomic clinical ML, multi-agent hepatology workflows, and autonomous study orchestration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Architecture Deep Dive Modal */}
      <LightboxModal
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ""}
        subtitle={selectedProject?.subtitle}
      >
        {selectedProject && (
          <div className="space-y-6 text-sm text-slate-700">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <div>
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                  Problem Statement
                </h4>
                <p className="mt-1 leading-relaxed">{selectedProject.problem}</p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700">
                  Architectural Solution
                </h4>
                <p className="mt-1 leading-relaxed">{selectedProject.solution}</p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-700">
                  My Engineering Contribution
                </h4>
                <p className="mt-1 leading-relaxed">
                  {selectedProject.contribution}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Verified Capabilities &amp; Implementation
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2
                      className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                Complete Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-mono text-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Repository</span>
              </a>
            </div>
          </div>
        )}
      </LightboxModal>
    </section>
  );
}
