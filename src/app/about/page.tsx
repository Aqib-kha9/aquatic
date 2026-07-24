import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";
import { timeline } from "@/data/timeline";
import { impactHighlights } from "@/data/company";
import { images } from "@/data/images";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about AQUATIC Nature Private Limited - our vision, mission, and growth story in fisheries, aquaculture, and rural development.",
};

export default function AboutPage() {
    return (
        <>
            <PageHero
                title="About Us"
                subtitle="Sustaining Nature, Empowering Tomorrow — discover our journey, vision, and commitment to aquatic excellence."
                breadcrumb="About Us"
            />

            {/* Company Overview */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name="star" size={12} />
                                Company Overview
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                                A Premier Institution in <span className="gradient-text">Aquatic Excellence</span>
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6">{company.about}</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-5 border border-sky-100">
                                    <Icon name="certificate" size={28} className="text-sky-600 mb-2" />
                                    <div className="text-xs text-slate-500 font-semibold uppercase mb-1">CIN Number</div>
                                    <div className="text-sm font-bold text-slate-800 break-all">{company.cin}</div>
                                </div>
                                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100">
                                    <Icon name="calendar" size={28} className="text-emerald-600 mb-2" />
                                    <div className="text-xs text-slate-500 font-semibold uppercase mb-1">Registration Date</div>
                                    <div className="text-sm font-bold text-slate-800">{company.registrationDate}</div>
                                </div>
                                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
                                    <Icon name="flag" size={28} className="text-amber-600 mb-2" />
                                    <div className="text-xs text-slate-500 font-semibold uppercase mb-1">Under Act</div>
                                    <div className="text-sm font-bold text-slate-800">{company.registrationAct}</div>
                                </div>
                                <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-5 border border-violet-100">
                                    <Icon name="location" size={28} className="text-violet-600 mb-2" />
                                    <div className="text-xs text-slate-500 font-semibold uppercase mb-1">Location</div>
                                    <div className="text-sm font-bold text-slate-800">{company.location}</div>
                                </div>
                            </div>
                        </div>

                        {/* Visual */}
                        <div className="relative">
                            <div className="aspect-square max-w-md mx-auto relative rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src={images.aboutTeam}
                                    alt="AQUATIC Nature team at work in the field"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 400px"
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-sky-900/90 via-sky-900/40 to-transparent" />

                                <div className="absolute top-6 left-6 right-6">
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                                        <Icon name="wave" size={14} />
                                        {company.tagline}
                                    </div>
                                </div>

                                <div className="absolute bottom-6 left-6 right-6">
                                    <p className="text-white/90 text-sm mb-4">One Mission – Multiple Verticals driving sustainable development across India.</p>
                                    <div className="grid grid-cols-2 gap-3">
                                        {impactHighlights.slice(0, 4).map((item) => (
                                            <div key={item.label} className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/20">
                                                <div className="text-xl font-bold text-white">{item.value}</div>
                                                <div className="text-[10px] text-cyan-50 mt-1">{item.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-gradient-to-b from-sky-50/50 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Our Purpose"
                        title="Vision & Mission"
                        subtitle="Guided by a clear vision and driven by a powerful mission to transform aquatic and rural development."
                    />
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="group relative rounded-2xl p-10 text-white shadow-xl overflow-hidden min-h-[340px]">
                            <Image
                                src={images.aboutField}
                                alt="Sustainable aquaculture field work"
                                fill
                                sizes="(max-width: 768px) 100vw, 500px"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-700/95 to-cyan-800/90" />
                            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                                    <Icon name="eye" size={32} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                                <p className="text-sky-50 leading-relaxed">{company.vision}</p>
                            </div>
                        </div>

                        <div className="group relative rounded-2xl p-10 text-white shadow-xl overflow-hidden min-h-[340px]">
                            <Image
                                src={images.aboutCommunity}
                                alt="Rural community empowerment"
                                fill
                                sizes="(max-width: 768px) 100vw, 500px"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/95 to-teal-800/90" />
                            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                                    <Icon name="flag" size={32} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                                <p className="text-emerald-50 leading-relaxed">{company.mission}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Growth Story Timeline */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Our Journey"
                        title="Our Growth Story"
                        subtitle="From incorporation in 2023 to becoming a multi-vertical ecosystem — trace our milestones and achievements."
                    />

                    <div className="relative max-w-4xl mx-auto">
                        {/* Timeline line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-cyan-500 to-emerald-500 md:-translate-x-1/2" />

                        <div className="space-y-8">
                            {timeline.map((event, i) => (
                                <div
                                    key={i}
                                    className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Node */}
                                    <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 ring-4 ring-white shadow-lg md:-translate-x-1/2 z-10 mt-6" />

                                    {/* Content card */}
                                    <div className={`ml-20 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                                        <div className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm card-hover">
                                            <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-50 to-cyan-50 flex items-center justify-center flex-shrink-0">
                                                    <Icon name={event.icon} size={24} className="text-sky-600" />
                                                </div>
                                                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-sky-500 to-cyan-600 text-white text-xs font-bold">
                                                    {event.year}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-2">{event.title}</h3>
                                            <p className="text-sm text-slate-500 leading-relaxed">{event.description}</p>
                                        </div>
                                    </div>

                                    {/* Spacer for alternating layout */}
                                    <div className="hidden md:block md:w-1/2" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title="Want to Be Part of Our Story?"
                subtitle="Explore career opportunities, partnerships, and collaboration possibilities with AQUATIC Nature Pvt. Ltd."
                primaryLabel="Join Our Team"
                primaryHref="/careers"
                secondaryLabel="Contact Us"
                secondaryHref="/contact"
            />
        </>
    );
}
