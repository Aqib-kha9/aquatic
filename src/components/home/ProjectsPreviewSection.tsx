"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { projects } from "@/data/projects";

export default function ProjectsPreviewSection() {
  const featuredProjects = projects.slice(0, 3);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="py-10 sm:py-16 bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* AQUACONS CONSULTANCY SERVICES BANNER & HEADER */}
        <div className="p-6 sm:p-8 rounded-[32px] bg-slate-50 border border-slate-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <span className="px-3.5 py-1 rounded-full bg-slate-950 text-white text-xs font-black uppercase tracking-wider">
                Subsidiary Enterprise
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-900 tracking-tight uppercase pt-1">
                AQUACONS Consultancy Services
              </h2>
            </div>

            <div className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-black text-slate-900">
              🏆 20+ Successful Projects Delivered
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-4xl">
            AQUACONS, a subsidiary of AQUATIC Nature Pvt. Ltd., is a leading consultancy and advisory firm in India offering specialized services in agriculture, food processing, animal husbandry, climate change, socio-economic research, and infrastructure development.
          </p>

          <div className="p-4 rounded-[20px] bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs font-bold text-slate-800">
              <span className="font-black text-slate-900 uppercase">Consultancy Vision:</span> To empower organizations with expert guidance and forward-thinking strategies that unlock their full potential and ensure sustainable success.
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all shrink-0"
            >
              <span>Learn About AQUACONS</span>
              <Icon name="arrowRight" size={13} />
            </Link>
          </div>
        </div>

        {/* FULL-WIDTH VIDEO SHOWCASE CONTAINER RIGHT BELOW AQUACONS SECTION */}
        <div className="relative w-full rounded-[32px] overflow-hidden border border-slate-300 bg-slate-950 text-white min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] mb-12 group shadow-sm flex items-center justify-center">
          
          {/* HTML5 Autoplay Video Stream */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
            poster="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-underwater-view-of-a-school-of-fish-42861-large.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML5 video.
          </video>

          {/* Soft Scrim Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 pointer-events-none" />

          {/* Top Left Floating Video Badge */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <span className="px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/30 text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AQUATIC Operations & Field Documentary</span>
            </span>
          </div>

          {/* Center Play/Pause Interactive Button */}
          <button
            onClick={togglePlay}
            className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white transition-transform duration-300 hover:scale-110 shadow-lg"
            title={isPlaying ? "Pause Video" : "Play Video"}
          >
            <Icon name={isPlaying ? "check" : "play"} size={28} />
          </button>

          {/* Bottom Video Caption Bar */}
          <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md border-t border-white/20 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-black text-sky-300 uppercase tracking-wider">
                Aquaculture & Marine Ecosystem In Action
              </div>
              <div className="text-sm font-bold text-white">
                End-to-End Fisheries Management, Bio-Inputs & Field Interventions Across India
              </div>
            </div>

            <div className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white border border-white/30 shrink-0">
              HD 1080p Documentary
            </div>
          </div>

        </div>

        {/* FEATURED PROJECTS GRID */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="font-sans font-black text-2xl sm:text-3xl text-slate-900 tracking-tight uppercase">
                Major Programs & Initiatives
              </h3>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 hover:text-sky-700 uppercase tracking-wider"
            >
              <span>View All Programs ({projects.length})</span>
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href="/projects"
                className="bg-slate-50 border border-slate-200 rounded-[28px] p-6 hover:border-slate-400 transition-colors flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white border border-slate-200 text-slate-800">
                      {project.category}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      📍 {project.location}
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-slate-900 tracking-tight uppercase leading-snug">
                    {project.title}
                  </h4>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    {project.beneficiaries}
                  </span>
                  <Icon name="arrowRight" size={16} className="text-slate-900 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
