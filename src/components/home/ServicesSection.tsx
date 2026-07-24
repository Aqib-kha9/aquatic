import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { services } from "@/data/company";
import { serviceImages } from "@/data/images";

export default function ServicesSection() {
    return (
        <section className="py-20 bg-gradient-to-b from-sky-50/50 to-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 text-cyan-700 text-xs font-semibold uppercase tracking-wider mb-4">
                        <Icon name="leaf" size={12} />
                        What We Offer
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
                        Promoting Sustainable <span className="gradient-text">Fisheries & Aquaculture</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                        Comprehensive solutions spanning consultancy, products, training, and development across the aquatic ecosystem.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <div
                            key={service.id}
                            className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm card-hover overflow-hidden"
                        >
                            {/* Service image */}
                            <div className="relative h-44 overflow-hidden">
                                <Image
                                    src={serviceImages[service.id] || serviceImages.consultancy}
                                    alt={service.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg">
                                    <Icon name={service.icon} size={24} className="text-sky-600" />
                                </div>
                                <span className="absolute top-4 right-4 text-3xl font-bold text-white/80">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white leading-snug">{service.title}</h3>
                            </div>

                            <div className="p-6">
                                <p className="text-sm text-slate-500 leading-relaxed">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/ecosystem"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                    >
                        View All Services
                        <Icon name="arrowRight" size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
