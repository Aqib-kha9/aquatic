import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { branches, getBranchBySlug } from "@/data/ecosystem";
import { branchImages } from "@/data/images";

export function generateStaticParams() {
    return branches.map((branch) => ({ slug: branch.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const branch = getBranchBySlug(slug);
    if (!branch) return { title: "Branch Not Found" };
    return {
        title: branch.name,
        description: branch.description,
    };
}

export default async function BranchDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const branch = getBranchBySlug(slug);

    if (!branch) {
        notFound();
    }

    return (
        <>
            {/* Hero Section */}
            <section className={`relative pt-32 pb-20 bg-gradient-to-br ${branch.gradient} overflow-hidden`}>
                {/* Decorative */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }} />
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/10 translate-y-1/3 -translate-x-1/3" />

                <div className="relative max-w-7xl mx-auto px-6">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-white/80 mb-8">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <Icon name="arrowRight" size={14} />
                        <Link href="/ecosystem" className="hover:text-white">Ecosystem</Link>
                        <Icon name="arrowRight" size={14} />
                        <span className="text-white">{branch.shortName}</span>
                    </nav>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-white">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name={branch.icon} size={14} />
                                {branch.tagline}
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight">
                                {branch.name}
                            </h1>
                            <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
                                {branch.description}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-800 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                                >
                                    Get in Touch
                                    <Icon name="arrowRight" size={18} />
                                </Link>
                                <Link
                                    href="/ecosystem"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold hover:bg-white/20 transition-all"
                                >
                                    <Icon name="dashboard" size={18} />
                                    All Branches
                                </Link>
                            </div>
                        </div>

                        {/* Visual */}
                        <div className="hidden lg:flex justify-center">
                            <div className="relative w-80 h-80">
                                <div className="absolute inset-0 rounded-3xl bg-white/20 blur-2xl animate-pulse" />
                                <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/30 shadow-2xl animate-float">
                                    <Image
                                        src={branchImages[branch.slug] || branchImages.aquacons}
                                        alt={branch.name}
                                        fill
                                        sizes="(max-width: 1024px) 0vw, 320px"
                                        className="object-cover"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-br ${branch.gradient} opacity-30 mix-blend-multiply`} />
                                    <div className="absolute bottom-4 left-4 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg">
                                        <Icon name={branch.icon} size={28} className="text-slate-800" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Overview */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name="star" size={12} />
                                Overview
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                                About <span className="gradient-text">{branch.name}</span>
                            </h2>
                            <p className="text-slate-600 leading-relaxed text-lg">{branch.overview}</p>
                        </div>

                        {/* Impact stats sidebar */}
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name="chart" size={12} />
                                Impact at a Glance
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {branch.impact.map((stat) => (
                                    <div key={stat.label} className={`bg-gradient-to-br ${branch.gradient} rounded-xl p-4 text-white text-center shadow-lg`}>
                                        <div className="text-2xl font-bold">{stat.value}</div>
                                        <div className="text-[10px] text-white/80 mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services & Offerings */}
            <section className="py-20 bg-gradient-to-b from-sky-50/50 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Icon name="settings" size={12} />
                            What We Offer
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                            Services & <span className="gradient-text">Offerings</span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {branch.services.map((service, i) => (
                            <div key={i} className="group bg-white rounded-xl p-5 border border-slate-100 shadow-sm card-hover">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${branch.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                                    <Icon name="check" size={18} className="text-white" />
                                </div>
                                <p className="text-sm font-medium text-slate-700 leading-snug">{service}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-xs font-semibold uppercase tracking-wider mb-4">
                                <Icon name="star" size={12} />
                                Key Features
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                                What Makes Us <span className="gradient-text">Special</span>
                            </h2>
                            <div className="space-y-4">
                                {branch.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-4 group">
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${branch.gradient} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                                            <Icon name="check" size={20} className="text-white" />
                                        </div>
                                        <div className="pt-1.5">
                                            <p className="text-slate-700 font-medium leading-snug">{feature}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className={`relative rounded-3xl bg-gradient-to-br ${branch.gradient} p-8 text-white shadow-2xl overflow-hidden`}>
                            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                                        <Icon name="trophy" size={28} className="text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Impact & Achievements</h3>
                                </div>
                                <div className="space-y-4">
                                    {branch.achievements.map((achievement, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                                                {i + 1}
                                            </span>
                                            <p className="text-white/90 text-sm leading-relaxed">{achievement}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Branches */}
            <section className="py-16 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                            Explore Other <span className="gradient-text">Branches</span>
                        </h2>
                        <p className="text-slate-500">Discover our complete ecosystem of specialized verticals.</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {branches.filter((b) => b.slug !== branch.slug).map((b) => (
                            <Link
                                key={b.slug}
                                href={`/ecosystem/${b.slug}`}
                                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 transition-all"
                            >
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${b.gradient} flex items-center justify-center`}>
                                    <Icon name={b.icon} size={16} className="text-white" />
                                </div>
                                <span className="text-sm font-semibold text-slate-700 group-hover:text-sky-600 transition-colors">{b.shortName}</span>
                                <Icon name="arrowRight" size={14} className="text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection
                title={`Partner with ${branch.name}`}
                subtitle={`Discover how ${branch.name} can support your goals. Get in touch with our team today.`}
                primaryLabel="Contact Us"
                primaryHref="/contact"
                secondaryLabel="View All Branches"
                secondaryHref="/ecosystem"
            />
        </>
    );
}
