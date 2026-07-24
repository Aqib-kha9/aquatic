"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { branches } from "@/data/ecosystem";

export default function EcosystemTree() {
    const [activeBranch, setActiveBranch] = useState<string | null>(null);

    return (
        <div className="relative w-full">
            {/* Tree visualization */}
            <div className="relative flex flex-col items-center">
                {/* Central Node */}
                <div className="relative z-20 mb-0">
                    <div className="relative">
                        {/* Pulse rings */}
                        <span className="absolute inset-0 rounded-full bg-sky-500/30 animate-pulse-ring" />
                        <span className="absolute inset-0 rounded-full bg-cyan-500/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />

                        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-sky-600 via-cyan-600 to-emerald-600 flex items-center justify-center shadow-2xl border-4 border-white">
                            <div className="absolute inset-2 rounded-full border-2 border-dashed border-white/30 animate-spin-slow" />
                            <div className="text-center relative">
                                <Icon name="wave" size={40} className="text-white mx-auto mb-1" />
                                <div className="text-white font-bold text-sm md:text-base leading-tight">AQUATIC</div>
                                <div className="text-cyan-100 text-xs">Nature Pvt. Ltd.</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Connecting lines (desktop) */}
                <svg className="absolute top-32 md:top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] hidden md:block pointer-events-none" viewBox="0 0 700 300">
                    <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0ea5e9" />
                            <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                    </defs>
                    {/* Trunk */}
                    <line x1="350" y1="0" x2="350" y2="60" stroke="url(#lineGrad)" strokeWidth="3" />
                    {/* Horizontal bar */}
                    <line x1="100" y1="60" x2="600" y2="60" stroke="url(#lineGrad)" strokeWidth="3" />
                    {/* Branches down */}
                    <line x1="100" y1="60" x2="100" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                    <line x1="220" y1="60" x2="220" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                    <line x1="340" y1="60" x2="340" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                    <line x1="460" y1="60" x2="460" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                    <line x1="580" y1="60" x2="580" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                    <line x1="640" y1="60" x2="640" y2="120" stroke="url(#lineGrad)" strokeWidth="3" />
                </svg>

                {/* Branch nodes */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mt-16 md:mt-24 w-full max-w-6xl">
                    {branches.map((branch, i) => (
                        <Link
                            key={branch.slug}
                            href={`/ecosystem/${branch.slug}`}
                            onMouseEnter={() => setActiveBranch(branch.slug)}
                            onMouseLeave={() => setActiveBranch(null)}
                            className="group flex flex-col items-center"
                        >
                            <div
                                className={`relative w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${branch.gradient} flex items-center justify-center shadow-xl border-2 border-white transition-all duration-300 ${activeBranch === branch.slug ? "scale-110 -translate-y-2 shadow-2xl" : "hover:scale-105"
                                    }`}
                                style={{ animationDelay: `${i * 0.1}s` }}
                            >
                                <Icon name={branch.icon} size={32} className="text-white" />
                                {/* Glow */}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${branch.gradient} opacity-0 group-hover:opacity-40 blur-xl transition-opacity`} />
                            </div>
                            <div className="mt-3 text-center">
                                <div className="text-xs md:text-sm font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                                    {branch.shortName}
                                </div>
                                <div className="text-[10px] text-slate-400 hidden md:block">{branch.tagline}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Concept highlight */}
            <div className="text-center mt-16">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-100">
                    <Icon name="star" size={20} className="text-amber-500" />
                    <span className="text-lg font-bold gradient-text">One Mission – Multiple Verticals</span>
                    <Icon name="star" size={20} className="text-amber-500" />
                </div>
            </div>
        </div>
    );
}
