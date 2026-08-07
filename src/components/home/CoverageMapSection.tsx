"use client";

import React, { useState } from "react";
import { stateCoverages, totalDistricts, totalStates } from "@/data/coverage";
import { Icon } from "@/components/Icon";

export default function CoverageMapSection() {
  const [selectedState, setSelectedState] = useState<string>("Madhya Pradesh");
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const activeStateInfo = stateCoverages.find((s) => s.state === selectedState) || stateCoverages[0];

  // Dynamic Google Map location query
  const queryLocation = selectedDistrict
    ? `${selectedDistrict}, ${selectedState}, India`
    : `${selectedState}, India`;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    queryLocation
  )}&t=m&z=${selectedDistrict ? "10" : "7"}&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="py-10 sm:py-16 bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* Sleek Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight uppercase">
              Geographical Reach
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-xs sm:text-sm text-slate-600 font-bold tracking-wide">
              {totalStates} States • {totalDistricts} Districts • Official State Department Operational Footprint
            </p>
          </div>
        </div>

        {/* Clean State Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {stateCoverages.map((item) => {
              const isActive = selectedState === item.state;
              return (
                <button
                  key={item.state}
                  onClick={() => {
                    setSelectedState(item.state);
                    setSelectedDistrict(null);
                  }}
                  className={`px-5 py-2.5 rounded-full font-black text-xs sm:text-sm transition-all flex items-center gap-2 border ${
                    isActive
                      ? "bg-slate-950 text-white border-slate-950 shadow-sm scale-[1.02]"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.state}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isActive ? "bg-sky-600 text-white" : "bg-slate-200 text-slate-800"}`}>
                    {item.districtCount} Districts
                  </span>
                </button>
              );
            })}
          </div>

          {selectedDistrict && (
            <button
              onClick={() => setSelectedDistrict(null)}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-300 flex items-center gap-1.5"
            >
              <span>Reset State View</span>
            </button>
          )}
        </div>

        {/* CLEAN 100% UNBLOCKED MAP CONTAINER */}
        <div className="relative w-full h-[400px] sm:h-[460px] lg:h-[500px] rounded-[32px] overflow-hidden border border-slate-300 bg-slate-100 shadow-sm">
          
          {/* Map Iframe showing exact location marker */}
          <iframe
            title={`Map of ${queryLocation}`}
            src={mapEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          />

          {/* Top Left Floating Glass Status Badge */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <div className="px-4 py-2 rounded-full bg-slate-950/90 backdrop-blur-md text-white text-xs font-black border border-white/20 shadow-md flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>📍 {selectedDistrict ? `Zoomed: ${selectedDistrict}, ${selectedState}` : `${selectedState} (${activeStateInfo.districtCount} Districts Covered)`}</span>
            </div>
          </div>

          {/* Top Right Floating Badge */}
          <div className="absolute top-4 right-4 z-10 pointer-events-none">
            <div className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-xs font-black border border-slate-300 shadow-sm">
              Live Map View
            </div>
          </div>
        </div>

        {/* ULTRA-SLEEK CLEAN LIGHT MODE DISTRICT NAVIGATOR BAR BELOW THE MAP */}
        <div className="mt-4 p-5 sm:p-6 rounded-[28px] bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left Column: State Interventions Summary */}
          <div className="space-y-1 max-w-md shrink-0">
            <div className="text-[11px] font-black text-sky-700 uppercase tracking-widest flex items-center gap-1.5">
              <Icon name="check" size={14} />
              <span>{selectedState} Operational Clusters</span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
              {activeStateInfo.workAreas}
            </h4>
          </div>

          {/* Right Column: Clean White District Pill Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {activeStateInfo.highlightDistricts?.map((d) => {
              const isSelected = selectedDistrict === d;
              return (
                <button
                  key={d}
                  onClick={() => setSelectedDistrict(d)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    isSelected
                      ? "bg-slate-950 text-white border-slate-950 shadow-sm scale-105"
                      : "bg-white text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                  }`}
                >
                  📍 {d}
                </button>
              );
            })}
          </div>

        </div>

        {/* 4-STAT MINIMAL FOOTER GRID */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-[20px] p-4 text-center">
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">18</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Madhya Pradesh Districts</div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-[20px] p-4 text-center">
            <div className="text-2xl sm:text-3xl font-black text-sky-700 font-mono">10</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Uttar Pradesh Districts</div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-[20px] p-4 text-center">
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">8</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Chhattisgarh Districts</div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-[20px] p-4 text-center">
            <div className="text-2xl sm:text-3xl font-black text-sky-700 font-mono">13</div>
            <div className="text-xs text-slate-600 font-bold mt-1">Rajasthan (6) & MH (7)</div>
          </div>
        </div>

      </div>
    </section>
  );
}
