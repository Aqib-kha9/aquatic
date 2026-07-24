import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import JobCard from "@/components/JobCard";
import VolunteerForm from "@/components/VolunteerForm";
import { Icon } from "@/components/Icon";
import { internships, jobRoles } from "@/data/careers";
import { images } from "@/data/images";

export const metadata: Metadata = {
    title: "Career / Join Us",
    description: "Explore internship opportunities, job roles, volunteer programs, and franchise partnerships with AQUATIC Nature Pvt. Ltd.",
};

const partnerBenefits = [
    { icon: "growth", title: "Business Growth", description: "Leverage our established brand and ecosystem to grow your business." },
    { icon: "training", title: "Training & Support", description: "Comprehensive training and ongoing operational support for all partners." },
    { icon: "product", title: "Product Access", description: "Access to our full range of products and services at partner pricing." },
    { icon: "handshake", title: "Marketing Support", description: "Co-marketing initiatives and brand visibility in your region." },
];

export default function CareersPage() {
    return (
        <>
            <PageHero
                title="Career / Join Us"
                subtitle="Build a meaningful career with AQUATIC Nature. Explore opportunities to grow, contribute, and make an impact."
                breadcrumb="Career / Join Us"
            />

            {/* Internship Opportunities */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="For Students & Freshers"
                        title="Internship Opportunities"
                        subtitle="Kickstart your career with hands-on experience in aquaculture, agriculture, research, and more."
                    />
                    <div className="grid md:grid-cols-2 gap-6">
                        {internships.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Job Roles */}
            <section className="py-20 bg-gradient-to-b from-sky-50/50 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="For Professionals"
                        title="Job Roles: Trainer & Field Staff"
                        subtitle="Join our team of experts and professionals driving sustainable aquatic and agricultural development."
                    />
                    <div className="grid md:grid-cols-2 gap-6">
                        {jobRoles.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Volunteer Form + Partner Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Volunteer Form */}
                        <div>
                            <SectionHeading
                                center={false}
                                eyebrow="Get Involved"
                                title="Volunteer Form"
                                subtitle="Passionate about aquatic life and sustainability? Volunteer with us and make a difference in your community."
                            />
                            <VolunteerForm />
                        </div>

                        {/* Partner With Us */}
                        <div id="franchise">
                            <SectionHeading
                                center={false}
                                eyebrow="Business Opportunity"
                                title="Partner With Us"
                                subtitle="Join the AQUATIC Nature ecosystem as a franchise partner or business collaborator."
                            />

                            <div className="space-y-4 mb-8">
                                {partnerBenefits.map((benefit) => (
                                    <div key={benefit.title} className="group flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-sky-50/50 border border-slate-100 card-hover">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                            <Icon name={benefit.icon} size={24} className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 mb-1">{benefit.title}</h3>
                                            <p className="text-sm text-slate-500 leading-relaxed">{benefit.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="relative rounded-2xl p-8 text-white overflow-hidden min-h-[320px]">
                                <Image
                                    src={images.aboutOffice}
                                    alt="Become a franchise partner with AQUATIC Nature"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 500px"
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-sky-700/95 to-cyan-800/90" />
                                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
                                <div className="relative">
                                    <Icon name="franchise" size={40} className="text-white mb-4" />
                                    <h3 className="text-2xl font-bold mb-3">Become a Franchise Partner</h3>
                                    <p className="text-cyan-50 mb-6 leading-relaxed">
                                        Start your own aquatic business with the backing of an established brand. We provide training, products, and ongoing support.
                                    </p>
                                    <a
                                        href="/contact"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-sky-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                                    >
                                        Apply for Franchise
                                        <Icon name="arrowRight" size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection
                title="Ready to Join the AQUATIC Family?"
                subtitle="Whether you're a student, professional, volunteer, or entrepreneur — there's a place for you in our ecosystem."
                primaryLabel="Contact Us"
                primaryHref="/contact"
                secondaryLabel="Explore Ecosystem"
                secondaryHref="/ecosystem"
            />
        </>
    );
}
