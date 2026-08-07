"use client";

import React, { useState } from "react";
import { ngoPartners } from "@/data/ngos";
import { Icon } from "@/components/Icon";

export default function NGOPartnersSection() {
  const [activeId, setActiveId] = useState<string>(ngoPartners[0].id);

  const activePartner = ngoPartners.find((p) => p.id === activeId) || ngoPartners[0];

  return (
    <section className="py-10 sm:py-16 bg-white text-slate-900 overflow-hidden border-b border-slate-200">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* SLEEK HEADER BAR */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-slate-200">
          <div className="space-y-2 lg:max-w-3xl">
            <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight uppercase leading-[0.95]">
              Grassroots NGO & Trust Partnerships
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed pt-1">
              AQUATIC Nature Pvt. Ltd. collaborates with established non-profit organizations, trusts, and state departments to bridge grassroots community needs with sustainable development strategies and government schemes.
            </p>
          </div>

          <div className="shrink-0">
            <span className="px-4 py-2 rounded-full bg-slate-950 text-white text-xs font-black uppercase tracking-wider">
              {ngoPartners.length} Active Collaborations
            </span>
          </div>
        </div>

        {/* ASYMMETRIC EDITORIAL SHOWCASE GRID: FEATURED HIGHLIGHT (LEFT 5 COLS) + INTERACTIVE LIST (RIGHT 7 COLS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT COLUMN: FEATURED HIGHLIGHT PARTNERSHIP CARD (5 cols) */}
          <div className="lg:col-span-5 relative rounded-[32px] p-6 sm:p-8 bg-slate-950 text-white border border-slate-900 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-black uppercase tracking-wider">
                  {activePartner.tag}
                </span>
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  📍 {activePartner.location}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase leading-tight pt-2">
                {activePartner.name}
              </h3>

              <div className="space-y-2 pt-3 border-t border-white/15">
                <div className="text-[11px] font-black uppercase tracking-widest text-sky-400">
                  Key Work Areas & Interventions
                </div>
                <ul className="space-y-2">
                  {activePartner.ngoWork.map((work, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs font-medium text-white/90 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-1.5" />
                      <span>{work}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-1.5">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                AQUATIC Nature Role:
              </div>
              <div className="p-3.5 rounded-[18px] bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-white leading-snug">
                {activePartner.companyWork}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE ACCORDION PARTNERSHIP LIST (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
            <div className="text-xs font-black uppercase text-slate-400 tracking-widest px-1">
              Select Institutional Partner to Inspect
            </div>

            {ngoPartners.map((partner) => {
              const isSelected = activeId === partner.id;
              return (
                <div
                  key={partner.id}
                  onClick={() => setActiveId(partner.id)}
                  className={`p-4 sm:p-5 rounded-[24px] cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                      : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full ${isSelected ? "bg-sky-500/30 text-sky-300 border border-sky-400/40" : "bg-white border border-slate-200 text-slate-700"}`}>
                          {partner.tag}
                        </span>
                        <span className={`text-xs font-bold ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                          📍 {partner.location}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-black uppercase tracking-tight leading-snug">
                        {partner.name}
                      </h4>
                    </div>

                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full shrink-0 ${isSelected ? "bg-white text-slate-900 font-black" : "bg-white border border-slate-200 text-slate-700"}`}>
                      {isSelected ? "Inspecting ↗" : "Inspect"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
