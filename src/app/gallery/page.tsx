import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import GalleryGrid from "@/components/GalleryGrid";
import { Icon } from "@/components/Icon";
import { eventHighlights } from "@/data/gallery";
import { images } from "@/data/images";

export const metadata: Metadata = {
    title: "Media & Gallery",
    description: "Browse photos, videos, and event highlights from AQUATIC Nature's training programs, projects, and community initiatives.",
};

const tagColors: Record<string, string> = {
    Research: "bg-violet-100 text-violet-700",
    Training: "bg-sky-100 text-sky-700",
    Event: "bg-emerald-100 text-emerald-700",
    Campaign: "bg-amber-100 text-amber-700",
};

export default function GalleryPage() {
    return (
        <>
            <PageHero
                title="Media & Gallery"
                subtitle="Explore our journey through photos, videos, and event highlights showcasing our impact and initiatives."
                breadcrumb="Media & Gallery"
            />

            {/* Gallery */}
            <section className="py-20 bg-gradient-to-b from-sky-50/30 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Visual Stories"
                        title="Photo & Video Gallery"
                        subtitle="A glimpse into our training programs, projects, events, and community engagements."
                    />
                    <GalleryGrid />
                </div>
            </section>

            {/* Events & Training Highlights */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <SectionHeading
                        eyebrow="Highlights"
                        title="Events & Training Highlights"
                        subtitle="Key moments from our events, training sessions, and community outreach programs."
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                        {eventHighlights.map((event) => {
                            const eventImage = event.tag === "Research" ? images.galleryResearch : event.tag === "Training" ? images.galleryTraining : event.tag === "Event" ? images.galleryEvent : images.galleryCommunity;
                            return (
                                <div
                                    key={event.id}
                                    className="group rounded-2xl border border-slate-100 bg-white card-hover overflow-hidden"
                                >
                                    <div className="relative h-44 overflow-hidden">
                                        <Image
                                            src={eventImage}
                                            alt={event.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                                        <div className="absolute top-3 left-3">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${tagColors[event.tag]} backdrop-blur-md`}>
                                                {event.tag}
                                            </span>
                                        </div>
                                        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1 text-xs text-white/90">
                                            <Icon name="calendar" size={12} />
                                            {event.date}
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-base font-bold text-slate-800 mb-2 group-hover:text-sky-600 transition-colors">
                                            {event.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 leading-relaxed">{event.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTASection
                title="Want to Attend Our Next Event?"
                subtitle="Stay connected with AQUATIC Nature for upcoming training programs, conferences, and community events."
                primaryLabel="Register Interest"
                primaryHref="/contact"
                secondaryLabel="View Trainings"
                secondaryHref="/careers"
            />
        </>
    );
}
