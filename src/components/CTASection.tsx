import Link from "next/link";
import Image from "next/image";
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
    title = "Ready to Dive Into the World of Aquatic Excellence?",
    subtitle = "Join hands with AQUATIC Nature Pvt. Ltd. for sustainable fisheries, aquaculture, and agricultural solutions. Let's build a thriving future together.",
    primaryLabel = "Get in Touch",
    primaryHref = "/contact",
    secondaryLabel = "Explore Ecosystem",
    secondaryHref = "/ecosystem",
}: CTASectionProps) {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="relative rounded-3xl bg-gradient-to-br from-sky-600 via-cyan-600 to-emerald-600 p-10 md:p-16 overflow-hidden shadow-2xl">
                    {/* Background image */}
                    <div className="absolute inset-0">
                        <Image
                            src={images.ctaBackground}
                            alt="Aquaculture"
                            fill
                            sizes="100vw"
                            className="object-cover opacity-20"
                        />
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/3" />

                    {/* Wave pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
                            <path
                                fill="white"
                                d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,186.7C672,203,768,181,864,160C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                            ></path>
                        </svg>
                    </div>

                    <div className="relative text-center text-white">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-6">
                            <Icon name="wave" size={14} />
                            Call to Action
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight max-w-3xl mx-auto">
                            {title}
                        </h2>
                        <p className="text-base md:text-lg text-cyan-50 max-w-2xl mx-auto mb-8 leading-relaxed">
                            {subtitle}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href={primaryHref}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-sky-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            >
                                {primaryLabel}
                                <Icon name="arrowRight" size={18} />
                            </Link>
                            <Link
                                href={secondaryHref}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold hover:bg-white/20 transition-all"
                            >
                                {secondaryLabel}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
