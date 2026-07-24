import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { branches } from "@/data/ecosystem";
import { company } from "@/data/company";
import { branchImages } from "@/data/images";

export default function EcosystemPreviewSection() {
    return (
        <section className="py-20 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
                        <Icon name="dashboard" size={12} />
                        Our Ecosystem
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        One Mission – <span className="gradient-text">Multiple Verticals</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
                        {company.conceptHighlight} — Six specialized branches working together to deliver comprehensive aquatic and agricultural solutions.
                    </p>
                </div>

                {/* Central node + branches grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {branches.map((branch) => (
                        <Link
                            key={branch.slug}
                            href={`/ecosystem/${branch.slug}`}
                            className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all hover:bg-white/10 overflow-hidden"
                        >
                            {/* Gradient glow on hover */}
                            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${branch.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity`} />

                            {/* Branch image */}
                            <div className="relative h-36 -mx-6 -mt-6 mb-4 overflow-hidden">
                                <Image
                                    src={branchImages[branch.slug] || branchImages.aquacons}
                                    alt={branch.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${branch.gradient} opacity-60 mix-blend-multiply`} />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                                <div className={`absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-gradient-to-br ${branch.gradient} flex items-center justify-center shadow-lg`}>
                                    <Icon name={branch.icon} size={22} className="text-white" />
                                </div>
                            </div>

                            <div className="relative">
                                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                                    {branch.name}
                                </h3>
                                <p className="text-xs text-cyan-400/80 mb-2">{branch.tagline}</p>
                                <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{branch.description}</p>
                            </div>

                            <div className="relative mt-4 flex items-center justify-between">
                                <span className="text-xs text-slate-500">Explore Branch</span>
                                <Icon name="arrowRight" size={16} className="text-cyan-400 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/ecosystem"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold hover:bg-white/20 transition-all"
                    >
                        Explore Full Ecosystem Tree
                        <Icon name="arrowRight" size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
