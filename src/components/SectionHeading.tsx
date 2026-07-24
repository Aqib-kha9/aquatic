import { Icon } from "./Icon";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    center?: boolean;
    light?: boolean;
}

export default function SectionHeading({ eyebrow, title, subtitle, center = true, light = false }: SectionHeadingProps) {
    return (
        <div className={`${center ? "text-center mx-auto" : "text-left"} max-w-3xl mb-12`}>
            {eyebrow && (
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${light ? "bg-white/10 text-cyan-300" : "bg-sky-50 text-sky-700"
                    }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                    {eyebrow}
                </div>
            )}
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${light ? "text-white" : "text-slate-800"
                }`}>
                {title.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="gradient-text">{title.split(" ").slice(-2).join(" ")}</span>
            </h2>
            {subtitle && (
                <p className={`text-base md:text-lg leading-relaxed ${light ? "text-slate-300" : "text-slate-500"}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
}
