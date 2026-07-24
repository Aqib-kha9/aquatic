import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import ProjectsList from "@/components/ProjectsList";
import { Icon } from "@/components/Icon";
import { projects } from "@/data/projects";
import { images } from "@/data/images";

export const metadata: Metadata = {
    title: "Projects & Programs",
    description: "Explore AQUATIC Nature's ongoing and completed projects in fisheries, aquaculture, agriculture, and rural development.",
};

export default function ProjectsPage() {
    const ongoing = projects.filter((p) => p.status === "Ongoing").length;
    const completed = projects.filter((p) => p.status === "Completed").length;
    const upcoming = projects.filter((p) => p.status === "Upcoming").length;

    return (
        <>
            <PageHero
                title="Projects & Programs"
                subtitle="Driving sustainable development through impactful initiatives in fisheries, aquaculture, agriculture, and rural empowerment."
                breadcrumb="Projects & Programs"
            />

            {/* Stats */}
            <section className="py-12 bg-white border-b border-slate-100 relative overflow-hidden">
                <Image
                    src={images.impactFarming}
                    alt="Sustainable farming impact"
                    fill
                    sizes="100vw"
                    className="object-cover opacity-5"
                />
                <div className="relative max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg mb-3">
                                <Icon name="growth" size={28} className="text-white" />
                            </div>
                            <div className="text-3xl font-bold gradient-text">{ongoing}</div>
                            <div className="text-xs text-slate-500 mt-1">Ongoing Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg mb-3">
                                <Icon name="check" size={28} className="text-white" />
                            </div>
                            <div className="text-3xl font-bold gradient-text">{completed}</div>
                            <div className="text-xs text-slate-500 mt-1">Completed</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg mb-3">
                                <Icon name="calendar" size={28} className="text-white" />
                            </div>
                            <div className="text-3xl font-bold gradient-text">{upcoming}</div>
                            <div className="text-xs text-slate-500 mt-1">Upcoming</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects listing */}
            <section className="py-20 bg-gradient-to-b from-sky-50/30 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Our Initiatives"
                        title="All Projects & Programs"
                        subtitle="Filter by category to explore our detailed initiatives and their impact across communities."
                    />
                    <ProjectsList />
                </div>
            </section>

            <CTASection
                title="Want to Collaborate on a Project?"
                subtitle="We're always open to partnerships, funding, and collaboration for sustainable development initiatives."
                primaryLabel="Partner With Us"
                primaryHref="/contact"
                secondaryLabel="Join Our Team"
                secondaryHref="/careers"
            />
        </>
    );
}
