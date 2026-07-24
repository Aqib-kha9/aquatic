import Image from "next/image";
import { Icon } from "@/components/Icon";
import { company } from "@/data/company";
import { images } from "@/data/images";

export default function VisionMissionSection() {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-sky-100 to-transparent opacity-50" />
            <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gradient-to-tr from-emerald-100 to-transparent opacity-50" />

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - About */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Icon name="star" size={12} />
                            What's Special About Us
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
                            Sustaining Nature, <br />
                            <span className="gradient-text">Empowering Tomorrow</span>
                        </h2>

                        {/* Image */}
                        <div className="relative h-56 rounded-2xl overflow-hidden mb-6 shadow-lg">
                            <Image
                                src={images.aboutField}
                                alt="AQUATIC Nature field work"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 text-white">
                                <div className="text-sm font-semibold">Integrated Rural & Agri Development</div>
                                <div className="text-xs text-cyan-100">One Mission – Multiple Verticals</div>
                            </div>
                        </div>

                        <p className="text-slate-600 leading-relaxed mb-6">
                            {company.about}
                        </p>

                        {/* Registration details */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-sky-50 rounded-xl p-4 border border-sky-100">
                                <div className="text-xs text-sky-600 font-semibold uppercase mb-1">CIN Number</div>
                                <div className="text-sm font-bold text-slate-800">{company.cin}</div>
                            </div>
                            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                                <div className="text-xs text-emerald-600 font-semibold uppercase mb-1">Established</div>
                                <div className="text-sm font-bold text-slate-800">{company.registrationDate}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-slate-500">
                            <Icon name="location" size={18} className="text-sky-600" />
                            Based in {company.location}
                        </div>
                    </div>

                    {/* Right - Vision & Mission cards */}
                    <div className="space-y-6">
                        <div className="group relative bg-gradient-to-br from-sky-600 to-cyan-700 rounded-2xl p-8 text-white shadow-xl overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative">
                                <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                                    <Icon name="eye" size={28} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
                                <p className="text-sky-50 leading-relaxed text-sm">{company.vision}</p>
                            </div>
                        </div>

                        <div className="group relative bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative">
                                <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                                    <Icon name="flag" size={28} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                                <p className="text-emerald-50 leading-relaxed text-sm">{company.mission}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
