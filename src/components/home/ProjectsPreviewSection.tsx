import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { projects } from "@/data/projects";
import { projectImages } from "@/data/images";

const statusColors: Record<string, string> = {
    Ongoing: "bg-emerald-100 text-emerald-700",
    Completed: "bg-sky-100 text-sky-700",
    Upcoming: "bg-amber-100 text-amber-700",
};

export default function ProjectsPreviewSection() {
    const ongoingProjects = projects.filter((p) => p.status === "Ongoing").slice(0, 3);

    return (
        <section className="py-20 bg-gradient-to-b from-white to-sky-50/30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Icon name="research" size={12} />
                            Ongoing Projects
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800">
                            Projects & <span className="gradient-text">Programs</span>
                        </h2>
                    </div>
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 group"
                    >
                        View All Projects
                        <Icon name="arrowRight" size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {ongoingProjects.map((project) => (
                        <Link
                            key={project.id}
                            href="/projects"
                            className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover"
                        >
                            {/* Image */}
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={projectImages[project.image] || projectImages.rural}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md ${statusColors[project.status]}`}>
                                        {project.status}
                                    </span>
                                </div>
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                                    <Icon name="calendar" size={14} />
                                    {project.startDate}
                                </div>
                                <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-sky-600 transition-colors leading-snug">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">
                                    {project.description}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                        <Icon name="location" size={14} className="text-sky-500" />
                                        {project.location}
                                    </div>
                                    <Icon name="arrowRight" size={16} className="text-sky-500 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
