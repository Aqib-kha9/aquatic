import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";
import { images } from "@/data/images";

export default function VisionMissionSection() {
  return (
    <section className="py-10 sm:py-16 bg-white overflow-hidden">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* EDITORIAL 3-COLUMN LAYOUT MATCHING REFERENCE SCREENSHOT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT COLUMN: GIANT "ABOUT US" TITLE & TEXT (4 cols) ================= */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            
            {/* Giant Bold Header matching reference screenshot */}
            <div className="space-y-1">
              <h2 className="font-sans font-black text-6xl sm:text-7xl lg:text-8xl text-slate-900 leading-[0.88] tracking-tight uppercase">
                ABOUT<br />US
              </h2>
            </div>

            {/* Sub-label & Description */}
            <div className="space-y-3">
              <div className="text-xs font-black text-slate-900 uppercase tracking-widest">
                INTEGRATED RURAL & AGRI DEVELOPMENT
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {company.about}
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all duration-300 shadow-sm"
              >
                <span>Explore Full Story</span>
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

          </div>


          {/* ================= CENTER COLUMN: MAIN FEATURE / FOUNDER PHOTO CARD (5 cols) ================= */}
          <div className="lg:col-span-5 relative rounded-[32px] overflow-hidden h-[380px] sm:h-[460px] lg:h-[500px] border border-slate-300 group flex flex-col justify-between p-6 bg-slate-950 text-white">
            <Image
              src={images.aboutField}
              alt="AQUATIC Nature Leadership & Field Work"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Lighter Gradient Scrim Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-xs font-black text-white uppercase tracking-wider">
                Leadership & Field Operations
              </span>
              <Icon name="star" size={18} className="text-amber-400" />
            </div>

            <div className="relative z-10 space-y-1.5">
              <div className="text-xs text-sky-300 font-black tracking-wider uppercase drop-shadow-sm">
                AQUATIC Nature Private Limited
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-tight drop-shadow-sm">
                Ground-Level Impact Across Madhya Pradesh
              </h3>
              <p className="text-xs text-white/95 font-medium pt-1 drop-shadow-sm">
                Capacity building, ground-level surveys, monitoring & evaluation for RFIs, FPOs, and SHGs.
              </p>
            </div>
          </div>


          {/* ================= RIGHT COLUMN: VISION & MISSION SUB-CARDS (3 cols) ================= */}
          <div className="lg:col-span-3 flex flex-col gap-6 justify-between">
            
            {/* Vision Top Card matching reference screenshot */}
            <div className="relative rounded-[28px] overflow-hidden h-[200px] sm:h-[230px] p-5 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 group">
              <Image
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
                alt="Our Vision"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="w-8 h-8 rounded-[10px] bg-black/40 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                  <Icon name="eye" size={16} />
                </div>
                <span className="text-[10px] font-black tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-white">
                  Vision
                </span>
              </div>

              <div className="relative z-10 pt-2 space-y-1">
                <h4 className="text-sm font-black text-white uppercase tracking-tight drop-shadow-sm">
                  Our Vision
                </h4>
                <p className="text-[11px] text-white/95 leading-relaxed font-medium drop-shadow-sm line-clamp-3">
                  {company.vision}
                </p>
              </div>
            </div>

            {/* Mission Bottom Card matching reference screenshot */}
            <div className="space-y-3 p-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-[8px] bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800 shrink-0">
                  <Icon name="flag" size={14} />
                </div>
                <h4 className="text-base font-black text-slate-900 tracking-tight uppercase">
                  Our Mission
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {company.mission}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
