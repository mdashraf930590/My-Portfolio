"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 · Technical Skills"
          title="Verified Engineering & AI Stack"
          description="Capabilities grounded directly in academic coursework, clinical internships, and production system implementations."
        />

        {/* Interactive Category Filter */}
        <ScrollReveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all border ${
                selectedCategory === "all"
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-blue-300"
              }`}
            >
              All Domains ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all border ${
                    active
                      ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-blue-300"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900">
                    {category.name}
                  </h3>
                  <span className="rounded-md bg-blue-50 border border-blue-200 px-2 py-0.5 text-[11px] font-mono font-medium text-blue-700">
                    {category.skills.length}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {category.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-800 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
