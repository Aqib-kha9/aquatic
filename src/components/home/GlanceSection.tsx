import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { images } from "@/data/images";

const glanceItems = [
    {
        icon: "users",
        title: "Management",
        description: "Led by experienced professionals and hobbyists dedicated to sustainable aquatic solutions and business excellence.",
        image: images.aboutTeam,
    },
    {
        icon: "settings",
        title: "Operations & Services",
        description: "From fish breeding to aquarium services, we deliver end-to-end aquaculture solutions, consultancy, and franchise support.",
        image: images.aboutField,
    },
    {
        icon: "contact",
        title: "Contact Us",
        description: "Reach out to our team for partnerships, services, training programs, or franchise opportunities in the aquatic sector.",
        image: images.aboutCommunity,
    },
];

export default function GlanceSection() {
    return (
        <section className="py-24 bg-mesh-light relative overflow-hidden">
            {/* Soft decorative background circles */}
            <div className="absolute w-96 h-96 rounded-full bg-sky-200/20 blur-3xl -top-20 -left-20 pointer-events-none" />
            <div className="absolute w-96 h-96 rounded-full bg-emerald-200/20 blur-3xl -bottom-20 -right-20 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-[10px] font-extrabold uppercase tracking-widest mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        What We Do
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-5 tracking-tight">
                        AQUATIC at a <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-emerald-500">GLANCE</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        A quick overview of our vision, mission, and impact in the fisheries, aquaculture, and aquarium industry.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {glanceItems.map((item, i) => (
                        <div
                            key={item.title}
                            className="group relative bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(3,105,161,0.08)] border border-slate-200/40 card-hover overflow-hidden"
                        >
                            {/* Gradient accent */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-350" />

                            {/* Image wrapper */}
                            <div className="relative h-44 -mx-8 -mt-8 mb-6 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                                <div className="absolute bottom-4 left-6 w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg group-hover:bg-sky-600 transition-colors duration-300">
                                    <Icon name={item.icon} size={22} className="text-white" />
                                </div>
                                <div className="absolute top-4 right-6 text-3xl font-black text-white/50 tracking-tight">
                                    0{i + 1}
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mb-3 tracking-wide uppercase">{item.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-6">{item.description}</p>
                            <Link href="/about" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 hover:text-sky-700 group/link">
                                Learn More
                                <Icon name="arrowRight" size={12} className="group-hover/link:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
