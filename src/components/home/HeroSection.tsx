"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { images } from "@/data/images";

const verticals = [
    { 
        id: "aquacons",
        icon: "consultancy", 
        label: "AQUACONS", 
        title: "Fisheries & Advisory",
        desc: "Fisheries consultancy, DPR drafting & concept development.", 
        color: "from-sky-500 to-blue-600",
        highlight: "DPR & Advisory"
    },
    { 
        id: "agrix",
        icon: "leaf", 
        label: "AgriX", 
        title: "Agriculture Extension",
        desc: "Modern agriculture tech, extension platforms & farm linkages.", 
        color: "from-emerald-400 to-green-600",
        highlight: "Smart Agriculture"
    },
    { 
        id: "bio",
        icon: "bio", 
        label: "Bio Input", 
        title: "Organic Inputs",
        desc: "Organic bio-fertilizers & sustainable crop nutrition.", 
        color: "from-cyan-400 to-teal-500",
        highlight: "100% Organic"
    },
    { 
        id: "finance",
        icon: "finance", 
        label: "Finance", 
        title: "SHG Linkages",
        desc: "Micro-finance guidance, rural entrepreneurship & SHGs.", 
        color: "from-amber-400 to-orange-500",
        highlight: "Micro-Finance"
    },
    { 
        id: "aquarium",
        icon: "aquarium", 
        label: "Mahima ALF", 
        title: "Aquarium Solutions",
        desc: "Premium aquariums, setup, manufacturing & design.", 
        color: "from-purple-500 to-fuchsia-600",
        highlight: "Custom Aquariums"
    },
    { 
        id: "health",
        icon: "health", 
        label: "AquaCare", 
        title: "Diagnostics & Care",
        desc: "Fish diagnostics, therapeutic treatment & health products.", 
        color: "from-rose-500 to-red-600",
        highlight: "Aquatic Care"
    },
];

export default function HeroSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const autoPlayRef = useRef<(() => void) | null>(null);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % verticals.length);
    };

    useEffect(() => {
        autoPlayRef.current = nextSlide;
    });

    useEffect(() => {
        const play = () => {
            if (autoPlayRef.current) autoPlayRef.current();
        };
        const interval = setInterval(play, 6500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#070b16] pt-24 pb-36">
            
            {/* Full-bleed Deep Underwater Video Background with Dark Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-[0.35] scale-105"
                >
                    <source src="/herosectionvideo.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 " />
            </div>

            {/* Glowing background points */}
            <div 
                className="absolute w-[500px] h-[500px] rounded-full blur-[140px] opacity-20 transition-all duration-1000 top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2" 
                style={{ backgroundColor: "rgba(14,165,233,0.15)" }}
            />
            <div 
                className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 transition-all duration-1000 bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" 
                style={{ backgroundColor: "rgba(16,185,129,0.1)" }}
            />

            {/* Centered Visual Layout (Dark Overlay contrast) */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 w-full text-center flex flex-col items-center justify-center">
                
                {/* Overlapping Text Elements */}
                <h1 className="text-5xl sm:text-7xl font-extrabold leading-tight tracking-tight text-white mb-5 drop-shadow-lg">
                    AQUATIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Nature</span>
                </h1>
                
                <p className="text-xs sm:text-sm font-black uppercase tracking-widest text-slate-350 drop-shadow-md max-w-xl mb-4">
                    Sustaining Nature. Empowering Tomorrow.
                </p>
                
                <p className="text-xs text-slate-400 max-w-md leading-relaxed hidden sm:block">
                    One Mission – Multiple Verticals driving rural innovation, sustainable fisheries development, bio-inputs, and world-class aquarium styling across India.
                </p>
            </div>

            {/* Bottom Floating Glass Dashboard Pill (Dark Theme layout contrast) */}
            <div className="absolute bottom-10 left-6 right-6 max-w-6xl mx-auto rounded-full bg-slate-950/65 backdrop-blur-2xl border border-white/10 p-3 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20">
                
                {/* Left side: Tag chips representing verticals */}
                <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-center md:justify-start">
                    {verticals.map((v, i) => (
                        <button
                            key={v.id}
                            onMouseEnter={() => setActiveIndex(i)}
                            onClick={() => setActiveIndex(i)}
                            className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300 border ${
                                activeIndex === i 
                                    ? `bg-gradient-to-r ${v.color} text-white border-transparent shadow-[0_4px_15px_rgba(14,165,233,0.25)]`
                                    : "bg-white/5 text-slate-300 border-white/5 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                            {v.label}
                        </button>
                    ))}
                </div>

                {/* Right side: Community stats and active preview details */}
                <div className="flex items-center gap-5 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-3 md:pt-0 px-4 md:px-0">
                    
                    {/* User Avatar Stack */}
                    <div className="flex -space-x-2.5 overflow-hidden items-center">
                        {[images.aboutTeam, images.aboutField, images.aboutCommunity].map((avatar, i) => (
                            <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 overflow-hidden relative">
                                <Image src={avatar} alt="Community avatar" fill className="object-cover" />
                            </div>
                        ))}
                        <div className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-950 bg-white/10 backdrop-blur-md flex items-center justify-center text-[10px] font-bold text-white">
                            +
                        </div>
                    </div>

                    {/* Active vertical detail preview */}
                    <div className="text-right max-w-[200px] hidden sm:block">
                        <div className="text-white font-extrabold text-[10px] uppercase tracking-wider leading-none">
                            {verticals[activeIndex].highlight}
                        </div>
                        <div className="text-[9px] text-slate-400 mt-1 leading-snug truncate" title={verticals[activeIndex].desc}>
                            {verticals[activeIndex].desc}
                        </div>
                    </div>

                    {/* Total reach statistics */}
                    <div className="text-left border-l border-white/10 pl-4">
                        <div className="text-cyan-400 font-black text-xs leading-none">1,000+</div>
                        <div className="text-[8px] text-slate-400 uppercase font-black tracking-wider mt-1 whitespace-nowrap">
                            Farmers Reached
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    );
}
