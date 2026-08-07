import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { images } from "@/data/images";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title = "Ready to Dive Into Sustainable Agriculture & Aquaculture?",
  subtitle = "Join hands with AQUATIC Nature Pvt. Ltd. for high-quality consultancy, M&E, training programs, and agricultural solutions.",
  primaryLabel = "Get in Touch",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: CTASectionProps) {
  return (
    <section className="py-8 sm:py-12 bg-white overflow-hidden">
      {/* Strict px-2 horizontal padding matching user directive */}
      <div className="max-w-7xl mx-auto px-2">
        
        {/* COMPACT CENTER-ALIGNED FULL-BLEED BACKGROUND PHOTO CTA CARD */}
        <div className="relative rounded-[32px] overflow-hidden min-h-[240px] sm:min-h-[280px] p-6 sm:p-10 bg-slate-950 text-white flex flex-col items-center justify-center text-center border border-slate-300 group shadow-sm">
          
          {/* Full Background High-Res Photo */}
          <Image
            src={images.aboutField}
            alt="AQUATIC Nature Full Background Field Photo"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Soft Scrim Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30 pointer-events-none" />

          {/* Center Main Text */}
          <div className="relative z-10 space-y-2 max-w-3xl mb-6">
            <h2 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight uppercase leading-tight drop-shadow-md">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed drop-shadow-sm max-w-xl mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Center Action Buttons Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-black text-xs transition-all duration-300 shadow-md"
            >
              <span>{primaryLabel}</span>
              <Icon name="arrowRight" size={14} />
            </Link>

            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white font-bold text-xs transition-all duration-300"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
