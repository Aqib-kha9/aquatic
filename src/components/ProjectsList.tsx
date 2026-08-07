"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { projects } from "@/data/projects";

export default function ProjectsList() {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      {/* Category filter tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-colors border ${
              filter === cat
                ? "bg-sky-700 text-white border-sky-800"
                : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-sky-600 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-sky-50 border border-sky-200 text-sky-800">
                  {project.category}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {project.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                {project.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 mb-4">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700 font-medium">
                    <Icon name="check" className="w-3.5 h-3.5 text-sky-700 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-700 font-semibold">
                <span className="flex items-center gap-1">📍 {project.location}</span>
                <span className="font-bold text-sky-800">{project.beneficiaries}</span>
              </div>
              <div className="text-[11px] text-emerald-900 bg-emerald-50 p-2 rounded-lg border border-emerald-200 font-semibold">
                <strong>Outcome:</strong> {project.outcomes}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-slate-500 font-medium">
          No projects found in this category.
        </div>
      )}
    </>
  );
}
