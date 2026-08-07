"use client";

import React from "react";
import Image from "next/image";
import { fishTrainingData, totalFishFarmersTrained } from "@/data/fishTraining";
import { Icon } from "@/components/Icon";
import { images } from "@/data/images";

// High-res photo collection for aquaculture training modules
const trainingPhotos = [
  "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80",
];

export default function FishTrainingSection() {
  return (
    <section className="py-10 sm:py-16 bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* SLEEK GIANT HEADER BAR */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200">
          <div className="space-y-2 lg:max-w-3xl">
            <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight uppercase leading-[0.95]">
              Fish Farmers' Training & Sustainable Aquaculture
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed pt-2">
              AQUATIC Nature Pvt. Ltd. successfully organized and executed a comprehensive training initiative for fish farmers across 10 major districts. The program provided practical hands-on guidance in modern fish culture, pond preparation, water quality maintenance, balanced feeding, and disease prevention.
            </p>
          </div>

          {/* Top 2 Metric Highlight Stat Cards */}
          <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
            <div className="p-4 sm:p-5 rounded-[24px] bg-slate-950 text-white border border-slate-950 text-center flex flex-col justify-center min-w-[150px]">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">{totalFishFarmersTrained}+</div>
              <div className="text-[11px] text-sky-300 font-bold uppercase tracking-wider mt-1">Fish Culturists Trained</div>
            </div>

            <div className="p-4 sm:p-5 rounded-[24px] bg-slate-50 text-slate-900 border border-slate-200 text-center flex flex-col justify-center min-w-[150px]">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">10</div>
              <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-1">Districts Covered in MP</div>
            </div>
          </div>
        </div>

        {/* MEDIA SHOWCASE SPLIT GRID: LARGE FEATURED TRAINING PHOTO CARD (LEFT) + 10 DISTRICT CARDS (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          
          {/* LEFT: LARGE FEATURED HIGH-RES AQUACULTURE TRAINING PHOTO CARD (5 cols) */}
          <div className="lg:col-span-5 relative rounded-[32px] overflow-hidden min-h-[380px] sm:min-h-[460px] p-6 sm:p-8 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 group shadow-sm">
            {/* High-Res Photo Background */}
            <Image
              src={images.aboutField}
              alt="Hands-On Fish Farmers Training"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Soft Scrim Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 pointer-events-none" />

            {/* Top Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-xs font-black text-white uppercase tracking-wider">
                Live Field Operations
              </span>
              <Icon name="fish" size={18} className="text-sky-300" />
            </div>

            {/* Bottom Caption */}
            <div className="relative z-10 space-y-2">
              <div className="text-xs text-sky-300 font-black tracking-wider uppercase drop-shadow-sm">
                Hands-On Guidance Across 10 MP Districts
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-tight drop-shadow-sm">
                500+ Farmers Certified In Modern Aquaculture
              </h3>
              <p className="text-xs text-white/95 font-medium leading-relaxed pt-1 drop-shadow-sm">
                Pond preparation, water parameter testing, certified seed stocking, and disease prevention workshops.
              </p>
            </div>
          </div>

          {/* RIGHT: 10 DISTRICT CARDS GRID (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Icon name="map" size={14} className="text-sky-600" />
                <span>District Training Breakdown (Total: 500 Farmers)</span>
              </div>
              <span className="text-xs font-bold text-slate-500">10 Hubs</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {fishTrainingData.map((item, idx) => (
                <div
                  key={item.sNo}
                  className="relative rounded-[20px] overflow-hidden p-4 bg-slate-950 text-white border border-slate-300 group flex flex-col justify-between min-h-[160px]"
                >
                  {/* Photo Background for each district card */}
                  <Image
                    src={trainingPhotos[idx % trainingPhotos.length]}
                    alt={item.location}
                    fill
                    sizes="(max-width: 640px) 100vw, 20vw"
                    className="object-cover opacity-70 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 pointer-events-none" />

                  {/* Header */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-xs font-black text-white drop-shadow-sm">
                      📍 {item.location}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="relative z-10 space-y-1.5 pt-4">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                      {item.farmersTrained} Farmers
                    </span>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.keyTopics.slice(0, 2).map((topic, i) => (
                        <span key={i} className="text-[9px] font-bold text-white/90 drop-shadow-sm">
                          • {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 4 CORE TRAINING PILLARS WITH PHOTO BACKGROUND CARDS (BOTTOM ROW) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
          
          <div className="relative rounded-[24px] overflow-hidden p-6 bg-slate-950 text-white min-h-[200px] flex flex-col justify-between border border-slate-300 group">
            <Image
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
              alt="Pond & Water Care"
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            <div className="relative z-10 w-9 h-9 rounded-[12px] bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center font-black text-xs text-white">
              01
            </div>

            <div className="relative z-10 space-y-1">
              <h4 className="text-base font-black text-white uppercase tracking-tight drop-shadow-sm">
                Pond & Water Care
              </h4>
              <p className="text-xs text-white/95 font-medium leading-relaxed drop-shadow-sm">
                Maintenance of water parameters, pH balance, and scientific pond preparation techniques.
              </p>
            </div>
          </div>

          <div className="relative rounded-[24px] overflow-hidden p-6 bg-slate-950 text-white min-h-[200px] flex flex-col justify-between border border-slate-300 group">
            <Image
              src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80"
              alt="High-Quality Seed"
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            <div className="relative z-10 w-9 h-9 rounded-[12px] bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center font-black text-xs text-white">
              02
            </div>

            <div className="relative z-10 space-y-1">
              <h4 className="text-base font-black text-white uppercase tracking-tight drop-shadow-sm">
                High-Quality Seed
              </h4>
              <p className="text-xs text-white/95 font-medium leading-relaxed drop-shadow-sm">
                Selection of certified fish seeds and nursery rearing management for optimal growth.
              </p>
            </div>
          </div>

          <div className="relative rounded-[24px] overflow-hidden p-6 bg-slate-950 text-white min-h-[200px] flex flex-col justify-between border border-slate-300 group">
            <Image
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
              alt="Balanced Nutrition"
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            <div className="relative z-10 w-9 h-9 rounded-[12px] bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center font-black text-xs text-white">
              03
            </div>

            <div className="relative z-10 space-y-1">
              <h4 className="text-base font-black text-white uppercase tracking-tight drop-shadow-sm">
                Balanced Nutrition
              </h4>
              <p className="text-xs text-white/95 font-medium leading-relaxed drop-shadow-sm">
                Nutritional feed ratios, bio-supplements, and efficient commercial feeding schedules.
              </p>
            </div>
          </div>

          <div className="relative rounded-[24px] overflow-hidden p-6 bg-slate-950 text-white min-h-[200px] flex flex-col justify-between border border-slate-300 group">
            <Image
              src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
              alt="Disease Prevention"
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

            <div className="relative z-10 w-9 h-9 rounded-[12px] bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center font-black text-xs text-white">
              04
            </div>

            <div className="relative z-10 space-y-1">
              <h4 className="text-base font-black text-white uppercase tracking-tight drop-shadow-sm">
                Disease Prevention
              </h4>
              <p className="text-xs text-white/95 font-medium leading-relaxed drop-shadow-sm">
                Health diagnostics, biosecurity measures, and eco-friendly bio-input treatments.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
