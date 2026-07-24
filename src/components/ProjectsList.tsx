"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { projects } from "@/data/projects";
import { projectImages } from "@/data/images";

const statusColors: Record<string, string> = {
    Ongoing: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Completed: "bg-sky-100 text-sky-700 border-sky-200",
    Upcoming: "bg-amber-100 text-amber-700 border-amber-200",
};

const imageIcons: Record<string, string> = {
    climate: "climate",
    research: "research",
    rural: "growth",
    ornamental: "fish",
    bio: "bio",
    women: "users",
};

export default function ProjectsList() {
    const [filter, setFilter] = useState<string>("All");
    const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

    const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

    return (
        <>
            {/* Filter tabs */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${filter === cat
                            ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-lg"
                            : "bg-white text-slate-600 border border-slate-200 hover:border-sky-300 hover:text-sky-600"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Projects grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project) => (
                    <div
                        key={project.id}
                        className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover"
                    >
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                            <Image
                                src={projectImages[project.image] || projectImages.rural}
                                alt={project.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                            <div className="absolute top-4 left-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border bg-white/90 backdrop-blur-md ${statusColors[project.status]}`}>
                                    {project.status}
                                </span>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white">
                                    {project.category}
                                </span>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                                <Icon name="calendar" size={14} />
                                {project.startDate}
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-sky-600 transition-colors leading-snug">
                                {project.title}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
                                {project.description}
                            </p>

                            {/* Objectives */}
                            <div className="space-y-1.5 mb-4">
                                {project.objectives.slice(0, 2).map((obj, i) => (
                                    <div key={i} className="flex items-start gap-2">
                                        <Icon name="check" size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-xs text-slate-600">{obj}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <Icon name="location" size={14} className="text-sky-500" />
                                    {project.location}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <Icon name="users" size={14} className="text-emerald-500" />
                                    {project.beneficiaries}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-20">
                    <Icon name="search" size={48} className="text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No projects found in this category.</p>
                </div>
            )}
        </>
    );
}
