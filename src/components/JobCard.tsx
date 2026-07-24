"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

interface JobCardProps {
    id: string;
    title: string;
    type: string;
    location: string;
    department: string;
    description: string;
    requirements: string[];
}

const typeColors: Record<string, string> = {
    "Full-time": "bg-emerald-100 text-emerald-700",
    "Part-time": "bg-sky-100 text-sky-700",
    Contract: "bg-amber-100 text-amber-700",
    Internship: "bg-violet-100 text-violet-700",
};

export default function JobCard({ job }: { job: JobCardProps }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm card-hover overflow-hidden">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                            <Icon name="job" size={24} className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 leading-tight">{job.title}</h3>
                            <p className="text-xs text-slate-500">{job.department}</p>
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[job.type] || "bg-slate-100 text-slate-700"}`}>
                        {job.type}
                    </span>
                </div>

                <p className="text-sm text-slate-500 leading-relaxed mb-4">{job.description}</p>

                <div className="flex flex-wrap items-center gap-4 mb-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <Icon name="location" size={14} className="text-sky-500" />
                        {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Icon name="dashboard" size={14} className="text-emerald-500" />
                        {job.department}
                    </span>
                </div>

                {expanded && (
                    <div className="mb-4 p-4 bg-slate-50 rounded-xl animate-fade-in-up">
                        <h4 className="text-sm font-bold text-slate-700 mb-3">Requirements:</h4>
                        <ul className="space-y-2">
                            {job.requirements.map((req, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <Icon name="check" size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-slate-600">{req}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700"
                    >
                        {expanded ? "Show Less" : "View Details"}
                        <Icon name="arrowRight" size={14} className={expanded ? "rotate-90 transition-transform" : "transition-transform"} />
                    </button>
                    <a
                        href="/contact"
                        className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-600 to-cyan-600 text-white text-sm font-semibold hover:shadow-lg transition-all"
                    >
                        Apply Now
                        <Icon name="arrowRight" size={14} />
                    </a>
                </div>
            </div>
        </div>
    );
}
