import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import EcosystemTree from "@/components/EcosystemTree";
import { Icon } from "@/components/Icon";
import { branches } from "@/data/ecosystem";
import { company } from "@/data/company";
import { branchImages, images } from "@/data/images";

export const metadata: Metadata = {
    title: "Our Ecosystem",
    description: "Explore the AQUATIC Nature ecosystem - six specialized verticals working together under one mission for sustainable aquatic and agricultural development.",
};

export default function EcosystemPage() {
    return (
        <>
            <PageHero
                title="Our Ecosystem"
                subtitle="One Mission – Multiple Verticals. Discover our six specialized branches, each dedicated to excellence in their domain."
                breadcrumb="Our Ecosystem"
            />

            {/* Interactive Tree */}
            <section className="py-20 bg-gradient-to-b from-white via-sky-50/30 to-white relative overflow-hidden">
                {/* Decorative background */}
                <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-sky-100/50 blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-100/50 blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Core Feature"
                        title="Interactive Ecosystem Tree"
                        subtitle="Click on any branch node to explore its dedicated detail page with services, features, and impact."
                    />

                    <EcosystemTree />
                </div>
            </section>

            {/* Branch Cards Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Our Verticals"
                        title="Six Specialized Branches"
                        subtitle="Each branch operates with specialized expertise while contributing to our unified mission of sustainable development."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {branches.map((branch) => (
                            <Link
                                key={branch.slug}
                                href={`/ecosystem/${branch.slug}`}
                                className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover"
                            >
                                {/* Header with image */}
                                <div className={`relative h-40 bg-gradient-to-br ${branch.gradient} overflow-hidden`}>
                                    <Image
                                        src={branchImages[branch.slug]}
                                        alt={branch.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-br ${branch.gradient} opacity-60`} />
                                    <div className="absolute top-4 right-4">
                                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                                            <Icon name={branch.icon} size={28} className="text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-4 left-5 right-5">
                                        <h3 className="text-xl font-bold text-white drop-shadow-lg">{branch.name}</h3>
                                        <p className="text-white/90 text-xs drop-shadow">{branch.tagline}</p>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="p-6">
                                    <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">{branch.description}</p>

                                    {/* Impact stats */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        {branch.impact.slice(0, 2).map((stat) => (
                                            <div key={stat.label} className="bg-slate-50 rounded-lg p-2.5 text-center">
                                                <div className="text-lg font-bold gradient-text">{stat.value}</div>
                                                <div className="text-[10px] text-slate-500">{stat.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                        <span className="text-sm font-semibold text-slate-700">Explore Branch</span>
                                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${branch.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            <Icon name="arrowRight" size={16} className="text-white" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Concept Highlight Banner */}
            <section className="py-16 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 relative overflow-hidden">
                <Image
                    src={images.heroAquaculture}
                    alt="Aquaculture ecosystem"
                    fill
                    sizes="100vw"
                    className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-sky-950/85 to-slate-900/80" />
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-sky-500 blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-emerald-500 blur-3xl" />
                </div>

                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <Icon name="star" size={48} className="text-amber-400 mx-auto mb-4" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {company.conceptHighlight}
                    </h2>
                    <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                        Our six verticals are not separate entities — they are interconnected branches of a single tree, each strengthening the others to deliver comprehensive solutions for sustainable aquatic and agricultural development.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {branches.map((branch) => (
                            <Link
                                key={branch.slug}
                                href={`/ecosystem/${branch.slug}`}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm hover:bg-white/20 transition-all"
                            >
                                <Icon name={branch.icon} size={14} />
                                {branch.shortName}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title="Interested in Any of Our Verticals?"
                subtitle="Reach out to learn how our specialized branches can support your aquatic, agricultural, or developmental needs."
                primaryLabel="Contact Us"
                primaryHref="/contact"
                secondaryLabel="View Projects"
                secondaryHref="/projects"
            />
        </>
    );
}
