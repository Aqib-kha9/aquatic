import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { images } from "@/data/images";

export default function ServicesSection() {
  return (
    <section className="py-10 sm:py-16 bg-white overflow-hidden">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* TOP HEADER BAR matching reference screenshot */}
        <div className="grid lg:grid-cols-12 gap-6 items-start mb-10">
          
          {/* Top Left: Main Heading */}
          <div className="lg:col-span-6">
            <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight">
              Our services
            </h2>
          </div>

          {/* Top Right: Description Text & Black Pill CTA Button */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-slate-800 text-sm sm:text-base font-bold leading-snug">
              We provide a full range of integrated agricultural, fisheries, bio-input, and capacity building services to empower farmers and rural enterprises.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed">
              From specialized training and ground-level surveys to bio-input supply and consultancy — our team ensures smooth, transparent, and high-impact execution at every step.
            </p>
            <div>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all duration-300 shadow-sm"
              >
                View all
              </Link>
            </div>
          </div>

        </div>

        {/* BOTTOM CARDS ROW: 1 Large Visual Photo Card + 2 Clean White Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* CARD 1 (LEFT LARGE VISUAL PHOTO CARD - 6 cols) */}
          <div className="lg:col-span-6 relative rounded-[32px] overflow-hidden min-h-[320px] sm:min-h-[360px] p-6 sm:p-8 bg-slate-950 text-white flex flex-col justify-between border border-slate-300 group">
            {/* Background Photo */}
            <Image
              src={images.aboutField}
              alt="Aquaculture & Fisheries"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Dark Overlay Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 pointer-events-none" />

            {/* Top Row: Title & Offers Pill Badge */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="space-y-1 max-w-md">
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Aquaculture & Fisheries
                </h3>
                <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed pt-1">
                  High-yield fish farming training, seed supply, cage culture, and SRLM state livelihood mission training across 10 MP districts.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-[11px] font-bold text-white shrink-0">
                500+ Trainees
              </span>
            </div>

            {/* Bottom Row: Circular Black Arrow Action Button */}
            <div className="relative z-10 flex justify-end pt-8">
              <Link
                href="/services"
                className="w-12 h-12 rounded-full bg-slate-950 border border-white/30 flex items-center justify-center text-white hover:bg-sky-600 transition-colors duration-300"
              >
                <Icon name="arrowRight" size={20} className="-rotate-45" />
              </Link>
            </div>
          </div>

          {/* CARD 2 (MIDDLE CLEAN WHITE CARD - 3 cols) */}
          <div className="lg:col-span-3 rounded-[28px] p-6 sm:p-7 bg-slate-50 border border-slate-200 flex flex-col justify-between min-h-[300px] group hover:border-slate-400 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
                  49 Districts
                </span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                Sustainable Agriculture
              </h3>

              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Bio-inputs, organic farming techniques, crop protection, and Kisan seminar workshops across Madhya Pradesh.
              </p>
            </div>

            {/* Bottom Row: Circular Black Arrow Action Button */}
            <div className="flex justify-end pt-6">
              <Link
                href="/services"
                className="w-11 h-11 rounded-full bg-slate-950 flex items-center justify-center text-white hover:bg-sky-600 transition-colors duration-300"
              >
                <Icon name="arrowRight" size={18} className="-rotate-45" />
              </Link>
            </div>
          </div>

          {/* CARD 3 (RIGHT CLEAN WHITE CARD - 3 cols) */}
          <div className="lg:col-span-3 rounded-[28px] p-6 sm:p-7 bg-slate-50 border border-slate-200 flex flex-col justify-between min-h-[300px] group hover:border-slate-400 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
                  State-Wide M&E
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                M&E & Consultancy
              </h3>

              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Ground-level surveys, monitoring & evaluation, capacity building, and policy advocacy for RFIs, FPOs, and SHGs.
              </p>
            </div>

            {/* Bottom Row: Circular Black Arrow Action Button */}
            <div className="flex justify-end pt-6">
              <Link
                href="/services"
                className="w-11 h-11 rounded-full bg-slate-950 flex items-center justify-center text-white hover:bg-sky-600 transition-colors duration-300"
              >
                <Icon name="arrowRight" size={18} className="-rotate-45" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
