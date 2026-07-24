import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import { images } from "@/data/images";

interface PageHeroProps {
    title: string;
    subtitle?: string;
    breadcrumb: string;
    image?: string;
}

export default function PageHero({ title, subtitle, breadcrumb, image }: PageHeroProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-900 via-slate-900 to-cyan-900 pt-32 pb-20">
            {/* Background image */}
            <div className="absolute inset-0">
                <Image
                    src={image || images.heroFisheries}
                    alt={title}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-sky-900/80 via-slate-900/85 to-cyan-900/80" />
            </div>

            {/* Animated wave background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 right-0 h-full">
                    <svg viewBox="0 0 1440 320" className="w-full h-full" preserveAspectRatio="none">
                        <path
                            fill="#0ea5e9"
                            fillOpacity="0.3"
                            d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,186.7C672,203,768,181,864,160C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                        ></path>
                    </svg>
                </div>
            </div>

            {/* Floating bubbles */}
            <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl animate-float" />
            <div className="absolute bottom-10 right-20 w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

            <div className="relative max-w-7xl mx-auto px-6 text-center">
                {/* Breadcrumb */}
                <nav className="flex items-center justify-center gap-2 text-sm text-cyan-300 mb-6">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <Icon name="arrowRight" size={14} />
                    <span className="text-slate-300">{breadcrumb}</span>
                </nav>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                    {title.split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="gradient-text">{title.split(" ").slice(-1).join(" ")}</span>
                </h1>
                {subtitle && (
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                )}

                {/* Decorative line */}
                <div className="flex items-center justify-center gap-2 mt-8">
                    <span className="w-12 h-px bg-gradient-to-r from-transparent to-cyan-400" />
                    <Icon name="wave" size={20} className="text-cyan-400" />
                    <span className="w-12 h-px bg-gradient-to-l from-transparent to-cyan-400" />
                </div>
            </div>
        </section>
    );
}
