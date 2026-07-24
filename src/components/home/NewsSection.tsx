import Link from "next/link";
import { Icon } from "@/components/Icon";
import { eventHighlights } from "@/data/gallery";

const tagColors: Record<string, string> = {
    Research: "bg-violet-100 text-violet-700",
    Training: "bg-sky-100 text-sky-700",
    Event: "bg-emerald-100 text-emerald-700",
    Campaign: "bg-amber-100 text-amber-700",
};

export default function NewsSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4">
                        <Icon name="bell" size={12} />
                        What's Exciting Happening
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
                        News & <span className="gradient-text">Events</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                        Stay updated with our latest initiatives, research publications, and community events.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {eventHighlights.map((event, i) => (
                        <div
                            key={event.id}
                            className={`group relative flex gap-5 p-6 rounded-2xl border border-slate-100 bg-white card-hover ${i === 0 ? "md:col-span-2 bg-gradient-to-r from-sky-50 to-cyan-50/50" : ""
                                }`}
                        >
                            {/* Image placeholder */}
                            <div className={`flex-shrink-0 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center ${i === 0 ? "w-32 h-32" : "w-20 h-20"
                                }`}>
                                <Icon name={event.tag === "Research" ? "research" : event.tag === "Training" ? "training" : event.tag === "Event" ? "event" : "bell"} size={i === 0 ? 40 : 28} className="text-white" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${tagColors[event.tag]}`}>
                                        {event.tag}
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-slate-400">
                                        <Icon name="calendar" size={12} />
                                        {event.date}
                                    </span>
                                </div>
                                <h3 className={`font-bold text-slate-800 mb-2 group-hover:text-sky-600 transition-colors ${i === 0 ? "text-xl" : "text-base"}`}>
                                    {event.title}
                                </h3>
                                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">{event.description}</p>
                                <Link href="/gallery" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 mt-3 group/link">
                                    Read More
                                    <Icon name="arrowRight" size={14} className="group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
